const searchbtn = document.querySelector(".searchbtn");
const searchbox = document.querySelector(".searchbox");
const recipecont = document.querySelector(".recipe-container");
const recipedetailcontent = document.querySelector(".recipe-detail-content");
const recipyclosebtn = document.querySelector(".recipy-close-btn");


const fetchRecipes = async (query) => {
    recipecont.innerHTML = "<h2>Fetching Recipes....</h2>";
    try {
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    const response = await data.json();
    // console.log(response);/
    recipecont.innerHTML = "";
    response.meals.forEach(ele => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML=`
            <img src = "${ele.strMealThumb}">
            <h3>${ele.strMeal}</h3>
            <p><span>${ele.strArea}</span> Dish</p>
            <p>Bolongs to <span> ${ele.strCategory}</span> Category</p>
        `
        const button = document.createElement('button');
        button.textContent = "View Recipe";
        recipeDiv.appendChild(button);

        // Adding Event Listener
        button.addEventListener('click', ()=>{
            openRecipePopup(ele);
            console.log("Button Clicked");
            
        });


        recipecont.appendChild(recipeDiv);
    });
    console.log(response.meals[0]);
     } catch (error) {
         recipecont.innerHTML = "<h2>Some error occors or not found!!</h2>";
    }
    
}

// Function to fetch Ingredents
const fetchIngredents = (meal) =>{
    let ingredientList = "";
    for(let i=1; i<=20; i++){
        const ingredient = meal[`strIngredient${i}`];
        if(ingredient){
            const measure = meal[`strMeasure${i}`];
            ingredientList += `<li>${measure} ${ingredient}</li>`
        }else{
            break;
        }
    }
    return ingredientList;
}


const openRecipePopup = (meal) =>{
    recipedetailcontent.innerHTML=`
        <h2 class="recipeName">${meal.strMeal}</h2>
        <h3>Ingredients: </h3>
        <ul class="ingredientList">
            ${fetchIngredents(meal)}
        </ul> 
        <div class="recipeInstructions">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>
        </div>
    `
    recipedetailcontent.parentElement.style.display="block";
}

recipyclosebtn.addEventListener('click', ()=>{
    recipedetailcontent.parentElement.style.display="none";
})


searchbtn.addEventListener('click', (e)=>{
    e.preventDefault();
    const searchInput = searchbox.value.trim();
    if(!searchInput){
        recipecont.innerHTML=`<h2> Type the meal in the search box. </h2>`;
        return;
    }
    fetchRecipes(searchInput);
    console.log("clicked");
});