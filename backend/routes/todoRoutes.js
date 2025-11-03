const express = require('express');
const router = express.Router();
const Todo = require('../models/model');

//create the tasks
router.post('/', async (req, res) => {
    try {
        const newTodo = new Todo(req.body);
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo.toObject({ versionKey: false }));
    }catch (err) {
        res.status(500).json({error: err.message});
    }
});

// reading the todo list
router.get('/', async (req, res) => {
    try {
        const todos = await Todo.find().lean();;
        res.json(todos);
    }catch (err) {
        res.status(500).json({error: err.message});
    }   
});

//updating the todo tasks
router.put('/:id/edit', async (req, res) => {
    try {
        const { title } = req.body;
        if (!title?.trim()) {
            return res.status(400).json({ error: 'Title is required' });
        }
        const updatedTodo = await Todo.findByIdAndUpdate( req.params.id, { title }, {new: true, runValidators: true, lean: true} );
        if (!updatedTodo) return res.status(404).json({ error: 'Todo not found' });
        if (!updatedTodo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

// UPDATE - toggle completed status
router.put('/:id/toggle', async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ error: 'Todo not found' });

        todo.completed = !todo.completed;
        await todo.save();
        res.json(todo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//deleting the todo tasks
router.delete('/:id', async (req, res) => {
    try {   
        await Todo.findByIdAndDelete(req.params.id);
        res.json({message: 'Todo deleted successfully'});
    } catch (err) {
        res.status(500).json({error: err.message});
    }   
});

module.exports = router;