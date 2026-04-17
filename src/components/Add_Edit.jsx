import React from 'react'
import { PiCloudArrowUpThin } from 'react-icons/pi'

const Add_Edit = ({
    title,
    inputs,
    handleChange,
    handleSubmit,
    data
}) => {
    return (
        <div className='bg-[#F5F6FA] p-4 sm:p-6 lg:p-8'>
            <h1 className='text-2xl sm:text-3xl font-bold mb-4'>
                {title}
            </h1>

            {/* Layout responsive: عمودي في الموبايل + أفقي في الشاشات الكبيرة */}
            <div className='flex flex-col lg:flex-row gap-6 lg:gap-10'>

                {/* الفورم */}
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full"
                >
                    {inputs.map((input, i) => (
                        <div key={i} className="col-span-1 sm:col-span-2 lg:col-span-4">
                            <label className='block mb-1 text-sm font-medium'>
                                {input.label}
                            </label>

                            <input
                                name={input.name}
                                type={input.type}
                                value={data[input.name] || ""}
                                onChange={handleChange}
                                className="border rounded h-10 w-full px-3 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer "
                                required
                            />
                        </div>
                    ))}

                    <button
                        className="bg-blue-500 text-white px-6 py-2 rounded w-full sm:w-auto lg:col-span-4 cursor-pointer hover:scale-105 transition"
                    >
                        Save
                    </button>
                </form>

                {/* رفع الصورة + Preview */}
                <div className="w-full lg:w-72 flex flex-col items-center justify-center">

                    <label
                        htmlFor="image-upload"
                        className="border-2 border-dashed w-full max-w-xs sm:max-w-sm lg:w-72 h-48 sm:h-56 lg:h-60 flex items-center justify-center cursor-pointer rounded overflow-hidden"
                    >
                        {data.preview ? (
                            <img
                                src={data.preview}
                                alt="preview"
                                className="w-full h-full object-contain"
                            />
                        ) : (
                            <PiCloudArrowUpThin className="w-20 h-20 sm:w-24 sm:h-24 text-[#4880FF]" />
                        )}

                        <input
                            id="image-upload"
                            type="file"
                            name="image"
                            onChange={handleChange}
                            className="hidden"
                        />
                    </label>

                </div>

            </div>
        </div>
    )
}

export default Add_Edit