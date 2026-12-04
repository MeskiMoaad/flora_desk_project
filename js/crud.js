import { displayPlants, displayTotal, plantsData, updatePlants } from './plants.js'
const plant = document.querySelector("#add-plant-btn")
const form = document.querySelector("#add-plant-form")

plant.addEventListener("click", () => {
    console.log("hello")
form.classList.remove('hidden')
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newPlant = {
        name: document.querySelector("#plant-name").value,
        category: document.querySelector("#plant-category").value,
        price: document.querySelector("#plant-price").value,
        quantity: document.querySelector("#plant-quantity").value,
        image: document.querySelector("#plant-image").value
    }
    plantsData.push(newPlant)
    displayPlants(plantsData)
    displayTotal(plantsData)
    updatePlants()
    form.reset();
    form.classList.add('hidden')
})

