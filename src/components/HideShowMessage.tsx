import { useState } from "react";

function HideShowMessage(){

    const [showMessage, setShowMessage] = useState(false);

return(

    <>
    <button onClick={()=>setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
    </button>

    {showMessage && <p>Hello! I am the secret message! </p>}
    </>
);
}

export default HideShowMessage;