'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Book extends Model {
    }
    //ici je cree ma table books
    Book.init({
        title: DataTypes.STRING(150),
        //ici je cree ma colonne title ou je limite a 150 caractères en me basant sur la migration
        author: DataTypes.STRING(150),
        //ici je cree ma colonne author ou je limite a 150 caractères en me basant sur la migration
        disponibility: DataTypes.BOOLEAN,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    }, {
        sequelize,
        modelName: 'Book',
    });
    return Book;
};