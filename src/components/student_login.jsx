
import axios from "axios";
import { useEffect, useState } from "react";

function Student() {
  const [studentid, setId] = useState("");
  const [studentname, setName] = useState("");
  const [studentaddress, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [students, setUsers] = useState([]);
  useEffect(() => {
    loadStudents();
  }, []);

  // Load all students
  const loadStudents = async () => {
    try {
      const result = await axios.get("http://localhost:8081/api/student/getAll");
      setUsers(result.data);
    } catch (err) {
      console.error("Error loading students:", err);
    }
  };

  // Save new student
  const save = async (event) => {
    event.preventDefault();
    try {
      await axios.post("http://localhost:8081/api/student/save", {
        studentname,
        studentaddress,
        mobile,
      });
      alert("Student Registered Successfully");
      clearForm();
      loadStudents();
    } catch (err) {
      alert("Student Registration Failed");
      console.error(err);
    }
  };

  // Update student
  const update = async (event) => {
    event.preventDefault();
    if (!studentid) {
      alert("Please select a student to update!");
      return;
    }
    try {
      await axios.put(`http://localhost:8081/api/student/edit/${studentid}`, {
        studentname,
        studentaddress,
        mobile,
      });
      alert("Student Updated Successfully");
      clearForm();
      loadStudents();
    } catch (err) {
      alert("Update failed: " + err.message);
      console.error(err);
    }
  };

  // Edit button click
  const editStudent = (student) => {
    setId(student.id); // important!
    setName(student.studentname);
    setAddress(student.studentaddress);
    setMobile(student.mobile);
  };

  // Delete student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`http://localhost:8081/api/student/delete/${id}`);
      alert("Student Deleted Successfully");
      loadStudents();
    } catch (err) {
      alert("Delete Failed: " + err.message);
      console.error(err);
    }
  };

  const clearForm = () => {
    setId("");
    setName("");
    setAddress("");
    setMobile("");
  };

  return (
    <div>
      <h1>Student Details</h1>
      <div className="container mt-4">
        <form>
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              className="form-control"
              value={studentname}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Student Address</label>
            <input
              type="text"
              className="form-control"
              value={studentaddress}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Mobile</label>
            <input
              type="text"
              className="form-control"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <div className="mt-3">
            <button className="btn btn-primary mr-2" onClick={save}>
              Register
            </button>
            <button className="btn btn-warning" onClick={update}>
              Update
            </button>
          </div>
        </form>
      </div>

      <br />

      <table className="table table-dark" align="center">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Student Address</th>
            <th>Student Mobile</th>
            <th>Option</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.studentname}</td>
              <td>{student.studentaddress}</td>
              <td>{student.mobile}</td>
              <td>
                <button
                  className="btn btn-warning mr-2"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Student;
