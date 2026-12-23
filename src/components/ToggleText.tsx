
import { useState } from 'react';

function Toggle(){

    const [text, setText] = useState("Hello Student");

    return(
        <>

        <p>{text}</p>

        <button onClick={()=>setText("Welcome to React Class!")}>Click</button>

        
        </>


    );
}

export default Toggle;