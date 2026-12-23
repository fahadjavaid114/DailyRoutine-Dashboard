import { useState } from 'react';
export default function RoutineCard({ title, desc, status }: { title: string; desc: string; status: string }) {
  const [completed, setCompleted] = useState(status === 'Completed');
  return <article className="card">
    <h3>{title}</h3>
    <p>{desc}</p>
    <p className={completed ? 'done' : 'pending'}>{completed ? 'Completed' : 'Pending'}</p>
    <button aria-label={'Toggle ' + title} aria-pressed={completed} onClick={() => setCompleted(current => !current)}>{completed ? 'Mark pending' : 'Mark complete'}</button>
  </article>;
}
