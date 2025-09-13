const { initializeDatabase } = require("./db/db.connect")
const Recipe = require("./models/recipe.model")
const express = require("express")
const cors = require("cors")
const app = express()
initializeDatabase()

app.use(express.json())
app.use(cors())

async function addNewRecipe(newRecipe){
    try {
        const recipe = new Recipe(newRecipe)
        const saveRecipe = await recipe.save()
        return saveRecipe
    } catch(error) {
        console.log(error)
    }
}

app.post("/recipes", async (req, res) => {
    try {
        const recipe = await addNewRecipe(req.body)
        if(recipe){
            res.status(201).json({ message: "Recipe added successfully", recipe: recipe })
        } else {
            res.status(500).json({ error: "Recipe not found" })
        }
    } catch(error) {
        res.status(500).json({ error: "Failed to add Recipe" })
    }
})

async function readAllRecipes(){
    try {
        const recipe = await Recipe.find()
        return recipe
    } catch(error){
        console.log(error)
    }
}

app.get("/recipes", async(req, res) => {
    try {
        const recipe = await readAllRecipes()
        if(recipe){
            res.json(recipe)
        } else {
            res.status(404).json({ error: "Recipe not found" })
        }
    } catch(error) {
        res.status(500).json({ error: "Error while fetching data." })
    }
})


async function readByTitle(title) {
    try {
        const recipe = await Recipe.findOne({title: title})
        return recipe
    } catch(error){
        console.log(error)
    }
}


app.get("/recipes/title/:name", async(req, res) => {
    try {
        const recipe = await readByTitle(req.params.name)
        if(recipe){
            res.json(recipe)
        } else {
            res.status(404).json({ error: "Recipe not found" })
        }
    } catch (error){
        res.status(500).json({ error: "Error while fetching data" })
    }
})


async function readByAuthor(name){
    try {
        const recipe = await Recipe.findOne({author: name})
        return recipe
    } catch(error) {
        console.log(error)
    }
}

app.get("/recipes/author/:name", async(req, res) => {
    try {
        const recipe = await readByAuthor(req.params.name)
        if(recipe){
            res.json(recipe)
        } else {
            res.status(404).json({ error: "Recipe not found" })
        }
    } catch(error){
        res.status(500).json({ error: "Error while fetching data" })
    }
})

async function readbyDifficulty(){
    try {
        const recipe = await Recipe.find({difficulty: "Easy"})
        return recipe
    } catch(error){
        console.log(error)
    }
}

app.get("/recipes/level", async(req, res) => {
    try {
        const recipe = await readbyDifficulty()
        if(recipe && recipe.length > 0){
            res.json(recipe)
        } else {
            res.status(404).json({ error: "No easy recipe found" })
        }
    } catch(error){
        res.status(500).json({ error: "Error while fetching data" })
    }
})

async function updateById(recipeId, dataToUpdate){
    try {
        const recipe = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, { new: true })
        return recipe
    } catch(error){
        console.log(error)
    }
}

app.post("/recipes/level/:id", async(req, res) => {
    try {
        const updatedRecipe = await updateById(req.params.id, req.body)
        if(updatedRecipe){
            res.status(200).json({ message: "Recipe updated successfully", updatedRecipe: updatedRecipe })
        } else {
            res.status(404).json({ error: "Recipe not found" })
        }
    } catch(error) {
        res.status(500).json({ error: "Error while fetching data" })
    }
})


async function updateByTitle(recipeTitle, dataToUpdate){
    try {
        const recipe = await Recipe.findOneAndUpdate({title: recipeTitle}, dataToUpdate, { new: true })
        return recipe
    } catch(error){
        res.status(500).json({ error: "Error while fetching data" })
    }
}

app.post("/recipes/title/:name", async(req, res) => {
    try {
        const updatedRecipe = await updateByTitle(req.params.name, req.body)
        if(updatedRecipe){
            res.status(200).json({ message: "Recipe updated successfully.", updatedRecipe: updatedRecipe })
        } else {
            res.status(404).json({ error: "Recipe not found." })
        }  
    } catch(error){
        res.status(500).json({ error: "Error while fetching data" })
    }
})

async function deleteById(recipeId){
    try {
        const recipe = await Recipe.findByIdAndDelete(recipeId)
        return recipe
    } catch(error) {
        console.log(error)
    }
}

app.delete("/recipes/:id", async(req, res) => {
    try {
        const deletedRecipe = await deleteById(req.params.id)
        if(deletedRecipe){
            res.status(200).json({ message: "Recipe delete successfully", deletedRecipe: deletedRecipe })
        } else {
            res.status(404).json({ error: "Recipe not found" })
        }
    } catch(error) {
        res.status(500).json({ error: "Error while fetching data" })
    }
})


const PORT = process.env.PORT || 3333
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})