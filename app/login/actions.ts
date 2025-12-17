'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

type FormState = {
  error?: string
}

export async function login(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: 'Email atau password salah' }
  }

  redirect('/dashboard')
}
