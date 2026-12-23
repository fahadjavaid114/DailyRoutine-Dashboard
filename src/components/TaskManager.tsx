import { useState } from 'react';

function TaskManager() {
    const [tasks, setTasks] = useState<string[]>([]);
    const [text, setText] = useState("");


    const addOneTask = () => {
        setTasks([...tasks, text]);
        setText("");
    };

    return (
        <div >

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a task"
            />

            <button onClick={addOneTask}>Add Task</button>

            <ul>
                {tasks.map((item, index) => (
                    <li key={index}>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskManager;