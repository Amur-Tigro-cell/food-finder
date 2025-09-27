async function food(){
    try{
        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
        let obj = await response.json();
        let foods = obj.meals;

        container.innerHTML = "";

        if(!foods){
            container.innerHTML = `<p>No meals found for "${country}".Try another country!</p>`;
            return;
        }

        for(let food of foods){
            let div = document.createElement("div");
            let h2 = document.createElement("h2");
            let img = document.createElement("img");

            div.className = "card";
            img.className = "image";
            h2.className = "title";

            img.src = food.strMealThumb || "";
            img.alt = food.strMeal || "Meal Image";
            h2.textContent = food.strMeal || "";
            div.appendChild(img);
            div.appendChild(h2);
            container.appendChild(div);
        }
    }catch(error){
        console.error(error);
        container.innerHTML = "<p> something went wrong.Please try again.</p>";
    }
}
let country = "";
let container = document.querySelector(".container");
let input = document.getElementById("countryInput");
let button = document.getElementById("fetchButton");

button.addEventListener("click", ()=> {
    country = input.value.trim();
    if(country){
        food();
    }
});

document.addEventListener("keypress",(e)=>{
    if(e.key === "Enter"){
        country = input.value.trim();
        if(country){
            food();
        }
    }
});