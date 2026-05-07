import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [projectName, setProjectName] = useState("");
  const [taskName, setTaskName] = useState("");

  const signupUser = async () => {
    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await res.text();
    alert(data);
  };

  const createProject = async () => {
    const res = await fetch("http://localhost:5000/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectName,
      }),
    });

    const data = await res.text();
    alert(data);
  };

  const createTask = async () => {
    const res = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        taskName,
        status: "Pending",
      }),
    });

    const data = await res.text();
    alert(data);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Team Task Manager 🚀</h1>

      <h2>Signup</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={signupUser}>Signup</button>

      <hr />

      <h2>Create Project</h2>

      <input
        placeholder="Project Name"
        onChange={(e) => setProjectName(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createProject}>Create Project</button>

      <hr />

      <h2>Create Task</h2>

      <input
        placeholder="Task Name"
        onChange={(e) => setTaskName(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createTask}>Create Task</button>
    </div>
  );
}

export default App;