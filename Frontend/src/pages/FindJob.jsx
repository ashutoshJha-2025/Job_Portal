import searchIcon from '../assets/searchIcon.svg'
import locationIcon from '../assets/locationIcon.svg'
import jobIcon from '../assets/jobIcon.svg'
import { useEffect, useState } from 'react'
import JobCard from '../components/JobCard.jsx'
import LottieIcon from '../components/LottieIcon.jsx'
import enterIcon from '../assets/enterIconAnimation.json'
import axios from 'axios'
import { showInfo } from '../components/ToastMessageBox.jsx'

const FindJob = () => {
    const defaultJobCards = [
        {
            _id: "24casmkcksdc41148108sc",
            color: '#FFE0CB',
            recruiterId: {
                _id: "rec123456",

                companyName: "Google",

                userId: {
                    _id: "user123456",
                    username: "john",
                    email: "john@gmail.com",
                },
            },

            title: "Software Engineer",
            description: "",
            location: "Bangalore",
            jobRequirements: ["JavaScript", "Node.js"],
            salary: 2500,
            jobType: "Full-time",
            status: "Closed",
            createdAt: "2023-05-21T10:00:00.000Z",
            updatedAt: "2023-05-21T10:00:00.000Z",
        },

        {
            _id: "3scdcdscdc1878s7wsww78",
            color: '#D5F6ED',
            recruiterId: {
                _id: "rec789456",

                companyName: "Microsoft",

                userId: {
                    _id: "user789456",
                    username: "mike",
                    email: "mike@gmail.com",
                },
            },

            title: "Product Manager",
            description: "",
            location: "Hyderabad",
            jobRequirements: ["Agile", "Leadership"],
            salary: 3000,
            jobType: "Part-time",
            status: "Closed",
            createdAt: "2023-05-22T10:00:00.000Z",
            updatedAt: "2023-05-22T10:00:00.000Z",
        },

        {
            _id: "4euiqiwoqijdxnc792q102",
            color: '#E2DBFA',
            recruiterId: {
                _id: "rec456123",

                companyName: "Apple",

                userId: {
                    _id: "user456123",
                    username: "appledev",
                    email: "apple@gmail.com",
                },
            },

            title: "Data Scientist",
            description: "",
            location: "Pune",
            jobRequirements: ["Python", "Machine Learning"],
            salary: 3500,
            jobType: "Full-time",
            status: "Closed",
            createdAt: "2023-05-23T10:00:00.000Z",
            updatedAt: "2023-05-23T10:00:00.000Z",
        },

        {
            _id: "5euiqi7480jdxnc792q102",
            color: '#ECEFF6',
            recruiterId: {
                _id: "rec852741",

                companyName: "Tesla",

                userId: {
                    _id: "user852741",
                    username: "elon",
                    email: "elon@tesla.com",
                },
            },

            title: "Autonomous Vehicle Engineer",
            description: "",
            location: "Delhi",
            jobRequirements: ["Python", "ROS"],
            salary: 8000,
            jobType: "Remote",
            status: "Closed",
            createdAt: "2024-06-05T10:00:00.000Z",
            updatedAt: "2024-06-05T10:00:00.000Z",
        },

        {
            _id: "6euiqi4585jdxnc792q102",
            color: '#E1F3FF',
            recruiterId: {
                _id: "rec963852",

                companyName: "SpaceX",

                userId: {
                    _id: "user963852",
                    username: "spacexuser",
                    email: "spacex@gmail.com",
                },
            },

            title: "Payload Specialist",
            description: "",
            location: "Chennai",
            jobRequirements: ["Physics", "Astronomy"],
            salary: 16000,
            jobType: "Part-time",
            status: "Closed",
            createdAt: "2025-12-12T10:00:00.000Z",
            updatedAt: "2025-12-12T10:00:00.000Z",
        }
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
            const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/job-post/get-all`, { withCredentials: true })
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
                <div className="w-full h-[15%] bg-[rgb(20,20,20)] flex items-center justify-around px-10 border-t border-gray-600 max-sm:px-2">
                    <div className='flex items-center gap-3 max-sm:gap-1 max-[450px]:hidden'>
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

                    <div className='h-[60%] border border-[#363636] max-[450px]:hidden' />

                    <div className='flex items-center gap-3 max-sm:hidden'>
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

                    <div className='h-[60%] border border-[#363636] max-sm:hidden' />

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

                    <div className="flex flex-col gap-3 items-center max-md:hidden">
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

                    <div className='h-[60%] border border-[#363636] max-md:hidden' />

                    <div onClick={() => showInfo('Feature available soon')}>
                        <LottieIcon animationData={enterIcon}  cursor='pointer' />
                    </div>
                </div>

                {/* job cards */}
                <div className='w-full h-[85%] flex flex-col  gap-5 py-5 px-10'>

                    <div className='flex sm:gap-5 max-sm:gap-3 h-10 items-center '>
                        <h1 className='text-[28px] font-bold text-black max-sm:text-[20px] '>Recommended jobs</h1>
                        <span className=' border border-gray-700 rounded-full text-md px-3 py-1 text-black font-bold'>{allPost.length + defaultJobCards.length}</span>
                    </div>

                    <div className='flex flex-wrap lg:gap-10 max-lg:gap-8 '>


                        {allPost.map((job, index) => (
                            <JobCard key={index} data={job} color={colors[index % colors.length]} />
                        ))}
                        {defaultJobCards.map((job, index) => (
                            <JobCard key={index} data={job} color={colors[index % colors.length]} />
                        ))}

                    </div>

                </div>
            </div>
        </>
    )
}

export default FindJob