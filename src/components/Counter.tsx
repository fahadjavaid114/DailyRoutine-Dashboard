import {useState} from "react";

function Counter() {

    const [count, setCount]=useState(0);
    const [text, setText]=useState("");

    return(
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={()=>{setCount(count+1); setText("");}}>Increment</button>
            <button onClick={()=>{
                if(count===0) setText("Counter is already at zero!");
                else 
                    {setCount(count-1); 
                    setText("");}
                }}>Decrement</button>

                <button onClick={()=>{setCount(0); setText("");}}>Reset</button>
            {text && <p>{text}</p>}

        </div>

    );

}

export default Counter;