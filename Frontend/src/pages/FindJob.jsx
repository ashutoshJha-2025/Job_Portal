import searchIcon from '../assets/searchIcon.svg'
import locationIcon from '../assets/locationIcon.svg'
import jobIcon from '../assets/jobIcon.svg'
import { useState } from 'react'
import JobCard from '../components/JobCard.jsx'
import LottieIcon from '../components/LottieIcon.jsx'
import enterIcon from '../assets/enterIconAnimation.json'

const FindJob = () => {
    const [salary, setSalary] = useState(18000)
    const defaultJobCards = [
        { date: '20 May, 2023', companyName: 'Amazon', jobTitle: 'Senior UI/UX Designer', jobRequirements: ['Part time', 'React', 'Figma'], salary: '1800', location: 'Mumbai', color: '#FFE0CB' },
        { date: '21 May, 2023', companyName: 'Google', jobTitle: 'Software Engineer', jobRequirements: ['Full time', 'JavaScript', 'Node.js'], salary: '2500', location: 'Bangalore', color: '#D5F6ED' },
        { date: '22 May, 2023', companyName: 'Microsoft', jobTitle: 'Product Manager', jobRequirements: ['Part time', 'Agile', 'Leadership'], salary: '3000', location: 'Hyderabad', color: '#E2DBFA' },
        { date: '23 May, 2023', companyName: 'Apple', jobTitle: 'Data Scientist', jobRequirements: ['Full time', 'Python', 'Machine Learning'], salary: '3500', location: 'Pune', color: '#ECEFF6' },
    ]
    const colors = ['#FFE0CB', '#D5F6ED', '#E2DBFA', '#ECEFF6', '#E1F3FF', '#FAE2F2']

    return (
        <>
            <div id="find-job-page" className="w-full h-full">

                {/* filters */}
                <div className="w-full h-[15%] bg-[rgb(20,20,20)] flex items-center justify-around px-10 border-t border-gray-600">
                    <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-full border-2 border-[#363636] overflow-hidden flex items-center justify-center'>
                            <img src={searchIcon} alt="search-icon" className='w-5' />
                        </div>
                        <input type="text"
                            placeholder='Search jobs...'
                            className='font-medium w-40 text-[#C3C9D5] outline-none placeholder:text-[#C3C9D5]'
                        />
                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-full border-2 border-[#363636] overflow-hidden flex items-center justify-center'>
                            <img src={locationIcon} alt="location-icon" className='w-5' />
                        </div>
                        <input type="text"
                            placeholder='Work location'
                            className='font-medium w-40 text-[#C3C9D5] outline-none placeholder:text-[#C3C9D5]'
                        />
                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div className='flex items-center'>
                        <div className='w-8 h-8 rounded-full border-2 border-[#363636] overflow-hidden flex items-center justify-center'>
                            <img src={jobIcon} alt="job-icon" className='w-5' />
                        </div>

                        <select name="job-type" defaultValue="" id="job-type" className='font-medium w-30 text-[#C3C9D5] outline-none placeholder:text-[#C3C9D5] cursor-pointer focus:outline-none'>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="" disabled={true}>Job type</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="fulltime">Full time</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="parttime">Part time</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="remote">Remote</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="internship">Internship</option>
                        </select>

                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div className="flex flex-col gap-3 items-center">
                        <div className="flex items-center justify-between gap-4">
                            <label
                                htmlFor="salary-range"
                                className="font-medium text-[#C3C9D5]"
                            >
                                Salary range
                            </label>

                            <span className="text-white font-semibold text-md">
                                ₹1000 - ₹50,000
                            </span>
                        </div>

                        <div className="w-full flex gap-4">
                            <input
                                id="salary-range"
                                type="range"
                                min={1000}
                                max={50000}
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                                className="w-[80%] cursor-pointer accent-sky-400"
                            />
                            <input type="text"
                                value={salary}
                                disabled={true}
                                className='w-15 h-8 border border-gray-400 outline-none rounded-md text-white text-center'
                            />
                        </div>
                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div>
                        <LottieIcon animationData={enterIcon} className='pointer' />
                    </div>
                </div>

                {/* job cards */}
                <div className='w-full h-[85%] flex flex-col  gap-5 py-5 px-10'>

                    <div className='flex gap-5 h-10 items-center '>
                        <h1 className='text-[28px] font-bold text-black'>Recommended jobs</h1>
                        <span className=' border border-gray-700 rounded-full text-md px-3 py-1 text-black font-bold'>4</span>
                    </div>

                    <div className='flex flex-wrap gap-10'>
                        {defaultJobCards.map((job, index) => (
                            <JobCard key={index} {...job} />
                        ))}
                    </div>

                </div>
            </div>
        </>
    )
}

export default FindJob