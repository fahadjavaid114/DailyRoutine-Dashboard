import Navbar from './components/Navbar.tsx';
import TaskManager from './components/TaskManager.tsx';
import HabitTracker from './components/HabitTracker.tsx';
import RoutineCard from './components/RoutineCard';
import Counter from './components/Counter.tsx';
import Toggle from './components/ToggleText.tsx';
import HideShowMessage from './components/HideShowMessage.tsx';
import ShowMessageInput from './components/ShowMessageInput.tsx';
import './style.css';
import ConsoleOnLoad from './components/ConsoleonLoad.tsx';
import ContextLight from './components/ContextLight.tsx';
import ChangeInputColor from './components/UseReference.tsx';

function App() {

  const myRoutines = [
    { id: 1, title: "Morning Yoga", desc: "15 mins of stretching", status: "Completed" },
    { id: 2, title: "Deep Work", desc: "Focus on React project", status: "Pending" },
    { id: 3, title: "Gym Time", desc: "Leg day today!", status: "Pending" }
  ];

  return (
    <>

    <ChangeInputColor/>
    <ContextLight/>
    <ConsoleOnLoad/>
    <HideShowMessage/>
    <Toggle/>

    <Counter/>
    <ShowMessageInput/>



    <Navbar />
      <h2 className="RoutineTitle">Task Manager</h2>

      
          <TaskManager />
        
      
      

      <HabitTracker/>

      <h2 className="RoutineTitle">Daily Routine</h2>
      <div className="routine-container">
        {myRoutines.map(routine => (
          <RoutineCard 
            key={routine.id} 
            title={routine.title} 
            desc={routine.desc} 
            status={routine.status} 
          />
        ))}
      </div>
    
    
    </>
  );
}
  export default App;