console.log("THIS IS MY CURRENT SERVER.JS");

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");


// =========================
// ROUTES
// =========================

const visitRoutes = require("./routes/visitRoutes.js");
const diagnosisRoutes = require("./routes/diagnosisRoutes.js");
const prescriptionRoutes = require("./routes/prescriptionRoutes.js");
const labReportRoutes = require("./routes/labReportRoutes.js");
const medicineRoutes = require("./routes/medicineRoutes.js");

console.log("All routes imported successfully");



// =========================
// APP CREATION
// =========================

const app = express();



// =========================
// MIDDLEWARE
// =========================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));


// Static uploads

app.use(
    "/uploads",
    express.static("uploads")
);



// =========================
// DATABASE CONNECTION
// =========================

db.connect((err)=>{

    if(err){

        console.log("Database Connection Failed");
        console.log(err);

    }
    else{

        console.log("Database Connected Successfully");

    }

});



// =========================
// API ROUTES
// =========================


app.use(
    "/api/visits",
    visitRoutes
);


app.use(
    "/api/diagnoses",
    diagnosisRoutes
);


app.use(
    "/api/prescriptions",
    prescriptionRoutes
);


app.use(
    "/api/labreports",
    labReportRoutes
);


app.use(
    "/api/medicine",
    medicineRoutes
);


console.log("All API routes loaded");




// =========================
// DEBUG ROUTES
// =========================


// Test main server

app.get("/debug-server",(req,res)=>{

    res.send(
        "SERVER DEBUG WORKING"
    );

});


// Test medicine connection directly

app.get("/medicine-debug",(req,res)=>{

    res.send(
        "Medicine debug working directly from server"
    );

});



// =========================
// HOME ROUTE
// =========================

app.get("/",(req,res)=>{

    res.status(200).json({

        message:
        "Hospital EMR Backend is Running Successfully"

    });

});




// =========================
// ERROR HANDLER
// =========================

app.use((err,req,res,next)=>{

    console.log("Server Error:",err);

    res.status(500).json({

        message:"Internal Server Error"

    });

});




// =========================
// START SERVER
// =========================

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(
        `Server Running on Port ${PORT}`
    );

});