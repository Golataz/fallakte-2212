import { Shell } from './components/Shell';
import { useView } from './hooks/useView';
import { LoginView } from './views/LoginView';
import { RecoveryView } from './views/RecoveryView';
import { SystemView } from './views/SystemView';
import { InterludeView } from './views/InterludeView';
import { ChapterView } from './views/ChapterView';
import { ProgressProvider } from './state/ProgressContext';
import { chapterContent } from './data/chapters';

export default function App() {
  const { view, go } = useView();
  const chapter = chapterContent(view);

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
          <SystemView key="system" onLeave={() => go('login')} onOpenChapter={go} />
        )}
        {view === 'nachtraege' && <InterludeView key="nachtraege" onBack={() => go('system')} />}
        {chapter && (
          <ChapterView key={chapter.view} chapter={chapter} onBack={() => go('system')} onDenied={() => go('login')} />
        )}
      </Shell>
    </ProgressProvider>
  );
}
