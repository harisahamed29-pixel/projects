
// // // // // import { useState } from "react";

// // // // // function App() {
// // // // //   const [name, setName] = useState("");
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");

// // // // //   return (
// // // // //     <div>
// // // // //       <h2>Registration Form</h2>

// // // // //       <input
// // // // //         type="text"
// // // // //         onChange={(e) => setName(e.target.value)}
// // // // //         placeholder="Enter Your Name"
// // // // //       />

// // // // //       <br /><br />

// // // // //       <input
// // // // //         type="email"
// // // // //         onChange={(e) => setEmail(e.target.value)}
// // // // //         placeholder="Enter Your Email"
// // // // //       />

// // // // //       <br /><br />

// // // // //       <input
// // // // //         type="password"
// // // // //         onChange={(e) => setPassword(e.target.value)}
// // // // //         placeholder="Enter Your Password"
// // // // //       />

// // // // //       <p>
// // // // //         {password ? "Entered" : ""}
// // // // //       </p>

// // // // //       <h3>Registration Details</h3>

// // // // //       <p>Name: {name}</p>
// // // // //       <p>Email: {email}</p>
// // // // //       <p>Password: {password ? "Entered" : ""}</p>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // // export default App;

// // // // import React, { useState, useEffect } from "react";

// // // // function App() {
// // // //   const [count, setCount] = useState(0);

// // // //   useEffect(() => {
// // // //     document.title = "count: " + count;
// // // //   }, [count]);

// // // //   return (
// // // //     <div>
// // // //       <h2>Count: {count}</h2>

// // // //       <button onClick={() => setCount(count + 1)}>
// // // //         Click Me
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;


// // // import React, { useState, useEffect } from "react";

// // // function App() {
// // //   const [products, setProducts] = useState([
// // //     { id: 1, name: "Laptop", price: 50000, quantity: 0, stock: 5 },
// // //     { id: 2, name: "Mobile", price: 20000, quantity: 0, stock: 10 },
// // //     { id: 3, name: "Headphone", price: 2000, quantity: 0, stock: 8 }
// // //   ]);

// // //   const totalItems = products.reduce(
// // //     (total, p) => total + p.quantity, 0
// // //   );

// // //   useEffect(() => {
// // //     console.log("Cart Updated:", totalItems);
// // //   }, [totalItems]);

// // //   const addToCart = (id) => {
// // //     setProducts(prev =>
// // //       prev.map(p =>
// // //         p.id === id && p.quantity < p.stock
// // //           ? { ...p, quantity: p.quantity + 1 }
// // //           : p
// // //       )
// // //     );
// // //   };

// // //   const removeFromCart = (id) => {
// // //     setProducts(prev =>
// // //       prev.map(p =>
// // //         p.id === id && p.quantity > 0
// // //           ? { ...p, quantity: p.quantity - 1 }
// // //           : p
// // //       )
// // //     );
// // //   };

// // //   return (
// // //     <div style={{ padding: "20px" }}>
// // //       <h1>Shopping Cart</h1>

// // //       <h2>Total Cart Items: {totalItems}</h2>

// // //       {products.map(p => (
// // //         <div key={p.id} style={{
// // //           border: "1px solid gray",
// // //           padding: "15px",
// // //           margin: "15px",
// // //           width: "250px"
// // //         }}>
// // //           <h2>{p.name}</h2>

// // //           <p>Price: ₹{p.price}</p>

// // //           <h3>Available Stock: {p.stock - p.quantity}</h3>

// // //           <h3>Quantity: {p.quantity}</h3>

// // //           <button
// // //             onClick={() => removeFromCart(p.id)}
// // //             disabled={p.quantity === 0}
// // //           >
// // //             -
// // //           </button>

// // //           <button
// // //             onClick={() => addToCart(p.id)}
// // //             disabled={p.quantity === p.stock}
// // //             style={{ marginLeft: "10px" }}
// // //           >
// // //             +
// // //           </button>

// // //           <p>
// // //             Subtotal: ₹{p.price * p.quantity}
// // //           </p>

// // //           {p.stock === p.quantity && (
// // //             <p style={{ color: "red" }}>Stock Finished!</p>
// // //           )}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // export default App;


// // // import React, { useState } from "react";

