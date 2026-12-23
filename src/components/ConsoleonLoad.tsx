import { useEffect, useState } from "react";


function ConsoleOnLoad() {

    //const [message, setMessage] = useState("Welcome to the Console On Load component!");
    const message= "Welcome to the Console On Load component!"; // Message to display in the alert

    useEffect(() => {
       alert(message); // Show an alert with the message when the component loads
    }, []); // Empty dependency array ensures this runs only once on mount

return (
    <div>
        
    </div>
);

}

export default ConsoleOnLoad;