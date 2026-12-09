import Image from 'next/image'
import Link from 'next/link'
import { gymPhoto } from '@/data/gym-media'
import { sectionLinks } from '@/data/navigation'
import AboutHero from './AboutHero'
import AboutMotion from './AboutMotion'
import { aboutTeamProfiles } from './about-content'
import styles from './About.module.css'

function EditorialPhoto({ src, alt, sizes, className, position, parallax }: {
  src: string
  alt: string
  sizes: string
  className: string
  position?: string
  parallax?: number
}) {
  return (
    <div className={`${styles.photo} ${className}`} data-about-reveal>
      <div className={styles.photoLayer} data-about-parallax={parallax}>
        <Image src={src} alt={alt} fill sizes={sizes} style={{ objectPosition: position }} />
      </div>
    </div>
  )
}

export default function AboutSections() {
  return (
    <AboutMotion>
      <AboutHero />

      <section className={styles.team} data-nav-theme="light" aria-labelledby="about-team">
        <div className={styles.inner}>
          <header className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Meet the team</p>
              <h2 id="about-team" className={styles.title}>The people<br /> behind the power.</h2>
            </div>
            <p className={styles.copy}>Sample profiles for the Monster Gym leadership team.</p>
          </header>
          <ul className={styles.teamProfiles} role="list" data-about-spread>
            {aboutTeamProfiles.map(profile => (
              <li key={profile.id} className={styles.teamProfile}>
                <div className={`${styles.photo} ${styles.teamPhoto}`} data-about-reveal>
                  {profile.image ? (
                    <Image
                      src={profile.image}
                      alt=""
                      fill
                      sizes="(width < 40rem) min(90vw, 480px), (width < 98rem) 29vw, 445px"
                      style={{ objectPosition: profile.position }}
                    />
                  ) : (
                    <div className={styles.teamPlaceholder}>
                      <span className={styles.teamPlaceholderIcon} aria-hidden="true" />
                      <span>Portrait pending</span>
                    </div>
                  )}
                </div>
                <div className={styles.teamDetails}>
                  <h3>{profile.name}</h3>
                  <p className={styles.teamRole}>{profile.role}</p>
                  <p className={styles.teamBio}>{profile.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.philosophy} data-nav-theme="dark" aria-labelledby="about-philosophy">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Our philosophy</p>
          <h2 id="about-philosophy" className={styles.philosophyTitle}>
            <span>Strength isn’t</span>{' '}
            <span>just physical.</span>{' '}
            <span data-about-emphasis>It’s personal.</span>
          </h2>
          <p className={`${styles.copy} ${styles.philosophyCopy}`}>Discipline is coming back when progress feels slow. It might mean one steadier rep or the confidence to try something new. Wherever you’re starting, you belong here.</p>
        </div>
      </section>

      <section className={styles.story} data-nav-theme="light" aria-labelledby="about-story">
        <div className={`${styles.inner} ${styles.storyGrid}`} data-about-spread>
          <header className={styles.storyHeading}>
            <p className={styles.eyebrow}>Our story</p>
            <h2 id="about-story" className={styles.title}>It starts with<br /> showing up.</h2>
          </header>
          <div className={`${styles.copy} ${styles.storyCopy}`}>
            <p>At Monster Gym in Pokhara, people come in with different reasons to train. Some want to lift with more confidence. Others come for the company of a group that moves together.</p>
            <p>Over time, what happens between sets matters too. A familiar face says hello, someone shares a cue, and coming back gets a little easier.</p>
          </div>
          <EditorialPhoto
            src={gymPhoto('group-mat-cooldown-landscape-01')}
            alt="Three participants sit on the mats after a group session."
            sizes="(width < 48rem) 90vw, (width < 98rem) 54vw, 800px"
            className={styles.storyLead}
            position="center 55%"
            parallax={-2}
          />
          <EditorialPhoto
            src={gymPhoto('athlete-seated-mat-rest-portrait-01')}
            alt="An athlete sits on the turf between efforts in a patch of sunlight."
            sizes="(width < 48rem) 44vw, (width < 98rem) 24vw, 355px"
            className={styles.storyDetail}
            position="center 53%"
            parallax={3}
          />
          <EditorialPhoto
            src={gymPhoto('personal-training-turf-coaching-landscape-01')}
            alt="A coach and an athlete reach overhead in a kneeling stretch on the turf."
            sizes="(width < 48rem) 44vw, (width < 98rem) 36vw, 540px"
            className={styles.storyTraining}
            position="47% center"
            parallax={2}
          />
          <EditorialPhoto
            src={gymPhoto('community-arm-wrestling-celebration-landscape-01')}
            alt="Gym members smile and pose together around an arm-wrestling table."
            sizes="(width < 48rem) 90vw, (width < 98rem) 44vw, 650px"
            className={styles.storyCelebration}
            position="center 54%"
            parallax={-2}
          />
        </div>
      </section>

      <section className={styles.community} data-nav-theme="dark" aria-labelledby="about-community">
        <div className={styles.inner}>
          <header className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Our community</p>
              <h2 id="about-community" className={styles.title}>Different goals.<br /> Same drive.</h2>
            </div>
            <p className={styles.copy}>A cue from a coach. A class finding its rhythm. A crowd gathering around the table.</p>
          </header>
          <div className={styles.communityGrid} data-about-spread>
            <EditorialPhoto
              src={gymPhoto('group-cardio-training-landscape-03')}
              alt="A group raises their knees together during a class on the turf."
              sizes="(width < 48rem) 90vw, (width < 98rem) 54vw, 780px"
              className={styles.communityLead}
            />
            <EditorialPhoto
              src={gymPhoto('personal-training-hinge-coaching-landscape-01')}
              alt="A coach uses a dowel to demonstrate a hip hinge with an athlete."
              sizes="(width < 48rem) 45vw, (width < 98rem) 35vw, 510px"
              className={styles.communityCoach}
              position="43% center"
            />
            <EditorialPhoto
              src={gymPhoto('community-arm-wrestling-landscape-02')}
              alt="Spectators watch two athletes arm wrestle."
              sizes="(width < 48rem) 53vw, (width < 98rem) 44vw, 650px"
              className={styles.communityTable}
            />
          </div>
        </div>
      </section>

      <section className={styles.cta} data-nav-theme="light" aria-labelledby="about-cta">
        <div className={`${styles.inner} ${styles.ctaInner}`}>
          <h2 id="about-cta" className={styles.title}>Your story<br /> starts here.</h2>
          <div>
            <p className={styles.copy}>Ready to show up? Explore the membership options at Monster Gym Pokhara.</p>
            <Link href={sectionLinks.memberships} className={styles.ctaLink}>View memberships</Link>
          </div>
        </div>
      </section>
    </AboutMotion>
  )
}
