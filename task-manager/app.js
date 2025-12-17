const path = require("path");
const { addTask, listTasks } = require("./taskManager");
const { saveTasks, loadTasks } = require("./fileHandler");

const filePath = path.join(__dirname, "tasks.json");

let tasks = loadTasks(filePath);

addTask(tasks, "Finish LaunchCode homework");
addTask(tasks, "Drink water");

listTasks(tasks);

saveTasks(filePath, tasks);
