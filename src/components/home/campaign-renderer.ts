export type CampaignRenderer = {
  draw: (load: number, release: number, time: number) => void
  resize: () => void
  pause: () => void
  dispose: () => void
}

const vertexSource = `
  attribute vec2 position;
  varying vec2 uv;

  void main() {
    uv = position * vec2(.5, -.5) + .5;
    gl_Position = vec4(position, 0., 1.);
  }
`

const fragmentSource = `
  precision mediump float;
  varying vec2 uv;
  uniform sampler2D photo;
  uniform vec2 crop;
  uniform vec2 tension;

  void main() {
    vec2 center = vec2(.53, .40);
    vec2 fromAthlete = uv - center;
    // Keep the athlete stable. The gym's peripheral planes take up the shear
    // as the camera moves into the load, then settle as the photograph exits.
    float background = smoothstep(.16, .62, length(fromAthlete * vec2(1.18, .85)));
    float flex = tension.x * (1. - tension.y);
    float settle = sin(tension.y * 3.14159);
    vec2 shear = vec2(
      fromAthlete.y * (.035 * flex - .019 * settle),
      fromAthlete.x * (.020 * flex - .012 * settle)
    );
    vec2 sampleUV = .5 + (uv - .5 + shear * background) * crop;
    gl_FragColor = texture2D(photo, sampleUV);
  }
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)

  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader
  gl.deleteShader(shader)
  return null
}

function buildResources(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = vertex && fragment ? gl.createProgram() : null

  if (program && vertex && fragment) {
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
  }

  if (vertex) gl.deleteShader(vertex)
  if (fragment) gl.deleteShader(fragment)
  if (!program) return null

  const buffer = gl.createBuffer()
  const texture = gl.createTexture()
  const position = gl.getAttribLocation(program, 'position')
  const crop = gl.getUniformLocation(program, 'crop')
  const tension = gl.getUniformLocation(program, 'tension')

  if (!gl.getProgramParameter(program, gl.LINK_STATUS) || !buffer || !texture || position < 0 || !crop || !tension) {
    gl.deleteProgram(program)
    gl.deleteBuffer(buffer)
    gl.deleteTexture(texture)
    return null
  }

  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.uniform1i(gl.getUniformLocation(program, 'photo'), 0)

  return { program, buffer, texture, crop, tension }
}

export function createCampaignRenderer(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  invalidate: () => void,
): CampaignRenderer | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  })

  if (!gl) return null
  const loseContext = gl.getExtension('WEBGL_lose_context')
  let resources = buildResources(gl)
  if (!resources) {
    loseContext?.loseContext()
    return null
  }

  let source = ''
  let quality = 1
  let sizeDirty = true
  let lastTime = 0
  let slowFrames = 0

  function uploadPhoto() {
    if (!gl || !resources || gl.isContextLost() || !image.complete || !image.naturalWidth || !image.currentSrc) return false
    if (image.currentSrc === source) return true

    canvas.removeAttribute('data-rendered')
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    if (gl.getError() !== gl.NO_ERROR) return false
    source = image.currentSrc
    sizeDirty = true
    return true
  }

  function contextLost(event: Event) {
    event.preventDefault()
    resources = null
    canvas.removeAttribute('data-rendered')
  }

  function contextRestored() {
    if (!gl) return
    resources = buildResources(gl)
    source = ''
    sizeDirty = true
    invalidate()
  }

  function pause() {
    lastTime = 0
    slowFrames = 0
  }

  canvas.addEventListener('webglcontextlost', contextLost)
  canvas.addEventListener('webglcontextrestored', contextRestored)
  uploadPhoto()

  return {
    draw(load, release, time) {
      if (!resources || !uploadPhoto()) return

      const interval = time - lastTime
      if (lastTime && interval < 60 && interval > 0) {
        slowFrames = interval > 23 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
        if (slowFrames >= 9 && quality > .59) {
          quality *= .76
          slowFrames = 0
          sizeDirty = true
        }
      } else {
        slowFrames = 0
      }
      lastTime = time

      if (sizeDirty) {
        const width = canvas.clientWidth
        const height = canvas.clientHeight
        if (!width || !height) return
        const portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches
        const areaLimit = portrait ? 660_000 : 1_450_000
        const ratio = Math.min(window.devicePixelRatio || 1, portrait ? 1.1 : 1.35, Math.sqrt(areaLimit / (width * height))) * quality
        canvas.width = Math.max(1, Math.round(width * ratio))
        canvas.height = Math.max(1, Math.round(height * ratio))
        gl.viewport(0, 0, canvas.width, canvas.height)

        const aspect = width / height
        const imageAspect = image.naturalWidth / image.naturalHeight
        gl.uniform2f(resources.crop, Math.min(1, aspect / imageAspect), Math.min(1, imageAspect / aspect))
        sizeDirty = false
      }

      gl.uniform2f(resources.tension, load, release)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!canvas.hasAttribute('data-rendered')) canvas.setAttribute('data-rendered', '')
    },
    resize() {
      canvas.removeAttribute('data-rendered')
      sizeDirty = true
    },
    pause,
    dispose() {
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      canvas.removeAttribute('data-rendered')

      if (resources) {
        gl.deleteTexture(resources.texture)
        gl.deleteBuffer(resources.buffer)
        gl.deleteProgram(resources.program)
      }
      canvas.width = 1
      canvas.height = 1
    },
  }
}
