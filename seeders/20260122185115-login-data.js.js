//npx sequelize-cli seed:generate --name login-data.js 
// (to create file in seeder folder used to insert data to database)
// npx sequelize-cli db:seed:all (to run all seeders and insert data to database)
// npx sequelize-cli db:seed --seed 20260122210716-emps.js (to run specific seeder file)
//npx sequelize-cli db:seed:undo:all (to undo all seeders)

'use strict';

//const { use } = require('react');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('login', [
      {
        fullname:"okoye Ruth oziama",
        username:"okoye1",
        password:"password1",
        contact:"08123456789",
        createdAt:new Date(),
        updatedAt:new Date()},
      {
        fullname:"umeh blessing",
        username:"umeh1",
        password:"password12",
        contact:"08122456789",
        createdAt:new Date(),
        updatedAt:new Date()},
    {
        fullname:"ikenna chizaram",
        username:"ikenna1",
        password:"password123",
        contact:"08122256789",
        createdAt:new Date(),
        updatedAt:new Date()}
      ]);
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('login', null, {});
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
