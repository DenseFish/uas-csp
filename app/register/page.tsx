'use client'

import { useActionState } from 'react'
import { register } from './actions'
import Link from 'next/link'

type FormState = {
  error?: string
}

const initialState: FormState = {}

export default function RegisterPage() {
  const [state, formAction] = useActionState<FormState, FormData>(
    register,
    initialState
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        action={formAction}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow space-y-5"
      >
        <h1 className="text-2xl font-bold text-center">Register</h1>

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

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Register
        </button>

        <p className="text-sm text-center">
          Sudah punya akun?{' '}
          <Link href="/login" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
