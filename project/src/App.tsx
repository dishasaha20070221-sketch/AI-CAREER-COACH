import { useApp } from '@/context/AppContext';
import { AppShell } from '@/components/AppShell';
import { LandingPage } from '@/pages/LandingPage';
import { AuthPage } from '@/pages/AuthPage';
import { OnboardingPage } from '@/pages/OnboardingPage';

function App() {
  const { view, user } = useApp();

  if (view === 'landing') return <LandingPage />;
  if (view === 'login') return <AuthPage mode="login" />;
  if (view === 'signup') return <AuthPage mode="signup" />;
  if (view === 'onboarding') return <OnboardingPage />;
  if (user) return <AppShell />;

  return <LandingPage />;
}

export default App;
