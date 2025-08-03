const express = require('express');

const connection = require('./connection');
const userRoute = require('./user');
const app = express();
const cors = require('cors');
app.use(cors());



app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/user', userRoute);

module.exports = app;
