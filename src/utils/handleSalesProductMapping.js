export const handlesaleproductMapping = (product) => {
  if (!product) return {};

  const initMap = {};
  product.units.forEach((u) => {
    initMap[u?.productUnitId] = {
      quantity: 0,
      price: u?.price,
    };
  });

  return initMap;
};


export const updateSaleUnitsMap = (saleUnitsMap, punitId, quantity) => ({
  ...saleUnitsMap,
  [punitId]: { ...saleUnitsMap[punitId], quantity }
});

export const calculateTotalPrice = (saleUnitsMap) => {
  return Object.values(saleUnitsMap).reduce((acc, unit) => {
    return acc + (unit.price || 0) * (unit.quantity || 0);
  }, 0);
};

export const combineSaleWithProduct = (sale, product) => {
  return sale.saleUnits.map(su => {
    const unitDetails = product.units.find(u => u.productUnitId === su.productUnitId);
    if (!unitDetails) return null;

    return {
      productUnitId: su.productUnitId,
      unitName: unitDetails.unitName,
      quantity: su.quantity,
      price: unitDetails.price
    };
  }).filter(Boolean);
}

