// src/app/login/page.tsx - redirect to /auth/login
import { redirect } from 'next/navigation';

export default function LoginRedirect() {
  redirect('/auth/login');
}
