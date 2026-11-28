import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: todos, error } = await supabase.from('todos').select()

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      {error && (
        <div className="p-4 mb-4 bg-amber-50 border border-amber-200 text-amber-800 rounded">
          <p className="font-semibold">Notice:</p>
          <p>{error.message}</p>
          <p className="text-sm mt-1 text-amber-600">
            (The new Supabase database connection succeeded, but table &apos;todos&apos; does not exist yet.)
          </p>
        </div>
      )}
      <ul className="list-disc pl-5">
        {todos?.map((todo) => (
          <li key={todo.id}>{todo.name}</li>
        ))}
        {todos && todos.length === 0 && <li>No todos found.</li>}
      </ul>
    </div>
  )
}