// // // function App() {
// // //   const [username, setUsername] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [isLoggedIn, setIsLoggedIn] = useState(false);

// // //   const handleLogin = (e) => {
// // //     e.preventDefault();

// // //     if (username === "haris" && password === "1234") {
// // //       alert("Login Successfully!");
// // //       setIsLoggedIn(true);
// // //     } else {
// // //       alert("Invalid Username or Password!");
// // //     }
// // //   };

// // //   if (isLoggedIn) {
// // //     return (
// // //       <div style={{ textAlign: "center", marginTop: "100px" }}>
// // //         <h1>Welcome to Home Page!</h1>
// // //         <h2>Login Successfully 🎉</h2>
// // //         <p>Hello, {username}</p>
// // //         <button onClick={() => setIsLoggedIn(false)}>
// // //           Logout
// // //         </button>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div style={{
// // //       textAlign: "center",
// // //       marginTop: "100px"
// // //     }}>
// // //       <h1>Login Page</h1>

// // //       <form onSubmit={handleLogin}>
// // //         <input
// // //           type="text"
// // //           placeholder="Enter Username"
// // //           value={username}
// // //           onChange={(e) => setUsername(e.target.value)}
// // //           required
// // //         />

// // //         <br /><br />

// // //         <input
// // //           type="password"
// // //           placeholder="Enter Password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           required
// // //         />

// // //         <br /><br />

// // //         <button type="submit">
// // //           Login
// // //         </button>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // export default App;

// // import React, { useState } from "react";

// // function App() {
// //   const [name, setName] = useState("");
// //   const [mark, setMark] = useState("");
// //   const [students, setStudents] = useState([]);

// //   const addStudent = () => {
// //     if (name.trim() === "" || mark === "") {
// //       alert("Please enter student name and mark");
// //       return;
// //     }

// //     if (Number(mark) < 0 || Number(mark) > 100) {
// //       alert("Mark must be between 0 and 100");
// //       return;
// //     }

// //     const newStudent = {
// //       id: Date.now(),
// //       name: name,
// //       mark: Number(mark),
// //     };

// //     setStudents([...students, newStudent]);

// //     setName("");
// //     setMark("");
// //   };

// //   // Grade calculation
// //   const getGrade = (mark) => {
// //     if (mark >= 90) return "A Grade";
// //     else if (mark >= 75) return "B Grade";
// //     else if (mark >= 50) return "C Grade";
// //     else return "Fail";
// //   };

// //   // Rank calculation
// //   const sortedStudents = [...students].sort(
// //     (a, b) => b.mark - a.mark
// //   );

// //   return (
// //     <div style={{
// //       textAlign: "center",
// //       padding: "30px",
// //       fontFamily: "Arial"
// //     }}>

// //       <h1>Student Mark List</h1>

// //       <div>
// //         <input
// //           type="text"
// //           placeholder="Enter Student Name"
// //           value={name}
// //           onChange={(e) => setName(e.target.value)}
// //         />

// //         <br /><br />

// //         <input
// //           type="number"
// //           placeholder="Enter Mark"
// //           value={mark}
// //           min="0"
// //           max="100"
// //           onChange={(e) => setMark(e.target.value)}
// //         />

// //         <br /><br />

// //         <button onClick={addStudent}>
// //           Add Student
// //         </button>
// //       </div>

// //       <br />

// //       <table
// //         border="1"
// //         cellPadding="10"
// //         style={{
// //           margin: "auto",
// //           borderCollapse: "collapse",
// //           width: "90%"
// //         }}
// //       >
// //         <thead>
// //           <tr>
// //             <th>Rank</th>
// //             <th>Name</th>
// //             <th>Mark</th>
// //             <th>Grade</th>
// //             <th>Result</th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {sortedStudents.map((student, index) => (
// //             <tr key={student.id}>
// //               <td>{index + 1}</td>
// //               <td>{student.name}</td>
// //               <td>{student.mark}</td>
// //               <td>{getGrade(student.mark)}</td>
// //               <td>
// //                 {student.mark >= 50 ? "Pass" : "Fail"}
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>

// //     </div>
// //   );
// // }

// // export default App;

// import React, { useState } from "react";

// function App() {
//   const [price, setPrice] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [finalPrice, setFinalPrice] = useState(0);

