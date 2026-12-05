import { displayPlants, displayTotal, plantsData, updatePlants, removePlant } from './plants.js'
const plant = document.querySelector("#add-plant-btn")
const form = document.querySelector("#add-plant-form")

plant.addEventListener("click", () => {
    console.log("hello")
form.classList.remove('hidden')
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newPlant = {
        id: crypto.randomUUID(),
        name: document.querySelector("#plant-name").value,
        category: document.querySelector("#plant-category").value,
        price: Number(document.querySelector("#plant-price").value),
        quantity: Number(document.querySelector("#plant-quantity").value),
        image: document.querySelector("#plant-image").value
    }
    plantsData.push(newPlant)
    displayPlants(plantsData)
    displayTotal(plantsData)
    updatePlants()
    form.reset();
    form.classList.add('hidden')
})
//remove a plant
const container = document.querySelector("#plants-container");
container.addEventListener("click", (e) => {

    if (e.target.classList.contains("remove-plnt")) {

        const card = e.target.closest("article");
        const id = card.dataset.id;

        removePlant(id);

        displayPlants(plantsData);
        displayTotal();
    }

});
//














