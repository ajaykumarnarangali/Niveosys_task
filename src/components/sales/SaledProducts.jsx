import React, { useEffect, useState } from 'react'
import { useProduct } from '../../context/ProductContex'
import { combineSaleWithProduct } from '../../utils/handleSalesProductMapping'

function SaledProducts({ sale, handleDeleteItem }) {
    const { sproducts } = useProduct();
    const [product, setProduct] = useState(null);
    const [combinedSaleUnits, setCombinedSaleUnits] = useState([]);

    useEffect(() => {
        const result = sproducts.find((prod) => prod.productId === Number(sale.productId));
        setProduct(result || {});
    }, [sale, sproducts]);

    useEffect(() => {
        if (sale && product) {
            const combined = combineSaleWithProduct(sale, product);
            setCombinedSaleUnits(combined);
        }
    }, [sale, product])

    return (
        <div className='border p-5 border-black rounded'>
            <div className="flex justify-between items-center px-1 py-2">
                <h1 className="text-lg font-bold text-center flex-1">Saled Products</h1>
                <span className="text-red-600 text-sm cursor-pointer"
                    onClick={() => { handleDeleteItem('productId', product?.productId) }}>
                    <i className="fa-solid fa-xmark"></i>
                </span>
            </div>
            <div className='flex flex-col gap-2'>
                <div className='flex flex-col gap-2'>
                    <div className='flex gap-2'>
                        <label className='font-bold'>Product Name:</label>
                        {product?.productName}
                    </div>
                </div>
                <div className='flex flex-col gap-2'>
                    <div className='flex gap-2'>
                        <label className='font-bold'>Tax %:</label>
                        {sale?.taxPercentage}
                    </div>
                </div>
                <div className='flex flex-col gap-2'>
                    <div className='flex gap-2'>
                        <label className='font-bold'>Total Sale Price:</label>
                        {sale?.price}
                    </div>
                </div>
                <div>
                    <h1 className='font-bold text-sm underline my-1'>units</h1>
                    {
                        combinedSaleUnits.length > 0 &&
                        combinedSaleUnits.map((csale) => {
                            return <div className='flex gap-2 text-sm my-2' key={csale?.unitId}>
                                <div className='flex gap-2'>
                                    <label className='font-bold'>Unit Name:</label>
                                    {csale?.unitName}
                                </div>
                                <div className='flex gap-2'>
                                    <label className='font-bold'>Quantity:</label>
                                    {csale?.quantity}
                                </div>
                                <div className='flex gap-2'>
                                    <label className='font-bold'>Price:</label>
                                    {csale?.price}
                                </div>
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default SaledProducts