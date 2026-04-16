const Task = require('../model/task');

//Creating a Task
exports.createTask = async (req, res)=>{
    const task = await Task.create(req.body);
    res.status(201).json(task)
}

//Get All Tasks with Filters
exports.getTasks = async (req, res)=>{
    const{status, priority}=req.query;
    const filter ={};
    if (status) filter.status= status;
    if (priority) filter.priority=priority;

    const tasks = await Task.find(filter).sort({createdAt:-1});
    res.status(200).json(tasks);

};

//Update Task Status
exports.UpdateTasks = async(req, res)=>{
    const task = await Task.findByIdandUpdate(
        req.params.id, {status: req.body.status},
       
    );
     if(!task)return;
     res.status(404).json({
        message : "Task not found"
     });
     res.status(200).json(task);
};

//Delete Task
exports.deleteTask = asyns((req,res)=>{
    Task.findByIdAndDelet(req.params.id);

res.status(204).json(task)
})

//Analytcs