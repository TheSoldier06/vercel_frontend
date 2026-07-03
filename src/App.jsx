import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const API = "http://localhost:3000/students";

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    age: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getStudents();
  }, []);

  const getStudents = async () => {
    try {
      const res = await axios.get(API);
      setStudents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const createStudent = async () => {
    try {
      await axios.post(API, formData);

      alert("Student Added");

      setFormData({
        id: "",
        name: "",
        email: "",
        age: ""
      });

      getStudents();

    } catch (error) {
      console.log(error);
    }
  };

  const updateStudent = async () => {

    try {

      await axios.put(`${API}/${editId}`, formData);

      alert("Student Updated");

      setEditId(null);

      setFormData({
        id: "",
        name: "",
        email: "",
        age: ""
      });

      getStudents();

    } catch (error) {
      console.log(error);
    }

  };

  const deleteStudent = async (id) => {

    try {

      await axios.delete(`${API}/${id}`);

      alert("Deleted Successfully");

      getStudents();

    } catch (error) {
      console.log(error);
    }

  };

  const editStudent = (student) => {

    setEditId(student._id);

    setFormData({
      id: student.id ?? "",
      name: student.name ?? "",
      email: student.email ?? "",
      age: student.age ?? ""
    });

  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Student Management System</h1>

      <input
        type="number"
        name="id"
        placeholder="Student ID"
        value={formData.id}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
      />

      <br /><br />

      {
        editId
          ? <button onClick={updateStudent}>Update Student</button>
          : <button onClick={createStudent}>Add Student</button>
      }

      <hr />

      <table border="1" cellPadding="10">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>Age</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            students.map((student) => (

              <tr key={student._id}>

                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.email}</td>

                <td>{student.age}</td>

                <td>

                  <button onClick={() => editStudent(student)}>
                    Edit
                  </button>

                  <button
                    style={{ marginLeft: "10px" }}
                    onClick={() => deleteStudent(student._id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>
  );

}

export default App;