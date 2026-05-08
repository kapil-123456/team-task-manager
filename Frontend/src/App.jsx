import { useState } from "react";

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [projectName, setProjectName] = useState("");
    const [taskName, setTaskName] = useState("");

    const signupUser = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.text();
            alert(data);
        } catch (err) {
            console.error(err);
            alert("Signup failed!");
        }
    };

    const createProject = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: projectName }),
            });
            const data = await res.text();
            alert(data);
        } catch (err) {
            console.error(err);
            alert("Project creation failed!");
        }
    };

    // ... (Baki ka UI code niche hai)
    return (
        <div style={{ padding: "20px" }}>
            <h2>Signup</h2>
            <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={signupUser}>Sign Up</button>

            <hr />
            <h2>Create Project</h2>
            <input placeholder="Project Name" onChange={(e) => setProjectName(e.target.value)} />
            <button onClick={createProject}>Create Project</button>
        </div>
    );
}

export default App;