import { Shell } from './components/Shell';
import { useView } from './hooks/useView';
import { LoginView } from './views/LoginView';
import { RecoveryView } from './views/RecoveryView';
import { SystemView } from './views/SystemView';
import { ChapterView } from './views/ChapterView';
import { ProgressProvider } from './state/ProgressContext';

export default function App() {
  const { view, go } = useView();

  return (
    <ProgressProvider>
      <Shell>
        {view === 'login' && (
          <LoginView key="login" onForgotPassword={() => go('recovery')} onAuthenticated={() => go('system')} />
        )}
        {view === 'recovery' && (
          <RecoveryView key="recovery" onBack={() => go('login')} onAccess={() => go('system')} />
        )}
        {view === 'system' && (
          <SystemView key="system" onLeave={() => go('login')} onOpenChapter={() => go('kapitel-1')} />
        )}
        {view === 'kapitel-1' && (
          <ChapterView key="kapitel-1" onBack={() => go('system')} onDenied={() => go('login')} />
        )}
      </Shell>
    </ProgressProvider>
  );
}
