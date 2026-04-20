let tasks = [];
let id = 1;

// GET - obtener todas las tareas
const getTasks = (req, res) => {
  const result = tasks.map(addLinks);
  res.status(200).json(result);
};

// POST - crear tarea
const createTask = (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: id++,
    title,
    completed: false
  };

  tasks.push(newTask);

  res.status(201).json(addLinks(newTask));
};

// PUT - actualizar tarea
const updateTask = (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ message: "No encontrado" });
  }

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  res.status(200).json(addLinks(task));
};

// DELETE - eliminar tarea
const deleteTask = (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ message: "No encontrado" });
  }

  tasks.splice(index, 1);

  res.status(204).send();
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};

const addLinks = (task) => {
  return {
    ...task,
    links: [
      { rel: "self", href: `/v1/tasks/${task.id}` },
      { rel: "update", href: `/v1/tasks/${task.id}` },
      { rel: "delete", href: `/v1/tasks/${task.id}` }
    ]
  };
};