const dayjs = require("dayjs");

async function getChefBirthday(recipeId){
    try{
        const resRecipe = await fetch(`https://dummyjson.com/recipes/${recipeId}`);
        if (!resRecipe.ok) throw new Error(`Ricetta non trovata (status ${resRecipe.status})`);
        const recipe = await resRecipe.json();
    
        const chefId = recipe.userId;
    
        const resChef = await fetch(`https://dummyjson.com/users/${chefId}`);
        if (!resChef.ok) throw new Error(`Chef non trovato (status ${resChef.status})`);
        const chef = await resChef.json();
        return dayjs(chef.birthDate).format('DD/MM/YYYY') ;
    }
    catch(error){
        throw new Error("Errore nella fetch: " + error.message);
    }
}

getChefBirthday(1)
  .then(birthday => console.log("Data di nascita dello chef:", birthday))
  .catch(error => console.error("Errore:", error.message));
