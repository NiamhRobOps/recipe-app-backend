const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");
const path = require("path");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const recipesfilepath = path.join(__dirname, "recipes.json");

app.get("/", (req, res) => {
    res.send("Hello, G'Day, Failte");
});

// GET all recipes
app.get("/recipes", (req, res) => {
    fs.readFile(recipesfilepath, "utf-8", (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return res.status(500).json({ error: "Failed to read recipes file" });
        }

        try {
            const recipes = JSON.parse(data);
            res.json(recipes);
        } catch (parseErr) {
            console.error("Error parsing JSON:", parseErr);
            res.status(500).json({ error: "Invalid JSON format" });
        }
    });
});

// GET cuisine frequency data
app.get("/cuisine-data", (req, res) => {
    const counts = data.reduce((accumulator, recipe) => {
        if (recipe.hasOwnProperty("cuisine")) {
            const cuisine = recipe.cuisine;
            if (accumulator.cuisine) {
                accumulator.cuisine = accumulator.cuisine + 1;
            } else {
                accumulator.cuisine = 1;
            }
        }
        return accumulator;
    }, {});
    res.json(counts)
});


// POST a new recipe
app.post("/recipes", (req, res) => {
    const newRecipe = req.body;

    fs.readFile(recipesfilepath, "utf8", (err, data) => {
        if (err) {
            console.error("Error reading file:", err);
            return res.status(500).json({ error: "Failed to read recipes file" });
        }

        try {
            const recipes = JSON.parse(data);
            recipes.push(newRecipe);

            fs.writeFile(recipesfilepath, JSON.stringify(recipes, null, 2), (err) => {
                if (err) {
                    console.error("Error writing file:", err);
                    return res.status(500).json({ error: "Failed to save recipe" });
                }
                res.send("Recipe added, storing all yo dishes");
            });
        } catch (parseErr) {
            console.error("Error parsing JSON:", parseErr);
            res.status(500).json({ error: "Invalid JSON format" });
        }
    });
});

app.listen(port, () => {
    console.log("Server is running on http://localhost:" + port);
});
