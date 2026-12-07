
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
    confirm("Are you sure !")
   // edit = false;
   // editId = null;

    form.reset();
    form.classList.remove("hidden");
});
 const regexName = /^[a-zA-ZÀ-ÿ\s'-]+$/;
 const regexSCName = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
 const regexQuantity = /^[1-9]\d*$/
 const regexPrice = /^\d+(\.\d{1,2})?$/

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
     if(!regexName.test(name)) {
        alert("This Name is not valid !")
        return;
    }
    if(!regexSCName.test(scientificName))
    {
        alert("This Scientific Name is not valid")
        return;
    }
    if (!regexPrice.test(price))
    {
        alert("This Price is not valid")
        return;
    }
    if(!regexQuantity.test(quantity))
    {
        alert("This is qunatity is not valid")
        return;
    }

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
    const card = e.target.closest("article");


    if (!card ) return;

    const id = card.dataset.id;

    // remove
    if (e.target.classList.contains("remove-plnt")) {
      
        removePlant(id);

        displayPlants(plantsData);
        displayTotal(plantsData);
        updatePlants();
    }

    // modify
    if (e.target.classList.contains("modify-plnt")) {

        const plant = plantsData.find(plant => plant.id === id);

        if (!plant) return;

        edit = true;
        editId = id;

        form.classList.remove("hidden");

        document.querySelector("#plant-name").value = plant.name;
        document.querySelector("#plant-scientificName").value = plant.scientificName;
        document.querySelector("#plant-category").value = plant.category;
        document.querySelector("#plant-price").value = plant.price;
        document.querySelector("#plant-quantity").value = plant.quantity;
        document.querySelector("#plant-image").value = plant.image;
    }
});
