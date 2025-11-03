const express = require('express');
const router = express.Router();
const Todo = require('./models/model');

const cors = require('cors');  //after npm install cors
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

//Setup middleware
app.use(express.json());
app.use(cors()); 

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

app.get('/', (req, res) => {
    res.send('Todo API is running. Welcome to express server!');
});

const todoroutes = require('./routes/todoRoutes');

app.use('/api/todos', todoroutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
