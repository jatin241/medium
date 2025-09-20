'use strict';

const { Sequelize } = require("../models");

async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('Articles', 'slug', {
    type: Sequelize.STRING,
    allowNull: false,
    
  });
}

async function down(queryInterface, Sequelize) {
  await queryInterface.removeColumn('Articles', 'slug');
}

module.exports = { up, down };



