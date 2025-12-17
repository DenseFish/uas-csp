import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from './actions'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: announcements } =
    await supabase.from('announcements').select()

  return (
    <div className="p-8">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Welcome, {user.email}
        </h1>

        <form action={logout}>
          <button className="text-red-600">Logout</button>
        </form>
      </div>

      <div className="mt-6 space-y-3">
        {announcements?.map((a) => (
          <div key={a.id} className="border p-4 rounded bg-white">
            <h2 className="font-semibold">{a.title}</h2>
            <p>{a.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
