'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('emps', {
      id:{
         type:Sequelize.INTEGER,
         primaryKey:true,
         autoIncrement:true,
         allowNull:false
      },
      dep_id:{
        type:Sequelize.INTEGER,
        allowNull:false,
        references:{
          model:'department',
          key:'id'
        },
        onUpdate:'CASCADE',
        onDelete:'RESTRICT'
      },
      fullname:{
        type:Sequelize.STRING,
        allowNull:false
      },
      email:{
        type:Sequelize.STRING,
        allowNull:false
      },
      createdAt:{
        type:Sequelize.DATE,
        allowNull:false
      },
      updatedAt:{
        type:Sequelize.DATE,
        allowNull:false
      }
    });
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('emps')
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
