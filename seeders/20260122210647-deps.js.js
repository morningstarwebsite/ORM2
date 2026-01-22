'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('department', [
    {
      depname:"Human Resource",
      createdAt:new Date(),
      updatedAt:new Date()
    },
    {
      depname:"Finance",
      createdAt:new Date(),
      updatedAt:new Date()
    },
    {
      depname:"IT",
      createdAt:new Date(),
      updatedAt:new Date()
    }])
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
    await queryInterface.bulkDelete('department', null, {});
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
