import React from 'react'

const getNestedValue = (obj, path) =>
    path.split('.').reduce((acc, key) => acc?.[key], obj);

function SelectInput({ label, name, value, onChange, options = [], disabled = false,
    show = '', align = '', placeholder = "Select an option" }) {
    return (
        <div className={` ${align === 'horizontal' ? 'md:flex md:gap-2 md:items-center' : ''}`}>
            {label && <label className="block mb-1 font-medium text-nowrap">{label}:</label>}
            <select name={name} value={value} onChange={onChange} className="border border-slate-300 outline-none py-2 px-5 w-full rounded"
                disabled={disabled}>
                <option value="">{placeholder}</option>
                {options?.map((opt, ind) => (
                    <option key={ind} value={opt[name]}>
                        {getNestedValue(opt, show)}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default React.memo(SelectInput)