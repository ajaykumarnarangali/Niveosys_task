import React from 'react'

function Header() {
    return (
        <div className='bg-headerColor text-white h-20 flex items-center px-5 justify-between'>
            <h1 className='font-bold text-lg'>Product Cart</h1>
            <span className='text-lg'>
                <i className="fa-solid fa-bars"></i>
            </span>
        </div>
    )
}

export default Header