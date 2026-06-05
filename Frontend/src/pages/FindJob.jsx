import searchIcon from '../assets/searchIcon.svg'
import locationIcon from '../assets/locationIcon.svg'
import jobIcon from '../assets/jobIcon.svg'
import { useEffect, useState } from 'react'
import JobCard from '../components/JobCard.jsx'
import LottieIcon from '../components/LottieIcon.jsx'
import enterIcon from '../assets/enterIconAnimation.json'
import axios from 'axios'

const FindJob = () => {
    const defaultJobCards = [
        { createdAt: '20 May, 2023', companyName: 'Amazon', title: 'Senior UI/UX Designer', jobRequirements: ['React', 'Figma'], salary: '1800', location: 'Mumbai', color: '#FFE0CB', status: 'Open', jobType: 'Intern' },
        { createdAt: '21 May, 2023', companyName: 'Google', title: 'Software Engineer', jobRequirements: ['JavaScript', 'Node.js'], salary: '2500', location: 'Bangalore', color: '#D5F6ED', status: 'Open', jobType: 'Full-time' },
        { createdAt: '22 May, 2023', companyName: 'Microsoft', title: 'Product Manager', jobRequirements: ['Agile', 'Leadership'], salary: '3000', location: 'Hyderabad', color: '#E2DBFA', status: 'Open', jobType: 'Part-time' },
        { createdAt: '23 May, 2023', companyName: 'Apple', title: 'Data Scientist', jobRequirements: ['Python', 'Machine Learning'], salary: '3500', location: 'Pune', color: '#ECEFF6', status: 'Open', jobType: 'Full-time' },
    ]
    const colors = ['#FFE0CB', '#D5F6ED', '#E2DBFA', '#ECEFF6', '#E1F3FF', '#FAE2F2']
    const [allPost, setAllPost] = useState([])
    const [formData, setFormData] = useState({
        title: '',
        location: '',
        jobType: '',
        salary: 18000
    })

    const getPosts = async () => {
        try {
            const result = await axios.get('http://localhost:5000/api/job-post/get-all', { withCredentials: true })
            setAllPost(result?.data?.allJobPost)
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
    }
    useEffect(() => { getPosts() }, [])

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
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div className='flex items-center'>
                        <div className='w-8 h-8 rounded-full border-2 border-[#363636] overflow-hidden flex items-center justify-center'>
                            <img src={jobIcon} alt="job-icon" className='w-5' />
                        </div>

                        <select
                            value={formData.jobType}
                            onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                            name="job-type" id="job-type" className='font-medium w-30 text-[#C3C9D5] outline-none placeholder:text-[#C3C9D5] cursor-pointer focus:outline-none'>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="" disabled={true}>Job type</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="Full-Time">Full time</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="Part-Time">Part time</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="Remote">Remote</option>
                            <option className='bg-[#141414] text-[#C3C9D5] text-center font-medium' value="Internship">Internship</option>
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
                                value={formData.salary}
                                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                                className="w-[80%] cursor-pointer accent-sky-400"
                            />
                            <input type="text"
                                value={formData.salary}
                                disabled={true}
                                className='w-15 h-8 border border-gray-400 outline-none rounded-md text-white text-center'
                            />
                        </div>
                    </div>

                    <div className='h-[60%] border border-[#363636]' />

                    <div onClick={() => getWithFilters()}>
                        <LottieIcon animationData={enterIcon} className='pointer' />
                    </div>
                </div>

                {/* job cards */}
                <div className='w-full h-[85%] flex flex-col  gap-5 py-5 px-10'>

                    <div className='flex gap-5 h-10 items-center '>
                        <h1 className='text-[28px] font-bold text-black'>Recommended jobs</h1>
                        <span className=' border border-gray-700 rounded-full text-md px-3 py-1 text-black font-bold'>{allPost.length + 4}</span>
                    </div>

                    <div className='flex flex-wrap gap-10'>
                        {defaultJobCards.map((job, index) => (
                            <JobCard key={index} data={job} color={colors[Math.floor(Math.random() * colors.length)]} />
                        ))}

                        {allPost.map((job, index) => (
                            <JobCard key={index} data={job} color={colors[Math.floor(Math.random() * colors.length)]} />
                        ))}

                    </div>

                </div>
            </div>
        </>
    )
}

export default FindJob