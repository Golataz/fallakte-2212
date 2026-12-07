import { Shell } from './components/Shell';
import { useView } from './hooks/useView';
import { LoginView } from './views/LoginView';
import { RecoveryView } from './views/RecoveryView';
import { ProgressProvider } from './state/ProgressContext';

export default function App() {
  const { view, go } = useView();

  return (
    <ProgressProvider>
      <Shell>
        {view === 'login' && <LoginView key="login" onForgotPassword={() => go('recovery')} />}
        {view === 'recovery' && <RecoveryView key="recovery" onBack={() => go('login')} />}
      </Shell>
    </ProgressProvider>
  );
}
