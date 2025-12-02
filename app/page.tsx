import { redirect } from 'next/navigation';

// This page is the root of the app and redirects to dashboard
export default function RootPage() {
  redirect('/dashboard');
}
