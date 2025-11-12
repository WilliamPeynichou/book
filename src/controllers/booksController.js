const db = require('../models');
const Books = require('../models/Books');
const books = db.Books;
const booksId = Books.id;

exports.listBooks = async (req, res) => {
    try {
        await db.sequelize.authenticate();
        const books = await books.findAll();
        res.status(200).json({
            success: true,
            message: 'Books fetched successfully',
            data: books
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: error.message,
            data: null
        });
    }
}

exports.createBook = async (req, res) => {
    try {
        const { title, author, description, price } = req.body;
        const book = await books.create({ title, author, description, price });
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: error.message,
            data: null
        });
    }
}

exports.getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await books.findByPk(id);
        res.status(200).json({
            success: true,
            message: 'Book fetched successfully',
            data: book
        });
    }
}

exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, description, price } = req.body;
        const book = await books.update({ title, author, description, price }, { where: { id } });
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: error.message,
            data: null
        });
    }
}

exports.deleteBook = async (req, res) => {  
    try {
        const { id } = req.params;
        const book = await books.destroy({ where: { id } });
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: book
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: error.message,
            data: null
        });
    }
};
