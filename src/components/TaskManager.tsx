import { useRef, useState } from 'react';
type Task = { id: number; text: string; completed: boolean };
export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState('');
  const nextId = useRef(1);
  function addOneTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    const task = { id: nextId.current++, text: value, completed: false };
    setTasks(current => [...current, task]);
    setText('');
  }
  return (
    <div>
      <form onSubmit={addOneTask}>
        <label htmlFor="task-entry">New task</label>
        <input id="task-entry" value={text} onChange={event => setText(event.target.value)} placeholder="Enter a task" />
        <button type="submit" disabled={!text.trim()}>Add Task</button>
      </form>
      <p aria-live="polite">{tasks.filter(task => task.completed).length} of {tasks.length} complete</p>
      <ul>
        {tasks.map(task => <li key={task.id}>
          <label className={task.completed ? 'done' : 'pending'}>
            <input type="checkbox" checked={task.completed} onChange={() => setTasks(current => current.map(item => item.id === task.id ? {...item, completed: !item.completed} : item))} />
            {task.text}
          </label>
          <button aria-label={'Remove ' + task.text} onClick={() => setTasks(current => current.filter(item => item.id !== task.id))}>Remove</button>
        </li>)}
      </ul>
    </div>
  );
}
