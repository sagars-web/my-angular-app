const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const config = {
    user: 'sa',
    password: 'Password@123',
    server: 'localhost',
    database: 'AngularDemoDB',
    port: 1433,
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

// connect once
let pool;

sql.connect(config)
.then(p => {
    pool = p;
    console.log("Connected to SQL Server");
})
.catch(err => console.log("SQL Connection Error:", err));


app.post('/addUser', async (req, res) => {

    try {

        const { FullName, Email, Password } = req.body;

        const request = pool.request();

        request.input('FullName', sql.VarChar, FullName);
        request.input('Email', sql.VarChar, Email);
        request.input('Password', sql.VarChar, Password);

        await request.execute('SP_InsertUser');

        res.send({ message: "User inserted successfully" });

    }
    catch (err) {
        console.log(err);
        res.status(500).send(err);
    }

});

app.get("/", (req,res)=>{
    res.send("API is working");
});

app.listen(3000, () => {
    console.log("API running on http://localhost:3000");
});