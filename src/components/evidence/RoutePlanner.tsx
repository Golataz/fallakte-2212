import { useRef, useState } from 'react';
import type { RouteMapContent } from '../../puzzles/hnw03';
import { RouteMap } from './RouteMap';
import '../Form.css';
import './PhotoSequencer.css';
import './RoutePlanner.css';

export interface RoutePlannerProps {
  map: RouteMapContent;
  completed: boolean;
  /** Gespeicherter Zwischenstand oder `null`. */
  arrangement: string[] | null;
  /** Lösung – wird nach Abschluss als bestätigte Route angezeigt. */
  solvedRoute: string[];
  onArrange: (ids: string[]) => void;
  onComplete: () => void;
  verify: (ids: string[]) => Promise<boolean>;
}

/** Stufe 1 von HNW-03: Route durch Antippen der Stationen festlegen. */
export function RoutePlanner({
  map, completed, arrangement, solvedRoute, onArrange, onComplete, verify,
}: RoutePlannerProps) {
  const names = new Map(map.stations.map((s) => [s.id, s.name]));
  const connected = (a: string, b: string) =>
    map.edges.some((e) => (e.from === a && e.to === b) || (e.from === b && e.to === a));

  // Gespeicherte Route nur übernehmen, wenn sie zur Karte passt.
  const isValidRoute = (ids: string[] | null): ids is string[] =>
    !!ids && ids.every((id, i) => names.has(id) && ids.indexOf(id) === i && (i === 0 || connected(ids[i - 1], id)));

  const [route, setRoute] = useState<string[]>(() => (isValidRoute(arrangement) ? arrangement : []));
  const routeRef = useRef(route);
  routeRef.current = route;

  const [checking, setChecking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [justCompleted, setJustCompleted] = useState(false);

  const shown = completed ? solvedRoute : route;
  const last = route[route.length - 1];

  const update = (next: string[], message: string) => {
    routeRef.current = next;
    setRoute(next);
    onArrange(next);
    setFailed(false);
    setAnnounce(message);
  };

  const isSelectable = (id: string) =>
    route.length === 0 || id === last || (!route.includes(id) && connected(last, id));

  const select = (id: string) => {
    if (completed || checking) return;
    const cur = routeRef.current;
    const tail = cur[cur.length - 1];
    const name = names.get(id);
    if (cur.length === 0) return update([id], `${name} als Station 1 gewählt.`);
    if (id === tail) return update(cur.slice(0, -1), `${name} aus der Route entfernt.`);
    if (cur.includes(id)) return setAnnounce(`${name} ist bereits Teil der Route.`);
    if (!connected(tail, id)) return setAnnounce(`Kein eingezeichneter Weg von ${names.get(tail)} nach ${name}.`);
    update([...cur, id], `${name} als Station ${cur.length + 1} gewählt.`);
  };

  const undo = () => {
    if (route.length) update(route.slice(0, -1), `${names.get(last)} aus der Route entfernt.`);
  };
  const reset = () => update([], 'Route zurückgesetzt.');

  const check = async () => {
    if (checking || route.length < 2) return;
    setChecking(true);
    setFailed(false);
    const [ok] = await Promise.all([
      verify(routeRef.current).catch(() => false),
      new Promise((r) => window.setTimeout(r, 700)),
    ]);
    setChecking(false);
    if (ok) {
      setJustCompleted(true);
      onComplete();
    } else {
      setFailed(true);
      setShaking(true);
    }
  };

  return (
    <section className={`seq route${completed ? ' seq--done' : ''}`} aria-label={map.stage.label}>
      <p className="viewer__instruction">
        <span className="viewer__instruction-mark mono">{map.stage.label}</span>
        {completed ? map.stage.lockedText : map.stage.instruction}
      </p>

      <div className="route__sheet">
        <div className="route__scroll">
          <RouteMap
            map={map}
            route={shown}
            confirmed={completed}
            onSelect={completed ? undefined : select}
            isSelectable={isSelectable}
          />
        </div>
      </div>
      <p className="route__swipe mono" aria-hidden>← Karte seitlich verschieben →</p>

      <div className="route__trail">
        <span className="route__trail-label mono">{completed ? 'Bestätigte Route' : 'Gewählte Route'}</span>
        {shown.length ? (
          <ol className="route__steps">
            {shown.map((id, i) => (
              <li key={id}>
                <span className="route__step-nr mono">{String(i + 1).padStart(2, '0')}</span>
                {names.get(id)}
              </li>
            ))}
          </ol>
        ) : (
          <p className="route__empty">Noch keine Station gewählt.</p>
        )}
        {!completed && (
          <div className="route__tools">
            <button type="button" className="route__tool mono" onClick={undo} disabled={!route.length || checking}>
              ← Letzte Station entfernen
            </button>
            <button type="button" className="route__tool mono" onClick={reset} disabled={!route.length || checking}>
              Route zurücksetzen
            </button>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">{announce}</p>

      {completed ? (
        <p className={`seq__confirmed mono${justCompleted ? ' seq__confirmed--new' : ''}`} role="status">
          <span aria-hidden>✓</span> {map.stage.lockedTitle}
        </p>
      ) : (
        <div
          className={`seq__check${shaking ? ' shake' : ''}`}
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShaking(false); }}
        >
          <button type="button" className="btn seq__btn" onClick={check} disabled={checking || route.length < 2}>
            {checking ? 'Prüfe …' : map.stage.check}
          </button>
          {failed && (
            <div className="notice" role="alert">
              <span><strong>{map.stage.failure.title}</strong><br />{map.stage.failure.text}</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
