import { useState } from 'react';
export default function HabitTracker() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Exercise', completed: false },
    { id: 2, name: 'Read a book', completed: false },
    { id: 3, name: 'Drink water', completed: false }
  ]);
  return <div className="HabitMain-container">
    <h2>Habit Tracker</h2>
    <p aria-live="polite">{habits.filter(habit => habit.completed).length} of {habits.length} complete</p>
    <ul>{habits.map(habit => <li key={habit.id}>
      <label className={habit.completed ? 'is-done' : 'not-done'}>
        <input type="checkbox" checked={habit.completed} onChange={() => setHabits(current => current.map(item => item.id === habit.id ? {...item, completed: !item.completed} : item))} />
        {habit.name} — {habit.completed ? 'Done' : 'Pending'}
      </label>
    </li>)}</ul>
  </div>;
}
