import React from 'react'

const Modes = ({ title, noClose, onConfirm }) => {
    return (
        <div className='w-screen h-screen fixed inset-0 bg-[#00000080] flex items-center justify-center z-50 p-4'>

            <div className='w-full max-w-sm sm:max-w-md bg-white rounded-2xl sm:rounded-3xl px-6 sm:px-10 py-8 sm:py-12 text-center shadow-lg'>

                {/* Title */}
                <p className='font-semibold text-lg sm:text-xl'>
                    {title}
                </p>

                {/* Buttons */}
                <div className='flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mt-8'>

                    {/* YES */}
                    <button
                        onClick={onConfirm}
                        className='w-full sm:w-auto px-8 sm:px-10 py-3 bg-[#EF3826] text-white rounded-lg hover:opacity-90 transition'
                    >
                        YES
                    </button>

                    {/* NO */}
                    <button
                        onClick={noClose}
                        className='w-full sm:w-auto px-8 sm:px-10 py-3 bg-[#4880FF] text-white rounded-lg hover:opacity-90 transition'
                    >
                        NO
                    </button>

                </div>

            </div>
        </div>
    )
}

export default Modes