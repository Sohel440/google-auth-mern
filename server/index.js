const express = require('express');
const app = express();

const cors = require('cors');


require('dotenv').config();

require('./model/db');

const authRoutes = require('./routes/auth.routes');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors())
app.use('/auth', authRoutes)

app.listen(8000, ()=>{
    console.log(`Server listen at 8000`)
})