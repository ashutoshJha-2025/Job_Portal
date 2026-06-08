import { useLocation, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { showError, showSuccess } from '../components/ToastMessageBox.jsx'
import axios from 'axios'
import { useUserContext } from "../context/UserContext.jsx"

const JobCardDetail = () => {
    const { user } = useUserContext()
    const navigate = useNavigate()
    const location = useLocation()
    const data = location.state
    const dateFormat = new Date(data.createdAt).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
    const [applied, setApplied] = useState(false);
    const [appliedJobs, setAppliedJobs] = useState([])
    const [formData, setFormData] = useState({
        postStatus: '',
        applicantStatus: '',
        applicantId: ''
    })
    const applyForJobPost = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/job-application/apply`, { jobPostId: data?._id }, {
                withCredentials: true,
            })
            showSuccess(response?.data?.message)
            setApplied(true)
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || error.message || 'Invalid credentials')
        }
    }

    const getMyAppliedJobs = async () => {
        try {
            const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/job-application/applied-applicants`, { PostId: data._id }, { withCredentials: true })
            setAppliedJobs(result?.data?.applicantsData)
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
    }
    useEffect(() => { getMyAppliedJobs() }, [])

    const changePostStatus = async () => {
        if (formData.postStatus === '' || formData.postStatus !== 'Closed') {
            return
        }
        try {
            const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/job-application/change-post-status`, { postStatus: formData.postStatus, PostId: data?._id }, { withCredentials: true })
            showSuccess(result?.data?.message)
            setFormData({ ...formData, postStatus: '' })
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
        navigate('/my-posts')
    }

    const changeHiringStatus = async () => {
        if (formData.applicantStatus === '') {
            return
        }
        try {
            const result = await axios.post(`${import.meta.env.VITE_API_URL}/api/job-application/change-hiring-status`, { applicantStatus: formData.applicantStatus, PostId: data?._id, applicantId: formData.applicantId }, { withCredentials: true })
            showSuccess(result?.data?.message)
            setFormData({ ...formData, applicantStatus: '', applicantId: '' })
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
        navigate('/my-posts')
    }

    const STATUS_STYLES = {
        Applied: 'bg-blue-100 text-blue-700 border border-blue-200',
        Shortlisted: 'bg-amber-100 text-amber-700 border border-amber-200',
        Hired: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
        Rejected: 'bg-red-100 text-red-600 border border-red-200',
    }

    return (
        <>
            <div className="w-full h-full flex items-center justify-center" style={{
                background: "linear-gradient(135deg, #fff7f2 0%, #fef3ec 50%, #fde8d8 100%)",
                fontFamily: "'Georgia', 'Palatino Linotype', serif",
            }}>
                <div className="w-3xl max-sm:w-screen h-full sm:p-5 max-sm:py-2">

                    {/* Top nav */}
                    <div className="w-full flex items-center justify-between">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-sm font-semibold cursor-pointer transition-colors group"
                        >
                            <span className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center group-hover:shadow-md transition-shadow">
                                ←
                            </span>
                            Back
                        </button>
                        <button
                            onClick={() => (
                                changePostStatus(),
                                changeHiringStatus()
                            )}
                            className={`active:scale-95 flex items-center gap-2 text-stone-500 hover:text-stone-800 text-sm font-semibold cursor-pointer transition-colors group ${user?.role !== 'Recruiter' || data?.status === 'Closed' ? 'hidden' : ''} `}
                        >
                            Save
                        </button>
                        <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${data.status === "Open"
                                ? "bg-emerald-100 text-emerald-600"
                                : "bg-rose-100 text-rose-500"
                                }`}
                        >
                            {data?.status === 'Open' && user.role === 'Recruiter' ? (
                                <select name="post-status" defaultValue={data?.status} className="cursor-pointer outline-none" onChange={(e) => setFormData({ ...formData, postStatus: e.target.value })}>
                                    <option value="Open" className="bg-black text-white">Open</option>
                                    <option value="Closed" className="bg-black text-white">Closed</option>
                                </select>
                            ) : (
                                <>
                                    {data?.status}
                                </>
                            )}
                        </span>
                    </div>

                    {/* Hero banner */}
                    <div className="w-full mx-auto px-5 mt-4">
                        <div
                            className="rounded-3xl p-7 relative overflow-hidden"
                            style={{ background: "#fde8d8" }}
                        >
                            {/* Decorative circle */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-orange-200/40" />
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-orange-300/20" />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between max-[400px]:gap-10">
                                    <p className="text-xs text-stone-400 font-semibold tracking-widest uppercase mb-1">
                                        Posted on {dateFormat}
                                    </p>
                                    <p className="text-xs text-stone-400 font-semibold tracking-widest uppercase mb-1">
                                        Number of applicant applies:- <span className="text-stone-500 text-sm">{data?.noOfApplicantsApplies || 0}</span>
                                    </p>
                                </div>
                                <p className="text-sm font-semibold text-stone-500 mb-0.5">{data?.recruiterId?.companyName}</p>
                                <h1 className="text-3xl max-[400px]:text-2xl font-black text-stone-900 leading-tight mb-4">
                                    {data?.title}
                                </h1>
                                <div className="flex flex-wrap gap-2">
                                    {data?.jobRequirements?.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs border border-stone-400/60 text-stone-600 rounded-full px-3 py-0.5 bg-white/50"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="w-full mx-auto px-5 mt-6 pb-32 space-y-5">
                        {user?.role === 'Recruiter' ? (
                            <>
                                {/* table of applied jobs */}
                                <div className={`bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300 `}>
                                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                        <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Applied Jobs</h2>
                                        <span className="text-[#1b1b1b] font-medium flex items-center justify-center w-5 h-5 bg-emerald-400 rounded-full shadow">{data?.noOfApplicantsApplies || 0}</span>
                                    </div>
                                    <div className="px-6 py-4">
                                        <div className="overflow-x-auto -mx-1">
                                            <table className="w-full text-sm">
                                                <thead>
                                                    <tr className="text-xs text-slate-800 uppercase tracking-wider border-b border-slate-200">
                                                        <th className="text-left pb-2 font-semibold px-2">username</th>
                                                        <th className="text-left pb-2 font-semibold px-2">email</th>
                                                        <th className="text-left pb-2 font-semibold px-2">field of expertise</th>
                                                        <th className="text-left pb-2 font-semibold px-2">resume url</th>
                                                        <th className="text-left pb-2 font-semibold px-2">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {appliedJobs?.map((job, i) => (
                                                        <tr
                                                            key={job._id}
                                                            className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/40'
                                                                }`}
                                                        >
                                                            <td className="py-3 px-2 font-medium text-slate-800">
                                                                {job?.jobSeekerId?.userId?.username}
                                                            </td>

                                                            <td className="py-3 px-2 text-slate-500">
                                                                {job?.jobSeekerId?.userId?.email}
                                                            </td>

                                                            <td className="py-3 px-2 text-slate-500">
                                                                {job?.jobSeekerId?.fieldOfExpertise || 'Not Set'}
                                                            </td>

                                                            <td className="py-3 px-2 text-slate-500 ">
                                                                <a
                                                                    href={job?.jobSeekerId?.resumeUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="block w-20 truncate text-sm font-medium text-blue-800"
                                                                >
                                                                    {job?.jobSeekerId?.resumeUrl || 'Not Set'}
                                                                </a>
                                                            </td>

                                                            <td className="py-3 px-2">
                                                                {data?.status === 'Open' ? (
                                                                    <select
                                                                        name="hiring-status"
                                                                        value={formData?.applicantStatus || job?.status}
                                                                        className={`cursor-pointer outline-none px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[formData?.applicantStatus || job?.status] ||
                                                                            'bg-slate-100 text-slate-600 border border-slate-200'
                                                                            }`}
                                                                        onChange={(e) =>
                                                                            setFormData({
                                                                                applicantId: job?.jobSeekerId?._id,
                                                                                applicantStatus: e.target.value,
                                                                            })
                                                                        }
                                                                    >
                                                                        <option value="Applied">Applied</option>
                                                                        <option value="Shortlisted">Shortlisted</option>
                                                                        <option value="Hired">Hired</option>
                                                                        <option value="Rejected">Rejected</option>
                                                                    </select>
                                                                ) : (
                                                                    <span
                                                                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[job?.status] ||
                                                                            'bg-slate-100 text-slate-600 border border-slate-200'
                                                                            }`}
                                                                    >
                                                                        {job?.status}
                                                                    </span>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                            {(appliedJobs.length === 0) && <p className="text-center text-slate-400 text-sm py-6">No applications yet.</p>}
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* salary + location */}
                                < div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/70 rounded-2xl px-4 py-3.5 shadow-sm">
                                        <p className="text-xs text-stone-400 font-semibold uppercase tracking-widest mb-0.5">Salary</p>
                                        <p className="text-base font-black text-stone-800 flex items-center gap-1.5">
                                            <span>₹</span> {data?.salary}
                                        </p>
                                    </div>

                                    <div className="bg-white/70 rounded-2xl px-4 py-3.5 shadow-sm">
                                        <p className="text-xs text-stone-400 font-semibold uppercase tracking-widest mb-0.5">Location</p>
                                        <p className="text-base font-black text-stone-800 flex items-center gap-1.5">
                                            <span>📍</span> {data?.location}
                                        </p>
                                    </div>

                                </div>

                                {/* description */}
                                <div className="bg-white/60 rounded-2xl p-5 shadow-sm">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">About the Role</h3>
                                    <p className="text-stone-600 text-sm leading-relaxed">{data?.description || 'No description available'}</p>
                                </div>

                                {/* recruiter profile box */}
                                <div className="bg-white/60 rounded-2xl p-5 shadow-sm">
                                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">Recruiter Info</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="w-11 h-11 rounded-2xl bg-orange-200 flex items-center justify-center text-lg font-black text-orange-600">
                                            {data?.recruiterId?.userId?.username?.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-stone-800">{data?.recruiterId?.userId?.username}</p>
                                            <p className="text-xs text-stone-500">{data?.recruiterId?.companyName}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2 text-sm text-stone-500">
                                        <span className="text-base">✉️</span>
                                        <span>For any query, contact:</span>
                                        <a
                                            href={`mailto:${data?.recruiterId?.userId?.email}`}
                                            className="text-orange-600 font-semibold hover:underline"
                                        >
                                            {data?.recruiterId?.userId?.email}
                                        </a>
                                    </div>
                                </div>

                                {/* apply button */}
                                <div className={` fixed bottom-0 left-0 right-0 px-5 pb-6 pt-4 ${user?.role === 'Recruiter' || data?.status === 'Closed' ? 'hidden' : ''}  `}
                                    style={{ background: "linear-gradient(to top, #fef3ec 60%, transparent)" }}>
                                    <div className="max-w-2xl mx-auto">
                                        {applied ? (
                                            <div className="w-full py-4 rounded-2xl bg-emerald-500 text-white text-center font-black text-base tracking-wide shadow-lg shadow-emerald-200">
                                                ✓ Application Sent!
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => applyForJobPost()}
                                                className="cursor-pointer w-full py-4 rounded-2xl font-black text-base tracking-wide transition-all duration-200 active:scale-[0.98] relative overflow-hidden group"
                                                style={{
                                                    background: "linear-gradient(135deg, #1c1917 0%, #44403c 100%)",
                                                    color: "#fde8d8",
                                                    boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
                                                }}
                                            >
                                                <span className="relative z-10 flex items-center justify-center gap-2">
                                                    Apply Now
                                                    <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
                                                </span>
                                                <span className="absolute inset-0 bg-linaer-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div >
        </>
    )
}

export default JobCardDetail