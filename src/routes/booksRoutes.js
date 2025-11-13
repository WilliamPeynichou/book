const { Router } = require('express');
const router = Router();
const booksController = require('../controllers/booksController');


//ptites routes tranquille pour mes livres
router.get('/', booksController.listBooks);
router.post('/', booksController.createBook);
router.get('/:id', booksController.getBookById);
router.put('/:id', booksController.updateBook);
router.delete('/:id', booksController.deleteBook);

module.exports = router;