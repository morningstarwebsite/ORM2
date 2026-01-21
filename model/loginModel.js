 const {sequelize,DataTypes} = require('sequelize');
 const sequelize = require('../config/connect');

 const Login = sequelize.define('login',{
    id:{       
          type:DataTypes.INTEGER,       
          primaryKey:true,       
          autoIncrement:true,       
          allowNull:false     
        },     
        fullname:{       
          type:DataTypes.STRING,       
          allowNull:false     
        },
        username:{      
           type:DataTypes.STRING,       
           allowNull:false,       
           unique:true     
          },     
          password:{        
            type:DataTypes.STRING,       
            allowNull:false,       
            unique:true      
          }, 
          contact:{
            type:DataTypes.STRING,
            allowNull:false
          },    
          createdAt:{       
            type:DataTypes.DATE,       
            allowNull:false     
          },         
          updatedAt:{       
            type:DataTypes.DATE,       
            allowNull:false     
          }    
})   
module.exports = Login;