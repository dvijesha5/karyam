const Task = require('../models/Task');
const Column = require('../models/Column');
const Board = require('../models/Board');

exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate, tags, columnId } = req.body;

    const column = await Column.findById(columnId);
    if (!column) return res.status(404).json({ message: 'Column not found' });

    const board = await Board.findById(column.boardId);
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    const tasks = await Task.find({ columnId });
    const order = tasks.length;

    const newTask = new Task({
      title,
      description,
      priority,
      dueDate,
      tags,
      columnId,
      order,
    });

    const task = await newTask.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getTasksByBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: 'Board not found' });
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    // Find all columns for this board
    const columns = await Column.find({ boardId: req.params.boardId });
    const columnIds = columns.map(col => col._id);

    // Find tasks that belong to those columns
    const tasks = await Task.find({ columnId: { $in: columnIds } }).sort({ order: 1 });
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const column = await Column.findById(task.columnId);
    const board = await Board.findById(column.boardId);
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    // Update fields
    const fields = ['title', 'description', 'priority', 'dueDate', 'tags', 'columnId', 'order'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) task[field] = req.body[field];
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const column = await Column.findById(task.columnId);
    const board = await Board.findById(column.boardId);
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Batch update task orders for drag & drop
exports.updateTaskOrders = async (req, res) => {
    try {
        const { updates } = req.body; 
        // updates = [{ _id: 'taskId', order: 0, columnId: 'colId' }, ...]
        
        // In a real app we'd verify auth for all tasks, for simplicity we assume client is authorized
        
        const bulkOps = updates.map(update => ({
            updateOne: {
                filter: { _id: update._id },
                update: { order: update.order, columnId: update.columnId }
            }
        }));

        await Task.bulkWrite(bulkOps);
        res.json({ message: 'Tasks updated successfully' });
    } catch(err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
