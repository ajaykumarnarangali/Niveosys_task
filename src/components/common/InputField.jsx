import React from "react";

function InputField({ label, name, type = "text", value, onChange, disabled = false,
    placeholder = '', align = '', area = false, row = 4, width = 48 }) {
    return (
        <div className={` ${align === 'horizontal' ? 'md:flex md:gap-2 md:items-center' : ''}
                          ${area ? 'md:!items-start' : ''}`}>
            {label && <label className={`block mb-1 font-medium text-nowrap w-${width}`}>{label}:</label>}
            {area ?
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    rows={row}
                    disabled={disabled}
                    className={`border rounded px-3 py-2 w-full resize-none outline-none`}
                />
                :
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    className="w-full border rounded px-3 py-2"
                />
            }
        </div>
    )
}

export default React.memo(InputField);