import { useState } from "react";

function TestUseState(){
    let [count,setCount]=useState(0);

    function increment() {
        console.log("count before", count);
        setCount(count+1);
        console.log("count after",count);
    }

    function decrement() {
        console.log("count before", count);
        setCount(count-1);
        console.log("count after",count);
    }
    return (
        <div>
            <h1>
                count:{count}
            </h1>
            <button onClick= {increment}>Increment</button>
            <button onClick= {decrement}>decrement</button>
        </div>
    )
}

export default TestUseState;