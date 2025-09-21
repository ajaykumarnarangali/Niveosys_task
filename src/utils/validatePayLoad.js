export const validateSalesPayLoad = (payLoad) => {
    const { productId, price, saleUnits } = payLoad;

    if (!productId) {
        return false;
    }

    if (saleUnits.length == 0) {
        return false;
    }

    if (parseInt(price) === 0) {
        return false;
    }

    return true;
}

export const validateProductPayLoad = (payLoad) => {
    const { productName, productCode, productDescription, units } = payLoad;

    if (!productName?.trim() || !productCode?.trim() || !productDescription?.trim()) {
        return false; 
    }

    if (!Array.isArray(units) || units.length === 0) {
        return false;
    }
    return true;
}