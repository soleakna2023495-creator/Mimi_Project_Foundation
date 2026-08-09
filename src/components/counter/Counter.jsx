import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div >
            <h1>My count: {count}</h1>
            <br />
            <button className="bg-blue-400 border rounded-2xl p-4 " onClick={() => setCount(count + 2)}>Increment</button>
            <button className="bg-red-400 border rounded-2xl p-4" onClick={() => setCount(count - 2)}>Decrement</button>
        </div>
    )
}