const express = require('express');
const router = express.Router();
const columnController = require('../controllers/columnController');
const auth = require('../middleware/auth');

router.post('/', auth, columnController.createColumn);
router.get('/board/:boardId', auth, columnController.getColumnsByBoard);
router.put('/:id', auth, columnController.updateColumn);
router.delete('/:id', auth, columnController.deleteColumn);

module.exports = router;
