import { useState, useEffect } from "react"
import { showSuccess, showError } from "../components/ToastMessageBox.jsx"
import axios from 'axios'
import JobCard from '../components/JobCard.jsx'

const MyPosts = () => {
    const [creatingPost, setCreatingPost] = useState(false)
    const [skill, setSkill] = useState('')
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        salary: '',
        jobType: '',
        jobRequirements: []
    })
    const [getMyPost, setGetMyPost] = useState([])
    const colors = ['#FFE0CB', '#D5F6ED', '#E2DBFA', '#ECEFF6', '#E1F3FF', '#FAE2F2']

    function resetFormData() {
        setFormData({
            title: '',
            description: '',
            location: '',
            salary: '',
            jobType: '',
            jobRequirements: []
        })
    }

    const saveProfile = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/job-post/create`, formData, {
                withCredentials: true,
            })
            showSuccess(response?.data?.message)
            resetFormData()
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || error.message || 'Invalid credentials')
        }
    }

    const getPosts = async () => {
        try {
            const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/job-post/get-my`, { withCredentials: true })
            setGetMyPost(result?.data?.allMyJobPost)
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
    }
    useEffect(() => { getPosts() }, [])

    return (
        <>
            <div id="myPost-page" className="w-full h-full relative flex flex-col gap-5">

                {/* button */}
                <div className="w-full  flex items-center justify-end">
                    <button onClick={() => setCreatingPost(true)} className="mr-10 mt-4 px-4 py-2 cursor-pointer rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-800 transition-all">Create Post</button>
                </div>

                {getMyPost && getMyPost.length !== 0 ? (
                    <div className="flex flex-wrap lg:gap-10 max-lg:gap-8 px-10">
                        {getMyPost.map((job, index) => (
                            <JobCard key={index} data={job} color={colors[Math.floor(Math.random() * colors.length)]} />
                        ))}
                    </div>
                ) : (
                    <p className="text-3xl font-semibold text-black">No posts created yet !</p>
                )}

                {/* creating job post  page */}
                {creatingPost ? (
                    <div className='w-screen h-screen backdrop-blur-xs bg-black/50 fixed top-0 left-0 z-50 flex items-center justify-center p-4'>
                        <div className='max-w-2xl bg-[#ecf0ec] rounded-2xl border border-gray-500 shadow-sm p-6 w-full flex flex-col gap-5 max-[450px]:px-2'>

                            {/* buttons */}
                            <div className="w-full flex justify-between items-center px-2">
                                <h1 className='text-lg font-medium max-sm:text-sm'>Create Job Post</h1>
                                <div className=' flex items-center justify-around gap-4 max-sm:gap-1'>
                                    <button
                                        onClick={() => (
                                            setCreatingPost(false),
                                            resetFormData()
                                        )}
                                        className="text-yellow-600 font-medium text-sm cursor-pointer px-4 py-2 rounded-xl bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 transition-all">Cancel</button>
                                    <button
                                        onClick={() => (
                                            saveProfile(),
                                            setTimeout(() => (
                                                setCreatingPost(false)
                                            ), 1000))}
                                        className="px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-indigo-600 bg-indigo-100 hover:bg-indigo-200 border border-indigo-300 transition-all">Save</button>
                                </div>
                            </div>

                            {/* editing info */}
                            <div className="w-full py-4 px-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col gap-4 max-[450px]:px-4">

                                {/* title */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                        Job Title
                                        <span className="text-emerald-400">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Senior Product Designer"
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-600 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-150 focus:ring-2 focus:ring-emerald-500/20"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                {/* description */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                        Job Description
                                        <span className="text-emerald-400">*</span>
                                    </label>
                                    <textarea
                                        rows={3}
                                        placeholder="Describe the role, responsibilities, and what makes it exciting…"
                                        className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-600 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-150 focus:ring-2 focus:ring-emerald-500/20"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                    <p className="text-right text-xs text-slate-600 mt-1">0 chars</p>
                                </div>

                                {/* location OR salary */}
                                <div className="w-full flex  items-center justify-between gap-5">

                                    <div className="w-[50%] flex flex-col gap-2">
                                        <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                            Job Location
                                            <span className="text-emerald-400">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Mumbai"
                                            className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-600 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-150 focus:ring-2 focus:ring-emerald-500/20"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>

                                    <div className="w-[50%] flex flex-col gap-2">
                                        <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                            Salary
                                            <span className="text-emerald-400">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="e.g. 10,000 /month"
                                            className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-600 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-150 focus:ring-2 focus:ring-emerald-500/20"
                                            value={formData.salary}
                                            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                                        />
                                    </div>

                                </div>

                                {/* requirements OR job type */}
                                <div className="w-full flex max-[450px]:flex-col items-center justify-between gap-5">

                                    <div className="w-[50%] max-[450px]:w-full flex flex-col gap-2">
                                        <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                            Job Requirements
                                            <span className="text-emerald-400">*</span>
                                        </label>

                                        <div className=" flex gap-2">
                                            <input
                                                className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-600 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-150 focus:ring-2 focus:ring-emerald-500/20"
                                                placeholder="Add skill…"
                                                value={skill}
                                                onChange={(e) => setSkill(e.target.value)}
                                            />
                                            <button
                                                onClick={() => (
                                                    formData.jobRequirements.push(skill),
                                                    setSkill('')
                                                )}
                                                className="px-3 py-2 rounded-xl cursor-pointer bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition-all shadow-sm"
                                            >+</button>

                                        </div>

                                        <div className="p-2">
                                            <div className="flex flex-wrap gap-2">
                                                {formData.jobRequirements.map((skill) => (
                                                    <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100 transition-all hover:bg-indigo-100">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-[50%] max-[450px]:w-full flex flex-col gap-2">
                                        <label className="text-sm font-bold uppercase text-slate-400 flex gap-1">
                                            Job Type
                                            <span className="text-emerald-400">*</span>
                                        </label>

                                        <div className="flex items-center justify-between w-full flex-wrap">
                                            <div className="flex gap-1 items-center">
                                                <input
                                                    type="radio"
                                                    name="job-type"
                                                    value="Full-Time"
                                                    id="Full-Time"
                                                    defaultChecked
                                                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                                />
                                                <label htmlFor="Full-Time" className="text-white font-normal text-sm cursor-pointer">Full Time</label>
                                            </div>
                                            <div className="flex gap-1 items-center">
                                                <input
                                                    type="radio"
                                                    name="job-type"
                                                    value="Part-Time"
                                                    id="Part-Time"
                                                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                                />
                                                <label htmlFor="Part-Time" className="text-white font-normal text-sm cursor-pointer">Part Time</label>
                                            </div>
                                            <div className="flex gap-1 items-center">
                                                <input
                                                    type="radio"
                                                    name="job-type"
                                                    value="Remote"
                                                    id="Remote"
                                                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                                />
                                                <label htmlFor="Remote" className="text-white font-normal text-sm cursor-pointer">Remote</label>
                                            </div>
                                            <div className="flex gap-1 items-center">
                                                <input
                                                    type="radio"
                                                    name="job-type"
                                                    value="Internship"
                                                    id="Internship"
                                                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                                />
                                                <label htmlFor="Internship" className="text-white font-normal text-sm cursor-pointer">Internship</label>
                                            </div>
                                        </div>


                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                ) : ('')
                }
            </div>
        </>
    )
}

export default MyPosts