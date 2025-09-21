import ProductSales from './ProductSales';
import SaledProducts from './SaledProducts';
import { useForm } from '../../hooks/useForm';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { addMultipleSales } from '../../services/salesService'
import { Link, useNavigate } from 'react-router-dom';

function SalesForm() {

  const { formData: sales, handleAddItems, handleDeleteItem } = useForm([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmitSales = async () => {
    if (sales.length == 0) {
      toast.warning('enter atleast one product to sales')
      return;
    }
    setLoading(true);
    try {
      const results = await addMultipleSales(sales, 300);
      console.log('All sales submitted:', results);
      toast.success('Sales added successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      toast.error('Error submitting sales');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full min-h-screen p-5 flex flex-col gap-4 relative'>
      <Link to={'/'} className='text-black font-bold absolute top-4 left-4'>
        Home
      </Link>
      <h1 className='text-center text-lg font-bold'>Sales Page</h1>
      <div className='grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-2'>
        {
          sales.length > 0 &&
          sales.map((sale, ind) => {
            return <SaledProducts key={ind}
              sale={sale}
              handleDeleteItem={handleDeleteItem}
            />
          })
        }
        <ProductSales
          handleAddItems={handleAddItems}
        />
      </div>
      <div>
        <button className='bg-headerColor py-2 px-3 rounded text-white'
          onClick={handleSubmitSales}>
          {
            loading ? 'Adding...' : 'Add sales'
          }
        </button>
      </div>
    </div>
  )
}

export default SalesForm