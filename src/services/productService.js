
export const fetchAllUnits = async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/Units`);
        if (!res.ok) {
            throw new Error(`failed to fetch`);
        }
        const data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
};

export const getAllProducts = async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/Products`);
        if (!res.ok) {
            throw new Error(`failed to fetch`);
        }
        const data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
}

export const addProduct = async (payLoad) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/Products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payLoad)
        });
        if (!res.ok) {
            throw new Error('Failed to add product');
        }
        const data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
};
