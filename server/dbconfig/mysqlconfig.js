
import dotenv from 'dotenv';
import mysql from 'mysql2';

dotenv.config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306
});

connection.connect((error,info)=>{
    if( error )
    {
        console.log( "Could not connect to mysq: " + error.message );
    }
    else
    {
        console.log( "Mysql Connected !" );
    }
});

export default connection;