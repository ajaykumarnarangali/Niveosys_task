import { useProduct } from '../../context/ProductContex';
import ProductCard from './ProductCard';

function ProductList() {

    const { products, loading } = useProduct();

    if (loading) {
        return <div>Loading....</div>
    }

    return (
        <div>
            <h1 className='text-lg font-bold p-3'>Product List</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-5 p-3'>
                {products.length > 0 &&
                    products.map((product, ind) => (
                        <ProductCard key={ind} product={product} />
                    ))}
            </div>
        </div>
    )
}

export default ProductList