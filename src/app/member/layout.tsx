import MemberShell from '@/components/member/MemberShell'

export default function MemberLayout({ children }: LayoutProps<"/member">) {
  return <MemberShell>{children}</MemberShell>
}
