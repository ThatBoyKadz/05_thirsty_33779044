// Create a new router
const express = require("express");
const router = express.Router();
var shopData = {
    shopName: "DRINKYY TIME",
    productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
    shops: [
        {
            location: "London",
            manager: "Danny Kadir",
            address: "Goldsmiths Road, cr4 4js, London, UK"
        },
        {
            location: "Manchester",
            manager: "Jett Sage",
            address: "456 Manny Street, Manchester, UK"
        },
        {
            location: "Birmingham",
            manager: "Charlie Brown",
            address: "789 Brum Ave, Birmingham, UK"
        }
    ]
};

// Handle the main routes

router.get("/", (req, res) => {
    res.render("index.ejs", shopData);
}); 

router.get("/about", (req, res) => {
    res.render("about.ejs", shopData);
}); 

router.get("/search", (req, res) => {
    res.render("search.ejs", shopData);
}); 

router.get('/search_result', (req, res) => {
    // TODO: search in the database
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
});

router.get("/register", (req, res) => {
    res.render("register.ejs", shopData); 
}); 

router.post("/registered", (req, res) => { 
    res.send(`Hello ${req.body.first} ${req.body.last}, you are now registered!<br>Email: ${req.body.email}`);
});

// Survey page
router.get("/survey", (req, res) => {
    res.render("survey.ejs", shopData); // pass shopData to use productCategories
});

// Survey results page (POST)
router.post("/survey_result", (req, res) => {
    const responses = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        age: req.body.age,
        drinkCategory: req.body.drinkCategory,
        isStudent: req.body.isStudent === 'on' ? 'Yes' : 'No'
    };
    res.render("survey_result.ejs", { responses, shopName: shopData.shopName });
});


// Export the router object so index.js can access it
module.exports = router;
