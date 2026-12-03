export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Classic Denim Jacket",
        price: 129,
        category: "Jackets",
        image: "/images/denim-jacket.jpg",
        description: "Timeless washed denim jacket crafted for everyday layering.",
    },
    {
        id: 2,
        name: "Organic Cotton Tee",
        price: 39,
        category: "Tops",
        image: "/images/cotton-tee.jpg",
        description: "Breathable 100% organic cotton t-shirt with a relaxed modern fit.",
    },
    {
        id: 3,
        name: "Urban Leather Sneakers",
        price: 149,
        category: "Footwear",
        image: "/images/leather-sneakers.jpg",
        description: "Lightweight cushioned sneakers built for all-day city comfort.",
    },
    {
        id: 4,
        name: "Structured Tote Bag",
        price: 89,
        category: "Accessories",
        image: "/images/tote-bag.jpg",
        description: "Spacious everyday leather tote designed for work and weekend outings.",
    },
    {
        id: 5,
        name: "Tailored Wool Coat",
        price: 249,
        category: "Jackets",
        image: "/images/wool-coat.jpg",
        description: "Warm double-breasted wool blend coat with a sleek silhouette.",
    },
    {
        id: 6,
        name: "Linen Button Shirt",
        price: 69,
        category: "Tops",
        image: "/images/linen-shirt.jpg",
        description: "Crisp breathable linen shirt suitable for smart-casual occasions.",
    },
];

export function getProductById(id: string) {
    return products.find(
        product => String(product.id) === id
    );
}