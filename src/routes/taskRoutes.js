const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController'); // Path to your controller

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.put('/:id', taskController.UpdateTasks);
router.delete('/:id', taskController.deleteTask);

module.exports = router;