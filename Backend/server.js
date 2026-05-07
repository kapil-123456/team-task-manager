const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Temporary database
let users = [];
let projects = [];
let tasks = [];

// Home route
app.get('/', (req, res) => {
  res.send('Server chal raha hai 🚀');
});

// Signup
app.post('/signup', (req, res) => {
  const { username, password } = req.body;

  const user = {
    username: username,
    password: password
  };

  users.push(user);

  res.send("User signup successful ✅");
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.send("Login successful ✅");
  } else {
    res.send("Invalid credentials ❌");
  }
});

// Get users
app.get('/users', (req, res) => {
  res.json(users);
});

// Create project
app.post('/projects', (req, res) => {
  const { projectName } = req.body;

  const project = {
    projectName: projectName
  };

  projects.push(project);

  res.send("Project created successfully ✅");
});

// Get projects
app.get('/projects', (req, res) => {
  res.json(projects);
});

// Create task
app.post('/tasks', (req, res) => {
  const { taskName, status } = req.body;

  const task = {
    taskName: taskName,
    status: status
  };

  tasks.push(task);

  res.send("Task created successfully ✅");
});

// Get tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});