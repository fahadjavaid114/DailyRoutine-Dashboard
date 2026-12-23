import { useState } from 'react';
import '../style.css'; 

function HabitTracker() {

    const [habits, setHabits] = useState([
        { id: 1, name: 'Exercise', completed: false },
        { id: 2, name: 'Read a book', completed: false },
        { id: 3, name: 'Gym Time', completed: false }
    ]);

    const changeHabit = (id: number) => {
        habits.forEach(habit => {
            if (habit.id === id) {
                habit.completed = !habit.completed;
            }

        });
        setHabits([...habits]);
    }

    return (
        <div className='HabitMain-container'>
            <h2>Habit Tracker</h2>
            <ul>{habits.map((habit) => (
                <li key={habit.id} onClick={() => changeHabit(habit.id)} className={habit.completed ? "is-done" : "not-done"}>
                    {habit.name} {habit.completed ? " - Done" : " - Pending"}
                </li>
            ))}
            </ul>
        </div>
    );

}

export default HabitTracker;