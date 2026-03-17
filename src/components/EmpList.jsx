import { useEffect, useState } from "react";
import { getEmps, deleteEmp, updateEmp } from "../services/EmpService";

function EmpList() {

    const [emps, setEmps] = useState([]);
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [desg, setDesg] = useState("");
    const [salary, setSalary] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    const loadEmps = () => {
        getEmps()
            .then(res => setEmps(res.data))
            .catch(error => console.error(error));
    };

    useEffect(() => {
        loadEmps();
    }, []);

    //  Load employee data into form
    const editEmp = (emp) => {
        setId(emp.id);
        setName(emp.name);
        setDesg(emp.desg);
        setSalary(emp.salary);
        setIsEditing(true);   // 🔥 IMPORTANT FIX
    };

    //  Update employee
    const updateEmployee = (e) => {
        e.preventDefault();

        const updatedEmp = { name, desg, salary };

        updateEmp(id, updatedEmp)
            .then(() => {
                alert("Employee updated successfully!");
                setIsEditing(false);
                setId("");
                setName("");
                setDesg("");
                setSalary("");
                loadEmps();
            })
            .catch(error => console.error(error));
    };

    //  Delete employee
    const handleDelete = (empId) => {
        deleteEmp(empId)
            .then(() => {
                alert("Employee deleted successfully!");
                loadEmps();   // 🔥 Refresh table
            })
            .catch(error => console.error(error));
    };

    return (
        <div>
            <h2>Employee List</h2>

            {isEditing && (
                <form onSubmit={updateEmployee}>
                    <h3>Update Employee Details</h3>

                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <br /><br />

                    <input
                        type="text"
                        placeholder="Designation"
                        value={desg}
                        onChange={(e) => setDesg(e.target.value)}
                        required
                    />
                    <br /><br />

                    <input
                        type="number"
                        placeholder="Salary"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        required
                    />
                    <br /><br />

                    <button type="submit">Update</button>
                </form>
            )}

            <table
                border="1"
                cellPadding="5"
                style={{ margin: "20px auto", width: "80%", textAlign: "center" }}
            >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {emps.map(e => (
                        <tr key={e.id}>
                            <td>{e.id}</td>
                            <td>{e.name}</td>
                            <td>{e.desg}</td>
                            <td>{e.salary}</td>
                            <td>
                                <button onClick={() => editEmp(e)}>Update</button>
                                <button onClick={() => handleDelete(e.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmpList;