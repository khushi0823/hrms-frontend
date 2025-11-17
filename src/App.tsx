import EmployeeList from "./pages/EmployeeList/EmployeeList";

function App() {
  return (
    // <div>
      <EmployeeList />
    // {/* </div> */}
  );
}

export default App;



// import React, { useEffect, useState } from "react";

// function App() {
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     // Simulate a layout shift after 2 seconds
//     setTimeout(() => setShow(true), 2000);
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 style={{ fontSize: "2rem" }}>Hello Web Vitals!</h1>
      
//       {/* Large image to trigger LCP */}
//       <img
//         src="https://via.placeholder.com/800x400"
//         alt="Large Example"
//         style={{ display: "block", marginTop: "20px" }}
//       />

//       {/* Dynamic div to trigger CLS */}
//       {show && <div style={{ height: "200px", background: "lightblue" }}>Layout Shift!</div>}

//       {/* Button to trigger FID */}
//       <button onClick={() => alert("Button clicked!")}>Click me (FID)</button>
//     </div>
//   );
// }

// export default App;
