import { workflowRobots } from '@/data/site-metadata'
import MemberShell from '@/components/member/MemberShell'

export const metadata = { title: 'Member Portal | Monster Gym', robots: workflowRobots }

export default function MemberLayout({ children }: LayoutProps<"/member">) {
  return <MemberShell>{children}</MemberShell>
}
