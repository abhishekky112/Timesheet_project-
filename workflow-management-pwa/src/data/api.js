import axios from "axios";

export default axios.create({
  baseURL: "https://ornetadmin.com/workflow-management-apis/api/",
  headers: {
    "Content-Type": "application/json",
  },
});