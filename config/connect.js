 const Sequelize = require('sequelize');
 //const { DataTypes ,Op} = Sequelize;
const sequelize = new Sequelize('orm_db','root','',{host:'localhost',dialect:'mysql',password:'Chimax@123'});
 

 module.exports = sequelize;