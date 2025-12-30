import React from 'react'

function Header({ className }: { className: string }) {
    return (
        <div className={`h-18 border-b border-separator flex items-center justify-center ${className}`}>
            <p className='title em'>To-do List</p>
        </div>
    )
}

export default Header