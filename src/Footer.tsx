import React from 'react'

function Footer({ className }: { className: string }) {
    return (
        <div className={`py-2 px-4 border-t border-separator ${className}`}>
            <p className='footnote text-right'>Footer</p>
        </div>
    )
}

export default Footer