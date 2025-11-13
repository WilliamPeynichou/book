const db = require('../models');
const Books = require('../models/Books');
const books = db.Books;
const booksId = Books.id;

//ici je cree ma fonction pour lister mes livres dans le but de la retourner dans ma reponse json et en faire une route
exports.listBooks = async (req, res) => {
    //verification des informations envoyées par le client@
    if (!req.body.title || !req.body.author || !req.body.disponibility) {
        try {
            await db.sequelize.authenticate();
            const books = await books.findAll();
            return res.status(200).json({
                success: true,
                message: 'Books',
                data: null
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ 
                success: false,
                message: error.message,
                data: null
            });
        }
    }
}

exports.createBook = async (req, res) => {

    //verification des informations envoyées par le client
    if (!req.body.title || !req.body.author || !req.body.disponibility) {
        return res.status(400).json({
            success: false,
            message: 'Title, author and disponibility are required',
            data: null
        });
    }
    try {
        const { title, author, disponibility } = req.body;
        const book = await books.create({ title, author, disponibility });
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
    //verification des informations envoyées par le client
    if (!req.params.id) {
        return res.status(400).json({
            success: false,
            message: 'Id is required',
            data: null
        });
    }
    try {
        const { id } = req.params;
        const book = await books.findByPk(id);
        res.status(200).json({
            success: true,
            message: 'Book fetched successfully',
            data: book
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ 
            success: false,
            message: error.message,
            data: null
        });
    }
};

exports.updateBook = async (req, res) => {
    //verification des informations envoyées par le client
    if (!req.body.title || !req.body.author || !req.body.disponibility) {
        return res.status(400).json({
            success: false,
            message: 'Title, author and disponibility are required',
            data: null
        });
    }   
    try {
        const { id } = req.params;
        const book = await books.update({ title, author, disponibility }, { where: { id } });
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
};

exports.deleteBook = async (req, res) => {  
    //verification des informations envoyées par le client
    if (!req.params.id) {
        return res.status(400).json({
            success: false,
            message: 'Id is required',
            data: null
        });
    }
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
