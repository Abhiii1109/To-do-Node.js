const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// To-Do List data
let todos = [
  { id: 1, task: "Complete project documentation", completed: false },
  { id: 2, task: "Review pull requests", completed: true }
];

// Home Route - Display all todos
app.get('/', (req, res) => {
  res.render('index', { todos });
});

// Create Form
app.get('/create', (req, res) => {
  res.render('create');
});

// Create Todo
app.post('/create', (req, res) => {
  const { task } = req.body;
  const id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  todos.push({ id, task, completed: false });
  res.redirect('/');
});

// Edit Form
app.get('/edit/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  res.render('edit', { todo });
});

// Update Todo
app.post('/edit/:id', (req, res) => {
  const { task } = req.body;
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (todo) {
    todo.task = task;
  }
  res.redirect('/');
});

// Toggle Complete Status
app.post('/toggle/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (todo) {
    todo.completed = !todo.completed;
  }
  res.redirect('/');
});

// Delete Todo
app.post('/delete/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.redirect('/');
});

// Server
app.listen(port, () => {
  console.log(`Server is Running on ${port}`);
});
