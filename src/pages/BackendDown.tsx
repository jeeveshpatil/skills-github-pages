import { Logo } from '../components/Logo';
import { Button } from '../components/ui';

/** Shown when the backend doesn't answer, typically a free Supabase project paused after a week of inactivity. */
export default function BackendDown({ onRetry, retrying }: { onRetry: () => void; retrying: boolean }) {
  return (
    <div className="min-h-full bg-grid grid place-items-center p-6">
      <div className="panel brackets chamfer max-w-md w-full p-6 space-y-4 rise">
        <Logo />
        <div className="font-mono text-xs text-amber tracking-widest">SERVER OFFLINE</div>
        <h1 className="text-2xl">The game server is sleeping</h1>
        <p className="text-sm">ShadowHunt couldn't reach its server. This usually means the free backend was paused after a period of no
          players, or your connection is offline. Nothing is lost. The owner can wake it up in a couple of minutes.</p>
        <Button className="w-full" onClick={onRetry} loading={retrying}>Try again</Button>
        <details className="text-xs text-mute">
          <summary className="cursor-pointer text-soft">I run this server, so how do I wake it?</summary>
          <p className="mt-2">Open the Supabase dashboard, select the project and press <b>Restore project</b>. Then make sure the
            <i> Keep backend alive</i> GitHub Action is enabled so it doesn't fall asleep again.</p>
        </details>
        <a className="block font-mono text-[11px] text-cyan underline" href="https://github.com/jeeveshpatil/skills-github-pages" target="_blank" rel="noreferrer">Open-source project on GitHub</a>
      </div>
    </div>
  );
}
