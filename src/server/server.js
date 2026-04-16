

const express = require('express')
const mongoose = require('mongoose')

require('dotenv').config();

const app = express();

//Routes

const taskRoutes = require('../routes/taskRoutes')
app.use('/tasks', taskRoutes);

//Global error Handler
app.use((err, req, res, next)=>{
    console.log('Error', err.stack);
    res.status(500).json({error: 'Something went wrong'})
});

const PORT = 3001;

mongoose.connect(process.env.MONGO_URI)
.then(()=> app.listen(PORT,()=> console.log(`Server is running on ${PORT}`)))
    .catch(err=>console.error('DB connection Error: ', err));

