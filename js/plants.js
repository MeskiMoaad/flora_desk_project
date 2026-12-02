 const container = document.querySelector("#plants-container")

 const total = document.querySelector("#references-value")
 const quantity = document.querySelector("#quantity-value")
 const price = document.querySelector("#price-value")

 let plantsData = []
 async function  getData()
 {
    const response = await fetch('../data/plants.json')
    const data = await response.json();
    plantsData = data.plants;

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
    price.textContent = val;
}

function displayPlants(plantsData ) {
    container.innerHTML="";

    plantsData.forEach(plant => {
        const card = createPlant(plant);
        container.append(card);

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

    card.innerHTML= `<h3>${plant.name}</h3>
    
    <img src="${plant.image}" alt="${plant.name}"

   class="w-full h-48 object-cover ">

     <p>${plant.category}</p>

        <p>Quantity: ${plant.quantity}</p>

        <p>${plant.price} DH</p>`;
        return card;
};

//search functionnality
const searched = document.querySelector("#search-input")
searched.addEventListener("input", (e) => {
    const searchValue = e.target.value.toLowerCase()

    const filterPlants = plantsData.filter((plant) =>{
       return plant.name.toLowerCase().includes(searchValue)
         
    })
      displayPlants(filterPlants)
})

// filter function
const filtered = document.querySelector("#category-filter")
function  filterCategory(plants, category)
{
     if (category === "") {
        return plants;
    }
    return plants.filter((plant) => {
       return  plant.category === category

  })

}

filtered.addEventListener("change", (e) => {
    const category = e.target.value;

    const filteredPlants = filterCategory(plantsData, category);

    displayPlants(filteredPlants);
});