export async function getProducts() {
    const response = await fetch("./prodotti.json");

    if (!response.ok) {
        throw new Error("Errore nel caricamento");
    }

    return await response.json();
}