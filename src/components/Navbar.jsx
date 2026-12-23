import React from 'react';
import '../style.css'; 

function Navbar() {
    return (
        <nav className="navbar">
            <h1>Daily Dashboard</h1>
            <ul className="nomi">
                <li><a href="#">Task Manager</a></li>
                <li><a href="#">Habit Tracker</a></li>
                <li><a href="#">Daily Routine</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;