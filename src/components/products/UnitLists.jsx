import React from 'react'
import SelectInput from '../common/SelectInput'
import InputField from '../common/InputField'

function UnitLists({ punit, units, removeFromArray }) {
    return (
        <div className='flex flex-col md:flex-row justify-end gap-4'>
            <SelectInput
                label={'Unit Name'}
                name={'unitId'}
                value={punit.unitId}
                options={units}
                placeholder={'Selected unit'}
                show={'unitName'}
                align={'horizontal'}
                disabled={true}

            />
            <InputField
                label={'Price'}
                value={punit.price}
                name={'price'}
                placeholder={'Enter Price of units'}
                align='horizontal'
                disabled={true}
                width={2}
            />
            <div className='my-1'>
                <button type='button' key={'addBtn'} className='bg-headerColor px-2 py-1 text-white rounded text-xs'
                    onClick={() => { removeFromArray('units', 'unitId', punit?.unitId) }}>
                    Remove
                </button>
            </div>
        </div>
    )
}

export default React.memo(UnitLists);