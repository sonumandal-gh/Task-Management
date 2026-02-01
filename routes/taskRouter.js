const express = require('express');
const taskRouter = express.Router();

const taskController = require('../controllers/taskController');

taskRouter.get('/', taskController.getHome);
taskRouter.get('/task',taskController.getTask);
taskRouter.post('/task',taskController.postAddTask);

module.exports = taskRouter;