// index.js

// Setup express and ejs
const express = require('express');
const ejs = require('ejs');
const expressLayouts = require('express-ejs-layouts');

// Create the express application object
const app = express();
const port = 8000;

// Tell Express that we want to use EJS as the templating engine
app.set('view engine', 'ejs');

// Enable EJS layouts
app.use(expressLayouts);

// Tell Express to serve static files (CSS, JS, images) from the "public" folder
app.use(express.static(__dirname + '/public'));


// Set up the body parser
app.use(express.urlencoded({ extended: true }));

// Load the route handlers
const mainRoutes = require('./routes/main');
app.use('/', mainRoutes);

// Start the web app listening
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
