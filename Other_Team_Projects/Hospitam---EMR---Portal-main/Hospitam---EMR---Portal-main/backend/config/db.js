const mysql = require("mysql2");

const db = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "Sahana@2007",

    database: "hospitalemr"

});


db.connect((err)=>{

if(err){

console.log(err);

}
else{

console.log("Database Connected");

}

});


module.exports=db;