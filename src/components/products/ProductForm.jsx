import { useCallback, useState } from 'react'
import FormContainer from '../common/FormContainer'
import InputField from '../common/InputField'
import SubmitButton from '../common/SubmitButton';
import UnitForm from './UnitForm';
import { useForm } from '../../hooks/useForm';
import { validateProductPayLoad } from '../../utils/validatePayLoad'
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { addProduct } from '../../services/productService'
import { useProduct } from '../../context/ProductContex';

function ProductForm() {

    const { formData, handleChange, addToArray, removeFromArray } = useForm({
        productName: '',
        productCode: '',
        productDescription: '',
        units: []
    });
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const { fetchProducts } = useProduct()

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        if (!validateProductPayLoad(formData)) {
            toast.warning('enter all the details');
            return;
        }
        setLoading(true);
        try {
            const results = await addProduct(formData);
            console.log('product added:', results);
            toast.success('Product added successfully!');
            fetchProducts();
            navigate('/');
        } catch (err) {
            console.error(err);
            toast.error('Error submitting Products');
        } finally {
            setLoading(false);
        }
    }, [formData]);

    return (
        <div className='w-full min-h-screen flex items-center justify-center bg-transparent px-2 lg:px-0 relative'>
            <Link to={'/'} className='text-black font-bold absolute top-4 left-4'>
                Home
            </Link>
            <FormContainer title={'Add product'}
                onSubmit={handleSubmit}>
                <div className='flex flex-col gap-4'>
                    <InputField
                        label={'Product Name'}
                        value={formData.productName}
                        onChange={handleChange}
                        name={'productName'}
                        placeholder={'Enter Product Name'}
                        align='horizontal'
                    />
                    <InputField
                        label={'Product Code'}
                        value={formData.productCode}
                        onChange={handleChange}
                        name={'productCode'}
                        placeholder={'Enter Product Code'}
                        align='horizontal'
                    />
                    <InputField
                        label={'Product Description'}
                        value={formData.productDescription}
                        onChange={handleChange}
                        name={'productDescription'}
                        placeholder={'Enter Product Description'}
                        align='horizontal'
                        area={true}
                    />
                </div>
                <div className='flex flex-col gap-2'>
                    <h1 className='text-sm text-start font-bold my-2'>Add units</h1>
                    <UnitForm
                        addToArray={addToArray}
                        productUnits={formData?.units}
                        removeFromArray={removeFromArray} />
                </div>
                <div className='flex justify-start'>
                    <SubmitButton
                        label={loading ? 'Adding...' : 'Add Product'}
                    />
                </div>
            </FormContainer>
        </div>
    )
}

export default ProductForm