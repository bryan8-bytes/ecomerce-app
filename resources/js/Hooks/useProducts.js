import { useEffect, useState } from 'react';

export default function useProducts(autoSync = true) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();

        if (autoSync) {
            // Sincronizar productos cada 3 segundos
            const interval = setInterval(fetchProducts, 3000);
            return () => clearInterval(interval);
        }
    }, [autoSync]);

    return { products, loading, refetch: fetchProducts };
}
