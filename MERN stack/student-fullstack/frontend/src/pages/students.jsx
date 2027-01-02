import { useState } from "react";
import apiRequest from "../services/api";


//ADD student Function
function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "raja", age: 22 },
    { id: 2, name: "kumar", age: 20 },
    { id: 3, name: "ahamed", age: 19 },
    { id: 4, name: "suresh", age: 21 },
    { id: 5, name: "Raslan", age: 23 }
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");        


  async function getStudents(){
    try{
      const data = await apiRequest("/students");
      console.log(data);
    }
    catch(error){
      console.log(error.message);
    }
    
  }


  function addStudent(event) {
    event.preventDefault();

    const parseAge = Number(age);

    if (
      !name.trim() ||
      !Number.isInteger(parseAge) ||
      parseAge < 16 ||
      parseAge > 30
    ) {
      return;
    }

    const newstudent = {
      id: crypto.randomUUID(),
      name: name.trim(),
      age: parseAge
    };

    setStudents(previousStudents => [
      ...previousStudents,
      newstudent
    ]);

    setName("");
    setAge("");
  }


  //Delete  student function
  function deleteStudent(id) {
    setStudents(previousStudents =>
      previousStudents.filter(student => student.id !== id)
    );
  }

  return (
    <div>
      <h1>Student Management System</h1>
      <button onClick={getStudents}>Get Students</button>

      <form onSubmit={addStudent}>
        <input
          placeholder="Student name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={e => setAge(e.target.value)}
          min="16"
          max="30"
          required
        />

        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>
                <button
                  type="button"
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

export default Students;