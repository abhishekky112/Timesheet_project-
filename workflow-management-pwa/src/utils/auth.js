import api from "../data/api";

// Your decode logic
// export const decodeEmployeeCode = (encryptedValue) => {
//   try {
//     // Replace with your actual decrypt logic
//     return atob(encryptedValue);
//   } catch (e) {
//     return null;
//   }
// };

// export const loadEmployeeDetails = async (encryptedCode) => {
// //   const employeeCd = decodeEmployeeCode(encryptedCode);
//   const employeeCd = "2555";

//   if (!employeeCd) return null;

//   const { data } = await api.post("/get-employee-details", {
//     executive_cd: employeeCd,
//   });

//   if (!data.error && data.data) {
//     const employee = data.data;

//     localStorage.setItem("employee_cd", employee.Employee_Cd);
//     localStorage.setItem("employeeData", JSON.stringify(employee));
//     localStorage.setItem("userInfo", JSON.stringify(employee));

//     return employee;
//   }

//   return null;
// };


export const loadEmployeeDetails = async (encryptedCode) => {
  // const employeeCd = decodeEmployeeCode(encryptedCode);
  const employeeCd = "2555";

  try {
    console.log("Calling get-employee-details...");

    const response = await api.post("get-employee-details", {
      executive_cd: employeeCd,
    });

    console.log("Response:", response.data);

    if (!response.data.error && response.data.data) {
      const employee = response.data.data;

      localStorage.setItem("employee_cd", employee.Employee_Cd);
      localStorage.setItem("employeeData", JSON.stringify(employee));
      localStorage.setItem("userInfo", JSON.stringify(employee));

      return employee;
    }

    return null;
  } catch (err) {
    console.error("Employee API Error:", err);
    return null;
  }
};





// import api from "../data/api";

// export const loadEmployeeDetails = async (encryptedCode) => {
//   try {
//     console.log("Encrypted employee code:", encryptedCode);

//     const response = await api.post("check-user-details", {
//       employee_cd: encryptedCode,
//     });

//     console.log("check-user-details HTTP status:", response.status);
//     console.log("check-user-details response:", response.data);

//     const body = response.data;

//     // HTTP status MUST be 200
//     if (response.status === 200 && body?.data) {
//       const employee = body.data;

//       localStorage.setItem(
//         "employee_cd",
//         employee.employee_cd || encryptedCode
//       );

//       localStorage.setItem(
//         "employeeData",
//         JSON.stringify(employee)
//       );

//       localStorage.setItem(
//         "userInfo",
//         JSON.stringify(employee)
//       );

//       return {
//         success: true,
//         employee,
//         message: body?.message || "Employee verified successfully.",
//       };
//     }

//     return {
//       success: false,
//       employee: null,
//       message:
//         body?.message ||
//         body?.error ||
//         "Employee verification failed.",
//     };
//   } catch (error) {
//     console.error("check-user-details error:", error);

//     return {
//       success: false,
//       employee: null,
//       message:
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         "Unable to verify employee details.",
//     };
//   }
// };