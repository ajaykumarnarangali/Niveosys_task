import React, { useState, useEffect } from 'react'
import SelectInput from '../common/SelectInput'
import InputField from '../common/InputField'
import { fetchAllUnits } from '../../services/productService'
import { useForm } from '../../hooks/useForm'
import UnitLists from './UnitLists'
import { toast } from 'react-toastify'

function UnitForm({ addToArray, productUnits, removeFromArray }) {

    const [units, setUnits] = useState([]);
    const { formData: unit, handleChange, resetForm } = useForm({ unitId: '', price: '' });

    useEffect(() => {
        const getUnits = async () => {
            const data = await fetchAllUnits();
            setUnits(data);
        };
        getUnits();
    }, []);


    const handleUnitAdd = () => {
        if (!unit.unitId || !unit.price) {
            toast.warning('select unit and price');
            return;
        }
        addToArray('units', unit);
        resetForm();
    }


    return (
        <div className='flex gap-2 flex-col'>
            {
                productUnits.map((punit, ind) => {
                    return <UnitLists key={ind}
                        punit={punit}
                        units={units}
                        removeFromArray={removeFromArray} />
                })
            }
            <div className='flex flex-col md:flex-row justify-end gap-4'>
                <SelectInput
                    label={'Unit Name'}
                    name={'unitId'}
                    value={unit.unitId}
                    options={units}
                    placeholder={'Select unit'}
                    show={'unitName'}
                    align={'horizontal'}
                    onChange={handleChange}
                />
                <InputField
                    label={'Price'}
                    value={unit.price}
                    onChange={handleChange}
                    type='number'
                    name={'price'}
                    placeholder={'Enter Price of units'}
                    align='horizontal'
                    width={2}
                />
                <div className='my-1'>
                    <button type='button' key={'addBtn'} className='bg-headerColor px-4 py-1 text-white rounded'
                        onClick={handleUnitAdd}>
                        Add
                    </button>
                </div>
            </div>
        </div>
    )
}

export default React.memo(UnitForm)