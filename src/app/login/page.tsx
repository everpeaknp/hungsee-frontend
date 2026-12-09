import { workflowRobots } from '@/data/site-metadata'
import LoginScreen from '@/components/login/LoginScreen'

export const metadata = { title: 'Login | Monster Gym', robots: workflowRobots }

export default function LoginPage() {
  return <LoginScreen />
}
