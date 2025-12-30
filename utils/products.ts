export async function getProducts() {
    const response = await fetch(`${process.env.API_URL}/api/v3/pl_PL/configurator/products`);

    return await response.json();
}

export async function getProduct(slug: string) {
    const response = await fetch(`${process.env.API_URL}/api/v3/pl_PL/configurator/product/${slug}`);

    return await response.json();
}

export async function getMontageSites(slug: string) {
    const response = await fetch(`${process.env.API_URL}/api/v3/pl_PL/configurator/product/${slug}/montage-sites`);

    return await response.json();
}