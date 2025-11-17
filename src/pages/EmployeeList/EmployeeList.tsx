// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { Employee } from "../../hooks/useEmployees";
// // // import styles from "./EmployeeList.module.css";

// // // const EmployeeList: React.FC = () => {
// // //   const [employees, setEmployees] = useState<Employee[]>([]);

// // //   useEffect(() => {
// // //     axios
// // //       .get("http://localhost:5000/api/employees")
// // //       .then((response) => setEmployees(response.data))
// // //       .catch((error) => console.error("Error fetching employees:", error));
// // //   }, []);

// // //   return (
// // //     <div className={styles.container}>
// // //       <h2 className={styles.title}>Employee Details</h2>

// // //       <div className={styles.tableWrapper}>
// // //         <table className={styles.table}>
// // //           <thead>
// // //             <tr>
// // //               <th>ID</th>
// // //               <th>Name</th>
// // //               <th>Email</th>
// // //               <th>Designation ID</th>
// // //               <th>Phone</th>
// // //             </tr>
// // //           </thead>

// // //           <tbody>
// // //             {employees.map((emp) => (
// // //               <tr key={emp.id}>
// // //                 <td>{emp.id}</td>
// // //                 <td>{emp.name}</td>
// // //                 <td>{emp.email}</td>
// // //                 <td>{emp.designation_id}</td>
// // //                 <td>{emp.phone}</td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default EmployeeList;


// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { Employee } from "../../hooks/useEmployees";
// // import "./EmployeeList.css"; 

// // const EmployeeList: React.FC = () => {
// //   const [employees, setEmployees] = useState<Employee[]>([]);

// //   useEffect(() => {
// //     axios
// //       .get("http://localhost:5000/api/employees")
// //       .then((response) => setEmployees(response.data))
// //       .catch((error) => console.error("Error fetching employees:", error));
// //   }, []);

// //   return (
// //     <div className="container">
// //       <h2 className="title">Employee Details</h2>

// //       <div className="tableWrapper">
// //         <table className="table">
// //           <thead>
// //             <tr>
// //               <th>ID</th>
// //               <th>Name</th>
// //               <th>Email</th>
// //               <th>Designation ID</th>
// //               <th>Phone</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {employees.map((emp) => (
// //               <tr key={emp.id}>
// //                 <td>{emp.id}</td>
// //                 <td>{emp.name}</td>
// //                 <td>{emp.email}</td>
// //                 <td>{emp.designation_id}</td>
// //                 <td>{emp.phone}</td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default EmployeeList;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Employee } from "../../hooks/useEmployees";

// const EmployeeList: React.FC = () => {
//   const [employees, setEmployees] = useState<Employee[]>([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/employees")
//       .then((response) => setEmployees(response.data))
//       .catch((error) => console.error("Error fetching employees:", error));
//   }, []);

//   return (
//     <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded-xl shadow-lg">
//       <h2 className="text-3xl font-bold text-centre text-gray-800 mb-6">
//         Employee Details
//       </h2>

//       <div className="overflow-x-auto">
//         <table className="min-w-full border-collapse text-left text-gray-700">
//           <thead className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
//             <tr>
//               <th className="px-4 py-2 border">ID</th>
//               <th className="px-4 py-2 border">Name</th>
//               <th className="px-4 py-2 border">Email</th>
//               <th className="px-4 py-2 border">Designation ID</th>
//               <th className="px-4 py-2 border">Phone</th>
//             </tr>
//           </thead>

//           <tbody>
//             {employees.map((emp) => (
//               <tr
//                 key={emp.id}
//                 className="even:bg-gray-50 hover:bg-blue-50 transition-colors duration-200 ease-in-out"
//               >
//                 <td className="px-4 py-2 border">{emp.id}</td>
//                 <td className="px-4 py-2 border">{emp.name}</td>
//                 <td className="px-4 py-2 border">{emp.email}</td>
//                 <td className="px-4 py-2 border">{emp.designation_id}</td>
//                 <td className="px-4 py-2 border">{emp.phone}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default EmployeeList;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Employee } from "../../hooks/useEmployees";

const EmployeeList: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    axios
      .get("/api/employees") // use relative URL with proxy
      .then((response) => setEmployees(response.data))
      .catch((error) => console.error("Error fetching employees:", error));
  }, []);

  return (
    <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Employee Details
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-gray-700">
          <thead className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
            <tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Designation ID</th>
              <th className="px-4 py-2 border">Phone</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr
                key={emp.id}
                className="even:bg-gray-50 hover:bg-blue-50 transition-colors duration-200 ease-in-out"
              >
                <td className="px-4 py-2 border">{emp.id}</td>
                <td className="px-4 py-2 border">{emp.name}</td>
                <td className="px-4 py-2 border">{emp.email}</td>
                <td className="px-4 py-2 border">{emp.designation_id}</td>
                <td className="px-4 py-2 border">{emp.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
