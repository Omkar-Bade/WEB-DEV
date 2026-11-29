// app.js
const express = require('express');
const app = express(); //node js run karyala express lagto
const PORT = 3000;

app.set('view engine', 'ejs'); //ejs view engine set karyala

//custom logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.url}`);
    next(); 
});  // checks the date and time so other can see what 

const students = [
    { id: 1, name: 'Diksha Ghatte' , branch: 'AI & DS'},
    { id: 2, name: 'Nikita Prasad', branch: 'AI & DS' },
    { id: 3, name: 'Pallavi Davane', branch: 'AI & DS' }
];

app.get('/students', (req, res) => {
    res.render('students', { students });
});

app.listen(PORT, () => console.log(`Server is running on port${PORT}`));

