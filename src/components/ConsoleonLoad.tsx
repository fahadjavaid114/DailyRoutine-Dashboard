import { useEffect } from "react";


function ConsoleOnLoad() {

    //const [message, setMessage] = useState("Welcome to the Console On Load component!");
    const message= "Welcome to the Console On Load component!"; // Message to display in the alert

    useEffect(() => {
       console.info(message); // Log a message with the message when the component loads
    }, []); // Empty dependency array ensures this runs only once on mount

return (
    <div>
        
    </div>
);

}

export default ConsoleOnLoad;