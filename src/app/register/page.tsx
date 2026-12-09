import { workflowRobots } from '@/data/site-metadata'
import RegistrationScreen from '@/components/register/RegistrationScreen'

export const metadata = { title: 'Register | Monster Gym', robots: workflowRobots }

export default function RegisterPage() {
  return <RegistrationScreen />
}
