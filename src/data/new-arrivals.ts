import { Product } from './products';

// Extend Product if needed, or mapped to match the prompt's expected types
export interface NewArrivalProduct extends Product {
    droppedAt: string;
    fabric: string;
    href: string;
    isNew: boolean;
    gender: 'men' | 'women' | 'kids' | 'unisex'; // Start with lowercase to match filter logic in prompt
    createdAt: string; // for "This Week/Month" filter logic mapping
    onSale: boolean;
    totalStock: number;
}

export interface UpcomingProduct {
    id: string;
    name: string;
    teaserImage: string;
    dropDate: string;
    category: string;
}

export interface FeaturedProduct extends NewArrivalProduct {
    // any extra fields for featured
}

// MOCK DATA

export const NEXT_DROP_PRODUCT = {
    name: "Obsidian Silk Bomber",
    teaserImage: "https://images.unsplash.com/photo-1551488852-080175b25204?q=80&w=1500&auto=format&fit=crop", // Dark blurry fashion image
    category: "Outerwear · Limited Edition"
};

export const UPCOMING_PRODUCTS: UpcomingProduct[] = [
    {
        id: "u1",
        name: "Solaris Maxi Dress",
        teaserImage: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1500&auto=format&fit=crop",
        dropDate: "February 28, 2025",
        category: "Women's Evening"
    },
    {
        id: "u2",
        name: "Architectural Trench",
        teaserImage: "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?q=80&w=1500&auto=format&fit=crop",
        dropDate: "February 28, 2025",
        category: "Unisex Outerwear"
    },
    {
        id: "u3",
        name: "Velocity Runner",
        teaserImage: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1500&auto=format&fit=crop",
        dropDate: "February 28, 2025",
        category: "Footwear"
    }
];

// Helper to generate dates relative to "now"
const daysAgo = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString();
};

export const NEW_ARRIVALS_PRODUCTS: NewArrivalProduct[] = [
    {
        id: 201,
        name: "Structure Knit Sweater",
        price: 120,
        originalPrice: 150,
        description: "Heavyweight cotton knit with architectural seams.",
        material: "Cotton",
        images: [
            "https://images.unsplash.com/photo-1578985161474-05436f452cd5?q=80&w=1500&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["S", "M", "L", "XL"],
        rating: 5,
        reviews: 2,
        category: "Men",
        type: "Sweater",
        inStock: true,
        stockCount: 4,
        totalStock: 20,
        dateAdded: daysAgo(1),
        droppedAt: daysAgo(1),
        createdAt: daysAgo(1),
        status: "new",
        fabric: "Heavy Cotton",
        href: "/product/201",
        isNew: true,
        gender: "men",
        onSale: true,
        colors: ["#000000"]
    },
    {
        id: 202,
        name: "Ethereal Pleat Skirt",
        price: 95,
        description: "Asymmetrical pleated skirt in sheer organza overlay.",
        material: "Polyester",
        images: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1500&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["XS", "S", "M"],
        rating: 4.8,
        reviews: 5,
        category: "Women",
        type: "Skirt",
        inStock: true,
        stockCount: 8,
        totalStock: 30,
        dateAdded: daysAgo(2),
        droppedAt: daysAgo(2),
        createdAt: daysAgo(2),
        status: "new",
        fabric: "Organza Blend",
        href: "/product/202",
        isNew: true,
        gender: "women",
        onSale: false,
        colors: ["#ffffff"]
    },
    {
        id: 203,
        name: "Technical Cargo Pant",
        price: 140,
        description: "Water-resistant nylon cargo pants with magnetic closures.",
        material: "Nylon",
        images: [
            "https://images.unsplash.com/photo-1552160753-117159d7419f?q=80&w=1500&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["30", "32", "34"],
        rating: 4.9,
        reviews: 12,
        category: "Men",
        type: "Pants",
        inStock: true,
        stockCount: 2,
        totalStock: 15,
        dateAdded: daysAgo(0), // Today
        droppedAt: daysAgo(0),
        createdAt: daysAgo(0),
        status: "new",
        fabric: "Tech Nylon",
        href: "/product/203",
        isNew: true,
        gender: "men",
        onSale: false,
        colors: ["#333333"]
    },
    {
        id: 204,
        name: "Sculpted Blazer",
        price: 280,
        description: "Hourglass silhouette blazer with exaggerated shoulders.",
        material: "Wool",
        images: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1500&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1585487000160-6ebcfceb00dc?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["S", "M", "L"],
        rating: 5,
        reviews: 8,
        category: "Women",
        type: "Jacket",
        inStock: true,
        stockCount: 12,
        totalStock: 25,
        dateAdded: daysAgo(5),
        droppedAt: daysAgo(5),
        createdAt: daysAgo(5),
        status: "new",
        fabric: "Virgin Wool",
        href: "/product/204",
        isNew: true,
        gender: "women",
        onSale: false,
        colors: ["#1a1a1a"]
    },
    {
        id: 205,
        name: "Minimalist Leather Tote",
        price: 210,
        description: "Full grain leather tote with minimal hardware.",
        material: "Leather",
        images: [
            "https://images.unsplash.com/photo-1590874102752-ce335b869200?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["One Size"],
        rating: 4.7,
        reviews: 15,
        category: "Women",
        type: "Accessories",
        inStock: true,
        stockCount: 25,
        totalStock: 50,
        dateAdded: daysAgo(6),
        droppedAt: daysAgo(6),
        createdAt: daysAgo(6),
        status: "new",
        fabric: "Full Grain Leather",
        href: "/product/205",
        isNew: true,
        gender: "women",
        onSale: false,
        colors: ["#5d4037"]
    },
    {
        id: 206,
        name: "Oversized Graphic Tee",
        price: 55,
        description: "Heavyweight cotton tee with puff print rear graphic.",
        material: "Cotton",
        images: [
            "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1500&auto=format&fit=crop"
        ],
        sizes: ["M", "L", "XL", "XXL"],
        rating: 4.5,
        reviews: 40,
        category: "Men",
        type: "T-Shirt",
        inStock: true,
        stockCount: 45,
        totalStock: 100,
        dateAdded: daysAgo(10),
        droppedAt: daysAgo(10),
        createdAt: daysAgo(10),
        status: "new",
        fabric: "Organic Cotton",
        href: "/product/206",
        isNew: false,
        gender: "men",
        onSale: false,
        colors: ["#ffffff"]
    }
];

export const FEATURED_DROP_PRODUCT: FeaturedProduct = NEW_ARRIVALS_PRODUCTS[0];
