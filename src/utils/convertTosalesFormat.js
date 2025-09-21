function convertTosalesFormat(data) {
    return data.map((each) => {
        return {
            productId: each?.productId,
            productName: each?.productName,
            units: each?.units.map((unit) => {
                return {
                    productUnitId: unit?.productUnitId,
                    price: unit?.price,
                    unitName: unit?.unit?.unitName
                }
            })
        }
    })
}

export default convertTosalesFormat