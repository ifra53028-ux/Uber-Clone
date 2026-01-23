const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const cookieParse = require('cookie-parser');
const connectTodb = require('./db/db');
const userRoutes = require('./routes/user.routes');

connectTodb();
const cors = require('cors');
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.send('Hello World');
});
app.use('/users',userRoutes);
module.exports = app;