
import {
    displayPlants,
    displayTotal,
    plantsData,
    updatePlants,
    removePlant
} from './plants.js';

const addButton = document.querySelector("#add-plant-btn");
const form = document.querySelector("#add-plant-form");
const container = document.querySelector("#plants-container");

let edit = false;
let editId = null;

// add a plant
addButton.addEventListener("click", () => {
   // edit = false;
   // editId = null;

    form.reset();
    form.classList.remove("hidden");
});

// add or modify
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newPlant = {
        id: edit ? editId : crypto.randomUUID(),
        name: document.querySelector("#plant-name").value,
        scientificName: document.querySelector("#plant-scientificName").value,
        category: document.querySelector("#plant-category").value,
        price: Number(document.querySelector("#plant-price").value),
        quantity: Number(document.querySelector("#plant-quantity").value),
        image: document.querySelector("#plant-image").value
    };

    if (edit) {
        const index = plantsData.findIndex(plant => plant.id === editId);

        if (index !== -1) {
            plantsData[index] = newPlant;
        }

    } else {
        plantsData.push(newPlant);
    }

    displayPlants(plantsData);
    displayTotal(plantsData);
    updatePlants();

    form.reset();
    form.classList.add("hidden");

    edit = false;
    editId = null;
});

// remove and modify planst
container.addEventListener("click", (e) => {
    const confirmation = confirm("Are you sure !");

    const card = e.target.closest("article");

    if (!card ) return;

    const id = card.dataset.id;

    // remove
    if (e.target.classList.contains("remove-plnt")) {
        if(confirmation) {
        removePlant(id);

        displayPlants(plantsData);
        displayTotal(plantsData);
        updatePlants();
    }}

    // modify
    if (e.target.classList.contains("modify-plnt")) {

        const plant = plantsData.find(plant => plant.id === id);

        if (!plant) return;

        edit = true;
        editId = id;

        form.classList.remove("hidden");

        document.querySelector("#plant-name").value = plant.name;
        document.querySelector("#plant-category").value = plant.category;
        document.querySelector("#plant-price").value = plant.price;
        document.querySelector("#plant-quantity").value = plant.quantity;
        document.querySelector("#plant-image").value = plant.image;
    }
});