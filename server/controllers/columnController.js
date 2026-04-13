const Column = require('../models/Column');
const Board = require('../models/Board');

exports.createColumn = async (req, res) => {
  try {
    const { title, boardId } = req.body;

    const board = await Board.findById(boardId);
    if (!board) return res.status(404).json({ message: 'Board not found' });
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    // Get highest order
    const columns = await Column.find({ boardId });
    const order = columns.length;

    const newColumn = new Column({
      title,
      boardId,
      order,
    });

    const column = await newColumn.save();
    res.status(201).json(column);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getColumnsByBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: 'Board not found' });
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    const columns = await Column.find({ boardId: req.params.boardId }).sort({ order: 1 });
    res.json(columns);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateColumn = async (req, res) => {
  try {
    let column = await Column.findById(req.params.id);
    if (!column) return res.status(404).json({ message: 'Column not found' });

    const board = await Board.findById(column.boardId);
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    column.title = req.body.title !== undefined ? req.body.title : column.title;
    if (req.body.order !== undefined) column.order = req.body.order;

    await column.save();
    res.json(column);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deleteColumn = async (req, res) => {
  try {
    const column = await Column.findById(req.params.id);
    if (!column) return res.status(404).json({ message: 'Column not found' });

    const board = await Board.findById(column.boardId);
    if (board.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await column.deleteOne();
    // In a real scenario we might also want to delete tasks associated with this column
    res.json({ message: 'Column removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
