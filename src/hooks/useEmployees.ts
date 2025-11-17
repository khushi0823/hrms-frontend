// import { useEffect, useState } from "react";
// import { getAllEmployees } from "../services/employeeService";

//  export interface Employee {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   designation_id: number;
// }

// export const useEmployees = () => {
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const data = await getAllEmployees();
//         setEmployees(data);
//       } catch (err) {
//         console.error("Failed to fetch employees", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEmployees();
//   }, []);

//   return { employees, loading };
// };


// import { useEffect, useState } from "react";
// import { getAllEmployees } from "../services/employeeService";

// export interface Employee {
//   id: string;          // UUID from backend
//   name: string;
//   email: string;
//   phone: string;
//   designation_id: number;
//   username: string;    // add username field
// }

// export const useEmployees = () => {
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const data = await getAllEmployees();
//         setEmployees(data);
//       } catch (err: any) {
//         console.error("Failed to fetch employees", err);
//         setError("Failed to fetch employees");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEmployees();
//   }, []);

//   return { employees, loading, error };
// };



import { useState, useEffect } from "react";
import { getAllEmployees } from "../services/employeeService";

// Employee interface
export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  designation_id: number;
}

// export const useEmployees = () => {
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null); // New error state

//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const data = await getAllEmployees(); // Fetch employees from backend
//         setEmployees(data);
//       } catch (err) {
//         console.error("Failed to fetch employees", err);
//         setError("Failed to fetch employees"); // Set error message
//       } finally {
//         setLoading(false); // Stop loading in both success and failure
//       }
//     };

//     fetchEmployees();
//   }, []);

//   return { employees, loading, error }; // Return error as well
// };
