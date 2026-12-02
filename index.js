//load express modules
const express = require('express');

require('dotenv').config(); // load environment variables from .env file

// create express app 
const app = express();

const path =require('path');
app.use(express.static(path.join(__dirname, 'public'))); // serve static files from the 'public' directory

app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies

app.use(express.json()); // parse JSON bodies

// define port
const PORT = process.env.PORT;
// define route
app.get('/', (req, res) =>{
    res.sendFile(path.join(__dirname, 'views','index.html'));//
//res.sendFile(__dirname+ '/index.html');
});
 
app.get('/about',(req, res) =>{
    res.sendFile(path.join(__dirname, 'pages','about.html'));
});
app.get('/home',(req, res) =>{
    res.send("This is your home page");
    
});
app.get('/register',(req, res) =>{
    res.sendFile(path.join(__dirname,'register.html'));
});
    app.post('/register',(req, res)=>{
    console.log(req.body) ;
    });
    app.get('/register',(req, res) =>{
    res.send(`registrarion was well donefor${req.body.FullName}`);
res.redirect('/register');
    });
app.listen(PORT, () =>{
    console.log(`server is running successfully, on the port https//localhost:${PORT}`);
});