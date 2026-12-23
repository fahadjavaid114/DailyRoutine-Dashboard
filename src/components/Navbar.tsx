
import '../style.css'; 

function Navbar() {
    return (
        <nav className="navbar">
            <h1>Daily Dashboard</h1>
            <ul className="nomi">
                <li><a href="#tasks">Task Manager</a></li>
                <li><a href="#habits">Habit Tracker</a></li>
                <li><a href="#routines">Daily Routine</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;