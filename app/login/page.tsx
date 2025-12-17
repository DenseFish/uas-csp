'use client'

import { useActionState } from 'react'
import { login } from './actions'
import Link from 'next/link'

type FormState = {
  error?: string
}

const initialState: FormState = {}

export default function LoginPage() {
  const [state, formAction] = useActionState<FormState, FormData>(
    login,
    initialState
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        action={formAction}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow space-y-5"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

        {state.error && (
          <div className="bg-red-100 text-red-700 p-3 rounded text-sm">
            {state.error}
          </div>
        )}

        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full border rounded px-4 py-2"
        />

        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          className="w-full border rounded px-4 py-2"
        />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Login
        </button>

        <p className="text-sm text-center">
          Belum punya akun?{' '}
          <Link href="/register" className="text-blue-600 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}
