import { addEmp } from "../services/EmpService";
import { useState } from "react";

function AddEmp() {
    const [name, setName] = useState("");
    const [desg, setDesg] = useState("");
    const [salary, setSalary] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const emp={name, desg, salary};

        addEmp(emp)
        .then(() => {
            alert("Employee added successfully!");
            setName("");
            setDesg("");
            setSalary("");
        })
        .catch(error => console.error(error));
    };
    return (
        <div>
            <h2>Add Employee</h2>
            <form action="" onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)} />
                <br /><br />

                <input type="text"
                placeholder="Designation"
                value={desg}
                onChange={(e) => setDesg(e.target.value)} />
                <br /><br />

                <input type="number"
                placeholder="Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)} />
                <br /><br />

                <button type="submit">Add Employee</button>
            </form>
        </div>
    )
}

export default AddEmp;
