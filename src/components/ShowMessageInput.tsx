
import { useState } from 'react';

function ShowMessageInput(){
const [message, setMessage] = useState("");

    return(
        <>
        <input type='text' placeholder='Enter a message' aria-label='Live message preview' value={message}
        onChange={(e)=>setMessage(e.target.value)}/>
        <p>{message}</p>

        </>
    );

}

export default ShowMessageInput;
