'use client';

import { useMemo, useState } from 'react';
import { TASKS, TR, Task, TrackKey } from '@/lib/data';
import { daysUntil, leftLabel, nextTask, pct, Progress, val, ymd } from '@/lib/logic';
import TrackOrbit3D from './TrackOrbit3D';

type Props = {
  S: Progress;
  now: Date;
  selected: TrackKey | null;
  onSelect: (track: TrackKey) => void;
  onStatus: (task: Task, status: number) => void;
};
type Filter = 'all' | 'todo' | 'doing' | 'done';
type View = 'modules' | 'kanban';

const STATUS_LABELS = ['Not started', 'In progress', 'Done'];

function statusCounts(tasks: Task[], progress: Progress) {
  return tasks.reduce(
    (counts, task) => {
      counts[val(progress, task)] += 1;
      return counts;
    },
    [0, 0, 0],
  );
}

function activeDaysThisWeek(progress: Progress, now: Date) {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const offset = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - offset);
  let activeDays = 0;
  for (let day = 0; day < 7; day += 1) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + day);
    if (progress[`day|${ymd(date)}`] === 2) activeDays += 1;
  }
  return activeDays;
}

function setCardTilt(event: React.MouseEvent<HTMLElement>) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  card.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
  card.style.setProperty('--tilt-y', `${(x - 0.5) * 9}deg`);
  card.style.setProperty('--shine-x', `${x * 100}%`);
  card.style.setProperty('--shine-y', `${y * 100}%`);
}

function resetCardTilt(event: React.MouseEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg');
  event.currentTarget.style.setProperty('--tilt-y', '0deg');
}

function TaskCard({ task, status, now, onStatus }: {
  task: Task;
  status: number;
  now: Date;
  onStatus: (task: Task, status: number) => void;
}) {
  const daysLeft = task.due && task.d ? daysUntil(task.d, now) : null;
  const overdue = daysLeft !== null && daysLeft < 0;
  const nextStatus = (status + 1) % STATUS_LABELS.length;
  return (
    <article
      className="track-task"
      data-status={status}
      draggable
      onDragStart={event => {
        event.dataTransfer.setData('text/plain', task.id);
        event.dataTransfer.effectAllowed = 'move';
      }}
    >
      <button
        type="button"
        className="track-task-state"
        aria-label={`${task.title}: ${STATUS_LABELS[status]}. Click to set ${STATUS_LABELS[nextStatus]}.`}
        title={`${STATUS_LABELS[status]} · Click to set ${STATUS_LABELS[nextStatus]}`}
        onClick={() => onStatus(task, nextStatus)}
      >
        {status === 2 ? '✓' : status === 1 ? '◐' : ''}
      </button>
      <div className="track-task-copy">
        <h4>{task.title}</h4>
        {task.note && <p>{task.note}</p>}
        {task.details && (
          <details className="track-task-details">
            <summary>Read project brief</summary>
            <p>{task.details}</p>
          </details>
        )}
        {task.d && (
          <span className={`track-task-date${overdue ? ' overdue' : ''}`}>
            {task.due && daysLeft !== null ? leftLabel(daysLeft) : 'Scheduled'} · {task.d}
          </span>
        )}
      </div>
    </article>
  );
}

