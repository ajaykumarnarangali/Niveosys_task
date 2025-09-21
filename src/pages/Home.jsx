import Header from '../components/common/Header'
import NavButton from '../components/common/NavButton'
import ProductList from '../components/products/ProductList'

function Home() {
    return (
        <div>
            <Header />
            <div className='p-3 flex justify-end'>
                <div className='flex gap-2'>
                    <NavButton path={'/add-product'} title={'Add Product'} />
                    <NavButton path={'/add-sales'} title={'Add Sales'} />
                </div>
            </div>
            <ProductList />
        </div>
    )
}

export default Home