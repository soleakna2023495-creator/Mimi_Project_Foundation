// import { useEffect } from "react";

// function UseEffect() {
//   useEffect(() => {
//     const timer = setInterval(() => {
//       console.log("Hello");
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div>
//       <h1>Open the Console</h1>
//     </div>
//   );
// }

// export default UseEffect;



// // no Dependecy 
// import { useEffect, useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Component rendered", count);
//   });

//   return (
//     <button onClick={() => setCount(count + 1)}>
//       {count}
//     </button>
//   );
// }
// export default App;



// // Empty Dependency Array []
// import { useEffect } from "react";

// function App() {

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => console.log(data));
//   }, []);

//   return (
//     <h1>Check Console</h1>
//   );
// }

// export default App;




// Dependency Array with Values [value]
import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count is:", count);
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
