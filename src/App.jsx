import {useState} from "react";
function App() {
  const [showStudents, setShowStudents] = useState(true);
  const students = [
    {
      id: 1,
      name: "Tushar",
      age: 21,
      ispresent: true,
    },
    {
      id: 2,
      name: "Rahul",
      age: 22,
      ispresent: false,
    },
    {
      id: 3,
      name: "Sneha",
      age: 20,
      ispresent: true,
    },
  ];

  return (
    <>
      <h1>Student Directory</h1>
      <div>
        {isloggedin && <p>Welcome {isloggedin }</p>}
        {isloggedin ? (
          <p>Welcome {isloggedin }</p>
        ) : null}

        {students.map((student) => (
          <div key={student.id} className="student-card">
            <h2>{student.name}</h2>
            <p>Age: {student.age}</p>
            <p>Present: {student.ispresent ? "Yes" : "No"}</p>
          </div>
        ))}
        <button onClick={() => setShowStudents(!showStudents)}>
          {showStudents ? "Hide Students" : "Show Students"}
        </button>
      </div>
    </>
  );
}

export default App;