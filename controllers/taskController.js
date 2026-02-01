const Task = require("../models/task");

exports.getHome = (req, res) => {
  Task.fetchAll((tasks) => {
    res.render("index", {
      pageTitle: "Task Manager",
      cssFile: "index"
    });
  });
};

exports.getTask = (req, res)=>{
  Task.fetchAll((tasks)=>{
    res.render("task",{
      pageTitle:"Tasks",
      cssFile: "task",
      tasks: tasks
    });
  });
}

exports.postAddTask = (req, res) => {
  const task = new Task(req.body.title);
  task.save();
  res.redirect("/task");
};
