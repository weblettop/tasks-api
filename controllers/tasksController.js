const { v4: uuidv4 } = require("uuid");

const tasks = [
  {
    id: uuidv4(),
    body: "Learn Node.js",
    deadline: "2026-04-10",
    isDone: false,
  },
  {
    id: uuidv4(),
    body: "Learn Node.js",
    deadline: "2026-04-10",
    isDone: false,
  },
];
module.exports.createTask = (req, res) => {
  const { body } = req;

  const newTask = {
    id: uuidv4(),
    ...body,
    isDone: false,
  };

  tasks.push(newTask);
  res.status(201).send(newTask);
};

module.exports.getTasks = (req, res) => {
  res.status(200).send(tasks);
};

module.exports.getTaskById = (req, res) => {
  const { id } = req.params;
  const foundTask = tasks.find((t) => t.id === id);
  if (!foundTask) {
    return res.status(404).send("Task Not Found");
  }

  res.status(200).send(foundTask);
};

module.exports.updateTaskById = (req, res) => {
  const {
    body,
    params: { id },
  } = req;
  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return res.status(404).send("Task Not Found");
  }
  tasks[foundTaskIndex] = {
    ...tasks[foundTaskIndex],
    ...body,
  };

  res.status(200).send(tasks[foundTaskIndex]);
};

module.exports.deleteTaskById = (req, res) => {
  const { id } = req.params;
  const foundTaskIndex = tasks.findIndex((t) => t.id === id);
  if (foundTaskIndex === -1) {
    return res.status(404).send("Task Not Found");
  }
  tasks.splice(foundTaskIndex, 1);

  res.status(204).send();
};