//   const calculateDiscount = () => {
//     let amount = Number(price);
//     let discountPercent = 0;

//     if (amount >= 5000) {
//       discountPercent = 25;
//     } 
//     else if (amount >= 3000) {
//       discountPercent = 10;
//     } 
//     else if (amount >= 1000) {
//       discountPercent = 5;
//     } 
//     else {
//       discountPercent = 0;
//     }

//     let discountAmount = (amount * discountPercent) / 100;
//     let total = amount - discountAmount;

//     setDiscount(discountAmount);
//     setFinalPrice(total);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Shop Discount Calculator</h1>

//       <input
//         type="number"
//         placeholder="Enter Purchase Amount"
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={calculateDiscount}>
//         Calculate Discount
//       </button>

//       <h3>Purchase Amount: ₹{price || 0}</h3>
//       <h3>Discount Amount: ₹{discount}</h3>
//       <h3>Final Price: ₹{finalPrice}</h3>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";

// function App() {
//   const [password, setPassword] = useState("");
//   const [show, setShow] = useState(false);

//   const checks = [
//     password.length >= 8,
//     /[A-Z]/.test(password),
//     /[a-z]/.test(password),
//     /[0-9]/.test(password),
//     /[^A-Za-z0-9]/.test(password),
//   ];

//   const score = checks.filter(Boolean).length;

//   const strength =
//     password.length === 0 ? "" :
//     score <= 2 ? "Weak" :
//     score <= 3 ? "Medium" : "Strong";

//   const colors = {
//     Weak: "red",
//     Medium: "orange",
//     Strong: "green",
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1>Password Checker 🔐</h1>
//         <p>Check how strong your password is</p>

//         <div style={styles.inputBox}>
//           <input
//             type={show ? "text" : "password"}
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={styles.input}
//           />

//           <button onClick={() => setShow(!show)}>
//             {show ? "Hide" : "Show"}
//           </button>
//         </div>

//         {password && (
//           <>
//             <h3 style={{ color: colors[strength] }}>
//               Password Strength: {strength}
//             </h3>

//             <div style={styles.bar}>
//               <div
//                 style={{
//                   width: `${score * 20}%`,
//                   height: "10px",
//                   borderRadius: "10px",
//                   background: colors[strength],
//                   transition: "0.3s",
//                 }}
//               />
//             </div>

//             <h4>Password Requirements:</h4>

//             {[
//               "At least 8 characters",
//               "One uppercase letter (A-Z)",
//               "One lowercase letter (a-z)",
//               "One number (0-9)",
//               "One special character (!@#$)",
//             ].map((item, index) => (
//               <p key={index}>
                // {checks[index] ? "✅" : "❌"} {item}
//               </p>
//             ))}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#111827",
//     fontFamily: "Arial",
//   },
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "15px",
//     width: "350px",
//     maxWidth: "85%",
//     boxShadow: "0 10px 30px #0004",
//   },
//   inputBox: {
//     display: "flex",
//     gap: "8px",
//   },
//   input: {
//     flex: 1,
//     minWidth: 0,
//     padding: "12px",
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//   },
//   bar: {
//     height: "10px",
//     background: "#ddd",
//     borderRadius: "10px",
//     overflow: "hidden",
//   },
// };

// export default App;
 
// import login from"./compoonets/login";
// function app(){
//   return(
//     <browser router>
//       <nav>
//         <link to></link>
//         <link to="/about">about</link>
//         <link to="contact">contact</link>
//         <link to="/login">login</link>
//       </nav>
//       <router>
//         <router path="/"element=(<home/>)/>
//          <router path="/about"element=(<about/>)/>
//           <router path="/contact"element=(<contact/>)/>
//            <router path="/login"element=(login/>)/>
//       </router>
//     </browser>
//   )
// }




// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Home from "./components/Home";
// import About from "./components/About";
// import Contacts from "./components/Contacts";
// import Login from "./components/login";

// function App() 
// {
//   return (
//     <BrowserRouter>
//       <div>
//         <nav>
//           <Link to="/">Home</Link> | 
//           <Link to="/about">About</Link>  |
//           <Link to="/contacts">Contacts</Link> | 
//           <Link to="/login">Login</Link>
//         </nav>

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contacts" element={<Contacts />} />
//           <Route path="/login" element={<Login />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

