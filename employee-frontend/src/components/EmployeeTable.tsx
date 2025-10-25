import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/table.css";
interface Employee {
  _id: string;
  name: string;
  position: string;
  department: string;
  salary: number;
}

const EmployeeTable: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 5;
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/employees?page=${page}&limit=${limit}`)
      .then((response) => {
        console.log(response.data);
        setEmployees(response.data.employee);
        setTotal(response.data.total);
      })
      .catch((error) => {
        console.error("There was an error fetching the employees!", error);
      });
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="table-container">
      <h2>Employee dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee._id}>
                <td>{employee.name}</td>
                <td>{employee.position}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>No employees found</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};
export default EmployeeTable;
