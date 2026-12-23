
import { useState } from 'react';

function ShowMessageInput(){
const [message, setMessage] = useState("");

    return(
        <>
        <input type='text' placeholder='Idhr likho Bhai' value={message}
        onChange={(e)=>setMessage(e.target.value)}/>
        <p>{message}</p>

        </>
    );

}

export default ShowMessageInput;
