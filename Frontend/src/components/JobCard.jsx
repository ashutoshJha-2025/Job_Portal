import bookmarkIcon from '../assets/bookmarkIcon.svg'

const JobCard = ({ date = '20 May, 2023', companyName = 'Amazon', jobTitle = 'Senior UI/UX Designer', jobRequirements = ['Part time', 'React', 'Backend'], salary = '1800', location = 'Mumbai', color = '#FFE0CB' }) => {
    
    return (
        <>
            <div className="w-70 h-80 border flex flex-col items-center p-2  border-[#8b8b8b] rounded-xl shadow-2xs hover:scale-101 transition-all duration-150 ease-out">

                <div className={`w-full h-[75%] rounded-xl relative flex flex-col p-4 gap-2`} style={{ backgroundColor: color }}>
                    <div className="w-full flex items-center justify-between">
                        <span className="bg-white py-1.5 px-2.5 rounded-full text-sm font-medium">{date}</span>
                        <div className='w-8 h-8 rounded-full bg-white cursor-pointer overflow-hidden flex items-center justify-center'>
                            <img src={bookmarkIcon} alt="save-icon" className='w-5' />
                        </div>
                    </div>
                    <div className="w-full flex flex-col items-start">
                        <span className='text-[16px] font-semibold'>{companyName}</span>
                        <h1 className='text-2xl font-semibold '>{jobTitle}</h1>
                    </div>
                    <div className='w-full flex flex-wrap gap-2' >
                        {jobRequirements.map((requirement, index) => (
                            <span key={index} className="border border-[#363636] py-1.5 px-2 rounded-full text-xs text-gray-900 font-medium">{requirement}</span>
                        ))}
                    </div>
                </div>

                <div className='w-full h-[25%] flex items-center justify-between px-4'>
                    <div className='flex flex-col'>
                        <h1 className='text-lg font-semibold'>₹{salary}/month</h1>
                        <span className='text-gray-500 text-md'>{location}</span>
                    </div>
                    <h1 className='bg-black text-white font-medium text-md rounded-full px-4 py-1.5 cursor-pointer'>Details</h1>
                </div>
            </div>
        </>
    )
}

export default JobCard