'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('emps', [
    {
      dep_id:4,
      fullname:"okoye Ruth",
      email:"okoye@example.com",
      createdAt:new Date(),
      updatedAt:new Date()
    },
    {
      dep_id:6,
      fullname:"umeh blessing",
      email:"umeh@example.com",
      createdAt:new Date(),
      updatedAt:new Date()
    },
    {
      dep_id:6,
      fullname:"ikenna chizaram",
      email:"ikenna@example.com",
      createdAt:new Date(),
      updatedAt:new Date()
    },
    {
      dep_id:5,
      fullname:"ikenna francis",
      email:"francis@example.com",
      createdAt:new Date(),
      updatedAt:new Date()
    }])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('emps', null, {});
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
