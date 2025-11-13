'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('books', {
      //ici je cree ma table books
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        //ici je cree ma colonne title ou je limite a 150 caractères
        type: Sequelize.STRING(150),
        allowNull: false,
        validate: {
        len: [3, 150],
        },
      },
      author: {
        //ici je cree ma colonne author ou je limite a 150 caractères
        type: Sequelize.STRING(150),
        allowNull: false,
        validate: {
        len: [3, 150],
        },
      },
      disponibility: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('books');
  }
};
