import { redirect } from 'next/navigation';

export default function HowItWorksRedirect() {
  // Redirecting to homepage as the content is now consolidated there
  redirect('/');
}
