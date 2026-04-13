const Board = require('../models/Board');

exports.createBoard = async (req, res) => {
  try {
    const { title } = req.body;

    const newBoard = new Board({
      title,
      userId: req.user.id,
    });

    const board = await newBoard.save();
    res.status(201).json(board);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(boards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getBoardDetail = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }
    
    // Check ownership
    if (board.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(board);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Board not found' });
    }
    res.status(500).send('Server Error');
  }
};

exports.deleteBoard = async (req, res) => {
    try {
      const board = await Board.findById(req.params.id);
      if (!board) {
        return res.status(404).json({ message: 'Board not found' });
      }
      
      // Check ownership
      if (board.userId.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      await board.deleteOne();
      res.json({ message: 'Board removed' });
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Board not found' });
      }
      res.status(500).send('Server Error');
    }
};

exports.renameBoard = async (req, res) => {
    try {
      const board = await Board.findById(req.params.id);
      if (!board) {
        return res.status(404).json({ message: 'Board not found' });
      }
      
      // Check ownership
      if (board.userId.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      board.title = req.body.title || board.title;
      await board.save();

      res.json(board);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
};
