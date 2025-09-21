export const addSales = async (payLoad) => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/Sales`, {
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

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const addMultipleSales = async (payLoads, delayMs = 500) => {
    const results = [];

    for (const payLoad of payLoads) {
        try {
            const result = await addSales(payLoad);
            results.push(result);
            await delay(delayMs);
        } catch (error) {
            console.error('Failed to add sale:', payLoad, error);
        }
    }
    return results;
};
