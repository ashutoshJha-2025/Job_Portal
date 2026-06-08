import { useNavigate } from 'react-router-dom';


const JobCard = ({ data, color = '#E1F3FF' }) => {
    const navigate = useNavigate()
    const dateFormat = new Date(data.createdAt).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });


    return (
        <>
            <div className="w-70 h-80 border flex flex-col items-center p-2  border-[#8b8b8b] rounded-xl shadow-2xs hover:scale-101 transition-all duration-150 ease-out">

                <div className={`w-full h-[75%] rounded-xl relative flex flex-col p-4 gap-2`} style={{ backgroundColor: data?.color || color }}>
                    <div className="w-full flex items-center justify-between">
                        <span className="bg-white py-1.5 px-2.5 rounded-full text-sm font-medium">{dateFormat}</span>
                        <span className={`px-3.5 py-1.5 rounded-[20px] text-sm font-semibold border ${data.status === 'Open' ? "bg-[#C8F7DC] text-[#0F8A4B] border-[#8EE4AF]" : "bg-[#FFE0E0] text-[#C0392B] border-[#F5B7B1]"}`}>{data.status}</span>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <span className='text-[16px] max-[360px]:text-sm font-semibold'>{data?.recruiterId?.companyName || data?.companyName}</span>
                        <h1 className='text-2xl font-semibold max-[360px]:text-lg '>{data.title}</h1>
                    </div>
                    <div className='w-full flex flex-wrap gap-2' >
                        {data.jobRequirements.map((requirement, index) => (
                            <span key={index} className="border border-[#363636] py-1.5 px-2 rounded-full text-xs text-gray-900 font-medium">{requirement}</span>
                        ))}
                        <span className="border border-[#363636] py-1.5 px-2 rounded-full text-xs text-gray-900 font-medium">{data.jobType}</span>
                    </div>
                </div>

                <div className='w-full h-[25%] flex items-center justify-between px-4 max-[360px]:gap-2'>
                    <div className='flex flex-col'>
                        <h1 className='text-lg font-semibold max-[360px]:text-md'>₹{data.salary}/month</h1>
                        <span className='text-gray-500 text-md'>{data.location}</span>
                    </div>
                    <h1
                        onClick={() => navigate(`/jobcard-details/${data._id}`, { state: data })}
                        className='bg-black text-white font-medium text-md max-[360px]:text-sm rounded-full px-4 py-1.5 cursor-pointer'>Details</h1>
                </div>
            </div>
        </>
    )
}

export default JobCard