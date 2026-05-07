import { useState, useEffect } from 'react';

function Counter(){

const [count, setCount] = useState(0);
const [name, setName] = useState("");

// useEffect that runs on every render
useEffect(() => {
  console.log("Component rendered");
});

// useEffect that runs only when count changes
useEffect(() => {
  console.log("Component mounted: count updated");
}, [count]);

// useEffect that runs once
useEffect(() => {
  console.log("Component mounted!!!");

  return () => {
    console.log("Component unmounted");
  }
}, []);

return (
    <div style={{ padding: '20px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
      
      <div style={{ marginTop: '20px' }}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>Name: {name}</p>
      </div>
    </div>
  );
}

export default Counter;