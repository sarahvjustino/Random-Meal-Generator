generateMeal();

async function generateMeal() {
    const response = await fetch("./includes/functions.php");
    const data = await response.json();
    const meal = data.meals[0];

    const mealName = document.querySelector(".meal-name");
    const mealImage = document.querySelector(".meal-image");
    const ingredients = document.querySelector(".ingredients");
    const instructions = document.querySelector(".instructions");
    const video = document.querySelector(".video");

    let youtubeUrl = meal.strYoutube;
    let videoId = youtubeUrl.split("v=")[1];

    if (videoId.includes("&")) {
        videoId = videoId.split("&")[0];
    }

    mealName.innerHTML = meal.strMeal;
    mealImage.src = meal.strMealThumb;
    instructions.innerHTML = meal.strInstructions;
    video.src = `https://www.youtube.com/embed/${videoId}`;

    let list = "";
    for (let i = 1; i <= 30; i++) {
        let ingredient = meal["strIngredient" + i];
        let measure = meal["strMeasure" + i];
        if (ingredient) {
            list += `<li>${ingredient} - ${measure}</li>`;
        }
    }
    ingredients.innerHTML = list;
}