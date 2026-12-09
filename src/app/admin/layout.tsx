import { workflowRobots } from '@/data/site-metadata'
import AdminShell from '@/components/admin/AdminShell'

export const metadata = { title: 'Admin | Monster Gym', robots: workflowRobots }

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>
}
