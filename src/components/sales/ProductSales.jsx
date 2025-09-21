import InputField from '../common/InputField'
import SelectInput from '../common/SelectInput'
import FormContainer from '../common/FormContainer'
import SubmitButton from '../common/SubmitButton'
import { useProduct } from '../../context/ProductContex'
import { useForm } from '../../hooks/useForm';
import { useEffect, useState } from 'react';
import { validateSalesPayLoad } from '../../utils/validatePayLoad'
import {
  handlesaleproductMapping,
  updateSaleUnitsMap,
  calculateTotalPrice
} from '../../utils/handleSalesProductMapping'
import { toast } from 'react-toastify'

function ProductSales({ handleAddItems }) {
  const { sproducts } = useProduct();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [saleUnitsMap, setSaleUnitsMap] = useState({});

  const { formData: salesData, handleChange, resetForm } = useForm({
    "productId": '',
    "saleUnits": [
    ],
    "price": 0,
    "taxPercentage": 0
  });

  const handleSelectedProduct = (e) => {
    const { value } = e.target;
    handleChange(e);
    setSelectedProduct((prev) => {
      return sproducts.find((prod) => prod.productId == value);
    })
  }

  useEffect(() => {
    if (!selectedProduct) {
      return;
    }
    handleChange({ target: { name: 'taxPercentage', value: 0 } });
    handleChange({ target: { name: 'price', value: 0 } });
    const result = handlesaleproductMapping(selectedProduct);
    setSaleUnitsMap(result);
    const salesUnits = selectedProduct.units.map((unit) => {
      return { productUnitId: unit?.productUnitId, quantity: 0 }
    })
    handleChange({ target: { name: 'saleUnits', value: salesUnits } });
  }, [selectedProduct]);

  const handleQuantityChange = (e, punitId) => {
    const { value } = e.target;
    const newSalesUnitMap = updateSaleUnitsMap(saleUnitsMap, punitId, value);
    setSaleUnitsMap(newSalesUnitMap);
    const updatedSaleUnits = Object.entries(newSalesUnitMap).map(([id, obj]) => ({
      productUnitId: Number(id),
      quantity: obj.quantity,
    }));
    handleChange({ target: { name: 'saleUnits', value: updatedSaleUnits } });
    const totalPrice = calculateTotalPrice(newSalesUnitMap);
    const taxPercentage = salesData.taxPercentage || 0;
    const priceWithTax = totalPrice + (totalPrice * taxPercentage) / 100;
    handleChange({ target: { name: 'price', value: priceWithTax } });
  }

  const handleAddProductToSales = (e) => {
    e.preventDefault();
    if (!validateSalesPayLoad(salesData)) {
      toast.warning('enter all the fields');
      return;
    }
    handleAddItems(salesData);
    resetForm();
    setSelectedProduct(null);
  }

  return (
    <div>
      <FormContainer
        title={'Add Product Sales'}
        onSubmit={handleAddProductToSales}
      >
        <SelectInput
          label={'Select Product'}
          options={sproducts}
          value={salesData.productId}
          name={'productId'}
          show={'productName'}
          onChange={handleSelectedProduct}
        />
        <div>
          <InputField
            label={'Tax Percentage'}
            type='number'
            align='horizontal'
            value={salesData?.taxPercentage}
            name={'taxPercentage'}
            onChange={handleChange}
          />
        </div>
        <div className='flex flex-col gap-3'>
          {
            selectedProduct &&
            selectedProduct?.units?.map((u, ind) => {
              return <div className='flex gap-4 items-center justify-between' key={ind}>
                <div className='flex gap-2 items-center'>
                  <label className='text-sm font-semibold'>Unit Name:</label>
                  <h1 className='text-sm'>{u.unitName}</h1>
                </div>
                <InputField
                  value={saleUnitsMap[u.productUnitId]?.quantity ?? ''}
                  label={'Quantity'}
                  align='horizontal'
                  type='number'
                  width={10}
                  onChange={(e) => handleQuantityChange(e, u.productUnitId)}
                />
              </div>
            })
          }
        </div>
        {selectedProduct &&
          <div>
            <InputField
              label={'Price'}
              name={'price'}
              value={salesData?.price}
              onChange={handleChange}
              type='number'
              align='horizontal'
            />
          </div>
        }
        <div className='flex justify-end'>
          <SubmitButton
            label='Add' />
        </div>
      </FormContainer>
    </div>
  )
}

export default ProductSales