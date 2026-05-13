import { useState } from "react";

function App(){
    const[count, setCount]=useState(0);

    function Increment(){
        setCount(count+5);
    }

    function Decrement(){
        setCount(count-5)
    }

    return(
        <>
        <h1>Counter</h1>
        <h1>{count}</h1>
        <button onClick={Increment} disabled={count>=20}>Increase</button>
        <button onClick={Decrement} disabled={count==0}>Decrease</button>
        {count>=20 && <p>Limit exceeded</p>}
        </>
    )
}
export default App;
