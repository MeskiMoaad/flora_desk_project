 const container = document.querySelector("#plants-container")

 const total = document.querySelector("#references-value")
 const quantity = document.querySelector("#quantity-value")
 const price = document.querySelector("#price-value")

 let plantsData = []
 async function  getData()
 {
    try {
    const response = await fetch('../data/plants.json')
    if (!response.ok)
        throw  new Error(`http error: ${response.status}`)
    
    const data = await response.json();
    plantsData = data.plants;
    }
    catch (error) {
        console.error(error);

    } 
 }

 function displayTotal() {

    total.textContent = plantsData.length;
    
    let val = 0;

    for (let plant of plantsData)
    {
         val += plant.price * plant.quantity;
    }
    
    const quantityTotal = plantsData.reduce((acc, curr) => {
        return acc + curr.quantity;
    }, 0)
    quantity.textContent  = quantityTotal;   
    price.textContent = val + "DH";
}

function displayPlants(plantsData) {
    container.innerHTML = "";

    plantsData.forEach(plant => {
   
        const card = createPlant(plant);
        container.append(card);
    
        if(plant.quantity < 6)
             {
            const critic = card.querySelector(".bg-red-100")
            critic.classList.remove("hidden")
             }        
    });
   
}

async function init() {
    await getData();
    displayPlants(plantsData);
    displayTotal();


}
init();

//create the plant card
function createPlant(plant)
{
    
    const card = document.createElement("article");

    card.className = "bg-white p-4 rounded-2xl shadow-sm border";
    card.dataset.id = plant.id;

    card.innerHTML= `<h3>${plant.name}</h3>
    
    <img src="${plant.image}" alt="${plant.name}"

   class="w-full h-48 object-cover ">
   <p>${plant.scientificName}</p>

     <p>${plant.category}</p>

        <p>Quantity: ${plant.quantity}</p>

        <p>${plant.price} DH</p>
        <p class="bg-red-100 text-red-600 px-4 py-2 mb-2 rounded-lg hidden">
        the stock is critic </p>
            <button class="modify-plnt bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md ">
            Modify
        </button>
           <button class="remove-plnt bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md ">
            Remove
        </button>
    </div>
    <p class="text-black-600 mt-3 hidden">
    required</p>`;

        return card;
};

const searched = document.querySelector("#search-input");

const filtered = document.querySelector("#category-filter");

const sorted = document.querySelector("#sort-filter");

// filter plnts function
function filterCategory(plants, category) {

    if (category === "")
        return plants;

   
    return plants.filter((plant) => {
        return plant.category === category;
    });
}
// sort by price
function sortPlants(plants, order) {
    if (order === "price-low") {
        return [...plants].sort((a, b) => a.price - b.price);
    }

    if (order === "price-high") {
        return [...plants].sort((a, b) => b.price - a.price);
    }

    if (order === "name-az") {
        return [...plants].sort((a, b) => a.name.localeCompare(b.name));
    }
    if(order === "name-za")
        return [...plants].sort((a, b)=> b.name.localeCompare(a.name));

    if(order === "quantity")
        return [...plants].sort((a, b) => b.quantity - a.quantity)
    
    return plants;
}


//  search && filter && sort
function updatePlants() { 
    const searchValue = searched.value.toLowerCase().trim();
    const category = filtered.value;
    const order = sorted.value;

    // search by name
    let result = plantsData.filter((plant) => {
        return plant.name.toLowerCase().includes(searchValue);
    });

    //filter by categorrry 
    result = filterCategory(result, category);

    // sorting by price
    result = sortPlants(result, order);

    displayPlants(result);
}

function removePlant(id) {
    const index = plantsData.findIndex(plant => plant.id === id);

    if (index !== -1) {
        plantsData.splice(index, 1);
    }
}

searched.addEventListener("input", updatePlants);
filtered.addEventListener("change", updatePlants);
sorted.addEventListener("change", updatePlants);
export {plantsData, displayPlants, displayTotal, updatePlants, removePlant}