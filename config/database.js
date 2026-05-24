const mysql=require('mysql2')
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'bd',
});
db.connect((err)=>{
    if(err){
        console.error('Error en la conexion la bd: ', err.message);
        return;
    }
    console.log('Conectado con MySql');
});
module.exports=db;