export default function Tracks({ S, now, selected, onSelect, onStatus }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [hideDone, setHideDone] = useState(false);
  const [view, setView] = useState<View>('modules');
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  const allCounts = statusCounts(TASKS, S);
  const totalDone = allCounts[2];
  const totalInProgress = allCounts[1];
  const activeDays = activeDaysThisWeek(S, now);
  const trackKeys = Object.keys(TR) as TrackKey[];

  const tasksForTrack = useMemo(
    () => selected ? TASKS.filter(task => task.tr === selected) : [],
    [selected, TASKS.length],
  );
  const groups = useMemo(() => {
    const names = [...new Set(tasksForTrack.map(task => task.g || 'Ungrouped'))];
    return names.map(name => ({
      name,
      tasks: tasksForTrack.filter(task => (task.g || 'Ungrouped') === name),
    }));
  }, [tasksForTrack]);
  const currentGroup = groups.find(group => group.tasks.some(task => val(S, task) < 2))?.name;
  const visibleTasks = tasksForTrack.filter(task => {
    const status = val(S, task);
    if (hideDone && status === 2) return false;
    if (filter === 'todo' && status !== 0) return false;
    if (filter === 'doing' && status !== 1) return false;
    if (filter === 'done' && status !== 2) return false;
    const text = `${task.title} ${task.note || ''} ${task.g || ''}`.toLowerCase();
    return text.includes(query.trim().toLowerCase());
  });
  const selectedCounts = statusCounts(tasksForTrack, S);
  const next = selected ? nextTask(S, selected) : undefined;
  const activeDeadlines = tasksForTrack
    .filter(task => task.due && task.d && val(S, task) < 2)
    .sort((a, b) => a.d!.localeCompare(b.d!));
  const upcomingDeadline = activeDeadlines.find(task => daysUntil(task.d!, now) >= 0)
    || activeDeadlines.filter(task => daysUntil(task.d!, now) < 0).sort((a, b) => b.d!.localeCompare(a.d!))[0];

  const setTaskStatus = (task: Task, status: number) => {
    if (status !== val(S, task)) onStatus(task, status);
  };

  const columns = [
    { status: 0, title: 'Not started', count: selectedCounts[0] },
    { status: 1, title: 'In progress', count: selectedCounts[1] },
    { status: 2, title: 'Done', count: selectedCounts[2] },
  ];

  return (
    <div className="track-explorer">
      <section className="track-intro">
        <div>
          <span className="track-kicker">TRACK DASHBOARD</span>
          <h2>All tracks</h2>
          <p>One clear view of your courses, events, milestones, and momentum.</p>
        </div>
        <span className="track-intro-count">{trackKeys.length} tracks</span>
      </section>

      <section className="track-stats" aria-label="Learning overview">
        <article className="track-stat">
          <span className="track-stat-icon">◎</span>
          <div><b>{TASKS.length}</b><span>Tracked tasks</span></div>
        </article>
        <article className="track-stat">
          <span className="track-stat-icon is-done">✓</span>
          <div><b>{totalDone}</b><span>Completed</span></div>
        </article>
        <article className="track-stat">
          <span className="track-stat-icon is-active">◐</span>
          <div><b>{totalInProgress}</b><span>In progress</span></div>
        </article>
        <article className="track-stat">
          <span className="track-stat-icon is-week">↗</span>
          <div><b>{activeDays}<small> / 7</small></b><span>Active days this week</span></div>
        </article>
      </section>

      <section className="track-orbit-section">
        <div className="track-section-heading">
          <div><span className="track-kicker">YOUR LEARNING UNIVERSE</span><h3>Progress in orbit</h3></div>
          <span>Each planet represents a track</span>
        </div>
        <TrackOrbit3D S={S} selected={selected} onSelect={onSelect} />
      </section>

      <section className="track-paths-section">
        <div className="track-section-heading">
          <div><span className="track-kicker">OVERVIEW</span><h3>Learning paths</h3></div>
          <span>Choose a path to see its modules and tasks</span>
        </div>
        <div className="track-path-grid">
          {trackKeys.map((key, index) => {
            const tasks = TASKS.filter(task => task.tr === key);
            const counts = statusCounts(tasks, S);
            const percent = pct(S, key);
            const upcoming = nextTask(S, key);
            return (
              <button
                type="button"
                key={key}
                className={`track-path-card${selected === key ? ' is-selected' : ''}`}
                style={{ ['--track-color' as string]: TR[key].c, animationDelay: `${index * 55}ms` }}
                onMouseMove={setCardTilt}
                onMouseLeave={resetCardTilt}
                onClick={() => onSelect(key)}
                aria-pressed={selected === key}
              >
                <span className="track-card-top">
                  <span className="track-card-symbol"><i /></span>
                  <span className="track-card-ring" style={{ ['--track-pct' as string]: `${percent}%` }}>
                    <span>{percent}<small>%</small></span>
                  </span>
                </span>
                <span className="track-card-title">{TR[key].n}</span>
                <span className="track-card-description">{TR[key].d}</span>
                <span className="track-card-counts">
                  <span><i className="done" />{counts[2]} done</span>
                  <span><i className="doing" />{counts[1]} active</span>
                  <span><i className="todo" />{counts[0]} left</span>
                </span>
                <span className="track-card-distribution" aria-label={`${counts[2]} done, ${counts[1]} in progress, ${counts[0]} not started`}>
                  <i className="done" style={{ width: `${tasks.length ? counts[2] / tasks.length * 100 : 0}%` }} />
                  <i className="doing" style={{ width: `${tasks.length ? counts[1] / tasks.length * 100 : 0}%` }} />
                  <i className="todo" style={{ width: `${tasks.length ? counts[0] / tasks.length * 100 : 0}%` }} />
                </span>
                <span className="track-card-next">
                  <span>{upcoming ? 'UP NEXT' : tasks.length ? 'STATUS' : 'READY WHEN YOU ARE'}</span>
                  <b>{upcoming?.title || (tasks.length ? 'All tasks complete' : 'Add courses when ready')}</b>
                </span>
                <span className="track-card-open">{selected === key ? 'Currently selected' : 'Explore path'} <i>↗</i></span>
              </button>
            );
          })}
        </div>
      </section>

      {selected && (
        <section className="track-detail" id="trk" style={{ ['--track-color' as string]: TR[selected].c }}>
          <header className="track-detail-header">
            <div className="track-detail-identity">
              <span className="track-detail-mark"><i /></span>
              <div><span className="track-kicker">TRACK WORKSPACE</span><h3>{TR[selected].n}</h3><p>{TR[selected].d}</p></div>
            </div>
            <button type="button" className="track-close" onClick={() => onSelect(selected)}>Close <span>×</span></button>
          </header>

          <div className="track-detail-overview">
            <div className="track-detail-progress">
              <span className="track-large-ring" style={{ ['--track-pct' as string]: `${pct(S, selected)}%` }}>
                <span><b>{pct(S, selected)}%</b><small>complete</small></span>
              </span>
            </div>
            <div className="track-detail-metrics">
              {columns.map(column => (
                <div key={column.status} className="track-detail-metric">
                  <span className={`track-metric-dot status-${column.status}`} />
                  <b>{column.count}</b><small>{column.title}</small>
                </div>
              ))}
            </div>
            <div className="track-detail-focus">
              <span className="track-kicker">NEXT FOCUS</span>
              <b>{next?.title || 'Everything is complete'}</b>
              <small>{upcomingDeadline ? `${daysUntil(upcomingDeadline.d!, now) < 0 ? 'Closest overdue deadline' : 'Next deadline'} · ${upcomingDeadline.d} (${leftLabel(daysUntil(upcomingDeadline.d!, now))})` : 'Pick a task to keep your momentum going.'}</small>
            </div>
          </div>

          <div className="track-work-toolbar">
            <div className="track-filters" role="group" aria-label="Filter tasks by status">
              {([
                ['all', 'All tasks'],
                ['todo', 'Not started'],
                ['doing', 'In progress'],
                ['done', 'Done'],
              ] as [Filter, string][]).map(([key, title]) => (
                <button type="button" key={key} className={filter === key ? 'is-active' : ''} onClick={() => setFilter(key)}>{title}</button>
              ))}
            </div>
            <div className="track-work-actions">
              <label className="track-search">
                <span aria-hidden="true">⌕</span>
                <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search tasks or modules" aria-label="Search tasks or modules" />
              </label>
              <label className="track-hide-done">
                <input type="checkbox" checked={hideDone} onChange={event => setHideDone(event.target.checked)} />
                Hide completed
              </label>
              <div className="track-view-switch" role="group" aria-label="Task view">
                <button type="button" className={view === 'modules' ? 'is-active' : ''} onClick={() => setView('modules')}>Modules</button>
                <button type="button" className={view === 'kanban' ? 'is-active' : ''} onClick={() => setView('kanban')}>Kanban</button>
              </div>
            </div>
          </div>

          {view === 'modules' ? (
            <div className="track-modules">
              {groups.map((group, index) => {
                const counts = statusCounts(group.tasks, S);
                const shownTasks = group.tasks.filter(task => visibleTasks.includes(task));
                if (!shownTasks.length) return null;
                const progressValue = group.tasks.length
                  ? Math.round(group.tasks.reduce((sum, task) => sum + (val(S, task) === 2 ? 100 : val(S, task) === 1 ? 50 : 0), 0) / group.tasks.length)
                  : 0;
                return (
                  <details
                    key={group.name}
                    className="track-module"
                    open={openModules[group.name] ?? group.name === currentGroup}
                    onToggle={event => {
                      const isOpen = (event.currentTarget as HTMLDetailsElement).open;
                      setOpenModules(previous => previous[group.name] === isOpen ? previous : { ...previous, [group.name]: isOpen });
                    }}
                  >
                    <summary className="track-module-summary">
                      <span className="track-module-chevron">›</span>
                      <span className="track-module-title">
                        <b>{group.name}</b>
                        {group.name === currentGroup && <em>Current</em>}
                      </span>
                      <span className="track-module-progress">{counts[2]} / {group.tasks.length}</span>
                      <span className="track-module-bar"><i style={{ width: `${progressValue}%` }} /></span>
                    </summary>
                    <div className="track-module-list">
                      {shownTasks.map((task, index) => (
                        <TaskCard key={`${group.name}:${task.id}:${index}`} task={task} status={val(S, task)} now={now} onStatus={setTaskStatus} />
                      ))}
                    </div>
                  </details>
                );
              })}
              {visibleTasks.length === 0 && <p className="track-empty">No tasks match these filters. Try a different search or status.</p>}
            </div>
          ) : (
            <div className="track-kanban">
              {columns.map(column => {
                const columnTasks = visibleTasks.filter(task => val(S, task) === column.status);
                return (
                  <section
                    className={`track-kanban-column status-${column.status}`}
                    key={column.status}
                    onDragOver={event => event.preventDefault()}
                    onDrop={event => {
                      event.preventDefault();
                      const id = event.dataTransfer.getData('text/plain');
                      const task = tasksForTrack.find(item => item.id === id);
                      if (task) setTaskStatus(task, column.status);
                    }}
                  >
                    <header><span><i />{column.title}</span><b>{columnTasks.length}</b></header>
                    <div className="track-kanban-list">
                      {columnTasks.map((task, index) => (
                        <TaskCard key={`${column.status}:${task.id}:${index}`} task={task} status={column.status} now={now} onStatus={setTaskStatus} />
                      ))}
                    </div>
                    {columnTasks.length === 0 && <p className="track-kanban-empty">Drop a task here</p>}
                  </section>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
