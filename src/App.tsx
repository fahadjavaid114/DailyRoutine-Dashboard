import Navbar from './components/Navbar.tsx';
import TaskManager from './components/TaskManager.tsx';
import HabitTracker from './components/HabitTracker.tsx';
import RoutineCard from './components/RoutineCard.tsx';
import Counter from './components/Counter.tsx';
import Toggle from './components/ToggleText.tsx';
import HideShowMessage from './components/HideShowMessage.tsx';
import ShowMessageInput from './components/ShowMessageInput.tsx';
import ConsoleOnLoad from './components/ConsoleonLoad.tsx';
import ContextLight from './components/ContextLight.tsx';
import ChangeInputColor from './components/UseReference.tsx';
import Propss from './components/Propss.tsx';
import './style.css';
const routines = [
  { id: 1, title: 'Morning Yoga', desc: '15 minutes of stretching', status: 'Completed' },
  { id: 2, title: 'Deep Work', desc: 'Focus on one project', status: 'Pending' },
  { id: 3, title: 'Gym Time', desc: 'Daily workout', status: 'Pending' },
];
export default function App() {
  return <>
    <Navbar />
    <main>
      <section id="tasks"><h2>Task Manager</h2><TaskManager /></section>
      <section id="habits"><HabitTracker /></section>
      <section id="routines"><h2>Daily Routines</h2>
        <div className="routine-container">{routines.map(({ id, ...routine }) => <RoutineCard key={id} {...routine} />)}</div>
      </section>
      <section><details><summary>React practice components</summary>
        <ChangeInputColor /><ContextLight /><ConsoleOnLoad /><HideShowMessage /><Toggle /><Counter /><ShowMessageInput />
        <Propss name="Sample Person" age={25} city="Sample City" />
      </details></section>
    </main>
  </>;
}
