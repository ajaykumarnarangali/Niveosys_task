import React, { useState } from 'react';
import SelectInput from '../common/SelectInput'

const ProductCard = ({ product }) => {

    const [selectedPrice, setSelectedPrice] = useState(
        product.units.length > 0 ? product.units[0].price : 0
    );

    const handleUnitChange = (event) => {
        const { value } = event.target;
        if (!value) {
            setSelectedPrice(0);
        } else {
            setSelectedPrice(value);
        }
    };

    return (
        <div className="bg-white rounded border p-5">
            <div className='flex gap-3 flex-col'>
                <div className="text-center">
                    <div className="h-40 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-500">
                        Product Image
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{product.productName}</h3>
                    <p className="text-black text-sm mt-1">{product.productCode}</p>
                </div>
                <p className="text-black text-sm">{product.productDescription}</p>
                <SelectInput
                    label={'Select Input'}
                    options={product?.units}
                    show={'unit.unitName'}
                    onChange={handleUnitChange}
                    value={selectedPrice}
                    name={'price'}
                />
                <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Price:</span>
                    <span className="text-xl font-extrabold text-headerColor">${selectedPrice}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;