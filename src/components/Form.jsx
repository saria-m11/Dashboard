import { Link } from "react-router-dom"
import { useState } from "react"
import { PiCloudArrowUpThin } from "react-icons/pi"

const Form = ({ title, description, inputs, btn, formFooter, classNameForm, setData, setSubmit}) => {

    const [data, setLocalData] = useState({})

    const dataHundrle = (event) => {
        event.preventDefault()
        setData(data)
        setSubmit(true)
    }

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-[url(/assets/img/back-g-img.jpg)] bg-cover bg-center p-4">

            {/* Card */}
            <div className="w-full max-w-[498px] min-h-[550px] bg-white rounded-2xl px-5 sm:px-8 py-6 flex flex-col">

                <h1 className="text-center text-2xl sm:text-3xl font-bold text-primary">
                    {title}
                </h1>

                <p className="text-center text-primary font-semibold mb-6 text-sm sm:text-base">
                    {description}
                </p>

                <form onSubmit={dataHundrle} className="flex flex-col flex-1">

                    {/* Grid responsive */}
                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${classNameForm}`}>

                        {inputs?.map((input, index) => {

                            if (input.type === "file") {
                                return (
                                    <div key={index} className={`flex flex-col ${input?.classNameInput}`}>
                                        <label className="mb-2 text-sm font-medium">
                                            {input.label}
                                        </label>

                                        <label className="w-24 h-24 border-2 border-dashed border-[#4880FF4D] rounded-xl flex items-center justify-center cursor-pointer bg-[#F8F8FF] hover:bg-[#EEF4FF] transition overflow-hidden">

                                            {data[input.name] ? (
                                                <img
                                                    src={URL.createObjectURL(data[input.name])}
                                                    alt="preview"
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex flex-col items-center text-[#4880FF]">
                                                    <PiCloudArrowUpThin className="w-10 h-10 sm:w-12 sm:h-12" />
                                                </div>
                                            )}

                                            <input
                                                type="file"
                                                className="hidden"
                                                onChange={(event) =>
                                                    setLocalData(prev => ({
                                                        ...prev,
                                                        [input.name]: event.target.files[0]
                                                    }))
                                                }
                                            />
                                        </label>
                                    </div>
                                )
                            }

                            return (
                                <div key={index} className={`flex flex-col ${input?.classNameInput}`}>
                                    <label className="text-sm font-medium">
                                        {input.label}
                                    </label>

                                    <input
                                        type={input.type}
                                        placeholder={input?.placeholder}
                                        className="border border-[#D8D8D8] rounded-lg h-10 bg-[#F1F4F9] px-4 outline-none focus:ring-2 focus:ring-[#4880FF] text-sm sm:text-base"
                                        required
                                        onChange={(event) =>
                                            setLocalData(prev => ({
                                                ...prev,
                                                [input.name]: event.target.value
                                            }))
                                        }
                                    />
                                </div>
                            )
                        })}
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full mt-6 rounded-lg bg-[#4880FF] h-11 text-white text-base sm:text-lg font-semibold cursor-pointer hover:scale-105 transition"
                    >
                        {btn}
                    </button>
                </form>

                {/* Footer */}
                <b className="text-center text-primary font-semibold mt-5 text-sm sm:text-base">
                    {formFooter?.content}{" "}
                    <Link className="text-[#5A8CFF]" to={formFooter?.url}>
                        {formFooter?.linkContent}
                    </Link>
                </b>

            </div>
        </div>
    )
}

export default Form