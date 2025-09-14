const express = require('express');
const app = express();
require("dotenv").config({ silent: true });
require('./Models/db');
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');



app.get("/", (req, res) => {
  res.send("Hello World!");
});



app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use("/products", ProductRouter);





const  PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});