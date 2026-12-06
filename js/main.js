import { getProducts } from "./api.js";

const container = document.querySelector("#products");
const loader = document.querySelector("#loader");
const button = document.querySelector("#loadButton");

async function showProducts() {
    button.disabled = true;
    loader.hidden = false;

    try {
        const products = await getProducts();

        container.innerHTML = products.map(product => `
            <div class="card">
                <h2>${product.nome}</h2>
                <p>${product.categoria}</p>
                <p>€ ${product.prezzo.toFixed(2)}</p>
            </div>
        `).join("");

    } catch (error) {
        container.textContent = "Errore nel caricamento dei prodotti";
        console.error(error);

    } finally {
        loader.hidden = true;
        button.disabled = false;
    }
}

button.addEventListener("click", showProducts);