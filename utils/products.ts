export async function getProductsData() {
    const response = await fetch(`${process.env.API_URL}/api/v3/pl_PL/configurator/products`);

    return await response.json();
}