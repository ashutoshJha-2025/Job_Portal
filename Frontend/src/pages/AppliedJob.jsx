import { useState, useEffect } from "react"
import axios from 'axios'

const AppliedJob = () => {
    const [appliedJobs, setAppliedJobs] = useState([])

    const getMyAppliedJobs = async () => {
        try {
            const result = await axios.get(`${import.meta.env.VITE_API_URL}/api/job-application/applied-jobs`, { withCredentials: true })
            setAppliedJobs(result?.data?.jobs)
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
    }
    useEffect(() => { getMyAppliedJobs() }, [])

    const STATUS_STYLES = {
        Applied: 'bg-blue-100 text-blue-700 border border-blue-200',
        Shortlisted: 'bg-amber-100 text-amber-700 border border-amber-200',
        Hired: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
        Rejected: 'bg-red-100 text-red-600 border border-red-200',
    }


    return (
        <>
            <div className="w-full h-full p-10 max-sm:px-2">

                {/* table of applied jobs */}
                <div className={`bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300 `}>
                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                        <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Applied Jobs</h2>
                        <span className="text-[#1b1b1b] font-medium flex items-center justify-center w-5 h-5 bg-emerald-400 rounded-full shadow">{appliedJobs.length || 0}</span>
                    </div>
                    <div className="px-6 py-4">
                        <div className="overflow-x-auto -mx-1">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-xs text-slate-800 uppercase tracking-wider border-b border-slate-200">
                                        <th className="text-left pb-2 font-semibold px-2">title</th>
                                        <th className="text-left pb-2 font-semibold px-2">Company</th>
                                        <th className="text-left pb-2 font-semibold px-2">Location</th>
                                        <th className="text-left pb-2 font-semibold px-2">Salary</th>
                                        <th className="text-left pb-2 font-semibold px-2">job type</th>
                                        <th className="text-left pb-2 font-semibold px-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {appliedJobs.map((job, i) => (
                                        <tr key={job.id || `${job._id}-${i}`} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/40'}`}>
                                            <td className="max-sm:text-xs py-3 px-2 font-medium text-slate-800">{job?.jobPostId?.title}</td>
                                            <td className="max-sm:text-xs py-3 px-2 text-slate-500">{job?.jobPostId?.recruiterId?.companyName}</td>
                                            <td className="py-3 px-2 text-slate-500">{job?.jobPostId?.location}</td>
                                            <td className="py-3 px-2 text-slate-500">{job?.jobPostId?.salary}</td>
                                            <td className="py-3 px-2 text-slate-500">{job?.jobPostId?.jobType}</td>
                                            <td className="py-3 px-2">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[job.status] || 'bg-slate-100 text-slate-600 border border-slate-200'}`}>{job?.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {(appliedJobs.length === 0) && <p className="text-center text-slate-400 text-sm py-6">No applications yet.</p>}
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default AppliedJob