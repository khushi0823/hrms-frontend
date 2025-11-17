// import axios from "axios";

// const API_URL = "http://localhost:5000/api/employees"; 

// export const getAllEmployees = async () => {
//   const response = await axios.get(API_URL);
//   return response.data;
// };


// employeeService.ts
// import axios from "axios";
// import { Employee } from "../hooks/useEmployees";

// export const getAllEmployees = async (): Promise<Employee[]> => {
//   const response = await axios.get<Employee[]>("http://localhost:5000/employees");
//   return response.data;
// };
import axios from "axios";

const API_URL = "/api/employees"; // relative path works with proxy

export const getAllEmployees = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching employees:", error);
    throw error;
  }
};
