'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

      await queryInterface.createTable('login',{     
        id:{       
          type:Sequelize.INTEGER,       
          primaryKey:true,       
          autoIncrement:true,       
          allowNull:false     
        },     
        fullname:{       
          type:Sequelize.STRING,       
          allowNull:false     
        }     ,
        username:{      
           type:Sequelize.STRING,       
           allowNull:false,       
           unique:true     
          }     ,     
          password:{        
            type:Sequelize.STRING,       
            allowNull:false,       
            unique:true      
          },     
          createdAt:{       
            type:Sequelize.DATE,       
            allowNull:false     
          },         
          updatedAt:{       
            type:Sequelize.DATE,       
            allowNull:false     
          }    
        })   
      
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
  },

  async down (queryInterface, Sequelize) {

   await queryInterface.dropTable('login')   
  
    /**

    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};


