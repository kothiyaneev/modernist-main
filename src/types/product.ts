export interface Product {
    id: string; // Changed from number to string to match newer components
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    material: string; // Mapped to 'fabric' in some UI
    images: string[];
    sizes: string[];
    colors?: { name: string, hex: string }[]; // Updated structure
    rating: number;
    reviews: number;
    category: string;
    type: string;
    sale?: boolean;
    status?: 'new' | 'featured' | 'bestseller';
    inStock?: boolean;
    stockCount?: number;
    dateAdded?: string;
    badge?: string; // For display badges
    href: string; // Added for navigation
}
