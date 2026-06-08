import userIconAnimation from '../assets/userIconAnimation.json'
import LottieIcon from '../components/LottieIcon.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { showError, showSuccess } from '../components/ToastMessageBox.jsx'
import { useUserContext } from '../context/UserContext.jsx'

const ProfileClaude = () => {
    const navigate = useNavigate()
    const { setUser } = useUserContext()
    const [data, setData] = useState({})
    const [draft, setDraft] = useState({
        description: '',
        location: '',
        fieldOfExpertise: '',
        skills: [],
        companyName: '',
        businessSector: ''
    })
    const [editing, setEditing] = useState(false)
    const [newSkill, setNewSkill] = useState('')
    const [resumeFile, setResumeFile] = useState(null)
    const fileInputRef = useRef(null)
    const [appliedJobs, setAppliedJobs] = useState([])
    const STATUS_STYLES = {
        Applied: 'bg-blue-100 text-blue-700 border border-blue-200',
        Shortlisted: 'bg-amber-100 text-amber-700 border border-amber-200',
        Hired: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
        Rejected: 'bg-red-100 text-red-600 border border-red-200',
    }
    const getMyAppliedJobs = async () => {
        try {
            const result = await axios.get('http://localhost:5000/api/job-application/applied-jobs', { withCredentials: true })
            setAppliedJobs(result?.data?.jobs)
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || error.message || 'Invalid credentials')
        }
    }
    async function getMe() {
        try {
            const response = await axios.get('http://localhost:5000/api/auth/get-me', { withCredentials: true })
            setData(response?.data)
            setUser({
                username: response?.data?.user?.username,
                role: response?.data?.user?.role,
                location: response?.data?.additionalInfo?.location,
            })
        } catch (error) {
            console.log(error.response?.data?.message || error.response?.data?.errors[0]?.msg || error.message || 'Invalid credentials')
        }
    }

    async function logout() {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true })
            showSuccess('Logged out successfully')
            setUser({ username: null, role: null, location: null, businessSector: null })
            localStorage.removeItem('user')
            navigate('/profile')
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || error.message || 'Unauthorized user, login / register to continue !')
        }
    }

    const date = data?.additionalInfo?.updatedAt ? new Date(data.additionalInfo.updatedAt).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }) : '';

    function resetDraftData() {
        setDraft({
            description: '',
            location: '',
            fieldOfExpertise: '',
            skills: [],
            companyName: '',
            businessSector: ''
        })
    }

    const handleResumeChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return
        setResumeFile(file)
    }

    const saveProfile = async () => {
        if (!data?.user) {
            showError('Unable to update profile without user data.')
            return
        }

        try {
            if (data?.user?.role === 'Recruiter') {
                const payload = {}
                if (draft.description) payload.description = draft.description
                if (draft.location) payload.location = draft.location
                if (draft.businessSector) payload.businessSector = draft.businessSector
                if (draft.companyName) payload.companyName = draft.companyName

                const response = await axios.post('http://localhost:5000/api/update-user-info/recruiter', payload, {
                    withCredentials: true,
                })
                showSuccess(response?.data?.message)
            } else {
                const formData = new FormData()
                if (draft.description) formData.append('description', draft.description)
                if (draft.location) formData.append('location', draft.location)
                if (draft.fieldOfExpertise) formData.append('fieldOfExpertise', draft.fieldOfExpertise)
                formData.append('skills', JSON.stringify(draft.skills || []))
                if (resumeFile) {
                    formData.append('resume', resumeFile)
                }

                const response = await axios.post('http://localhost:5000/api/update-user-info/job_seeker', formData, {
                    withCredentials: true,
                })
                showSuccess(response?.data?.message)
            }
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || 'Invalid credentials')
        }
    }

    useEffect(() => { getMe(), getMyAppliedJobs() }, [])

    return (
        <div id="profile-page" className="w-full min-h-screen pb-10">

            {/* buttons */}
            <div className="max-sm:flex-col max-sm:gap-2 w-full sticky top-0 z-30 backdrop-blur-md bg-white/90 border-b border-slate-300 px-6 md:px-12 py-3.5 shadow-sm flex items-center justify-between">
                <span className="text-slate-800 font-semibold text-md tracking-tight">Profile updated at : {date}</span>

                <div className="flex items-center min-[340px]:gap-2.5 ">
                    <button onClick={() => setEditing(true)} className=" px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-all">Edit Profile</button>
                    <button onClick={() => navigate('/profile/sign-in')} className="px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 transition-all">Sign In</button>
                    <button onClick={logout} className="px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 transition-all">Sign Out</button>
                </div>
            </div>

            {/* coverBg */}
            <div className="h-36 w-full relative overflow-hidden bg-linear-to-r from-indigo-600 to-violet-600" />

            <div className="max-w-4xl mx-auto px-4 md:px-8 -mt-16 relative z-10 flex flex-col gap-5">

                {/* name board */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col md:flex-row gap-5">
                    {/* icon */}
                    <div className="relative">
                        <div className="w-28 h-28 rounded-2xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                            {!data?.user ? (
                                <LottieIcon animationData={userIconAnimation} size={100} />
                            ) : (
                                <span className="text-6xl font-bold text-[#e4e4e7]">
                                    {data?.user?.username
                                        ?.split(' ')
                                        .slice(0, 2)
                                        .map((word) => word.charAt(0).toUpperCase())
                                        .join('') || null}
                                </span>
                            )}
                        </div>
                        <span className="max-md:hidden absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-400 rounded-full border-2 border-white shadow" />
                    </div>

                    <div className="flex-1 flex flex-col justify-center ">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {data?.user?.username
                                ?.split(' ')
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                                .join(' ') || 'Login/register to get profile'}
                        </h1>

                        <p className="text-indigo-600 font-medium text-sm mt-0.5">{data?.additionalInfo?.fieldOfExpertise || data?.additionalInfo?.companyName}</p>

                        <div className="mt-3 flex flex-col sm:flex-row gap-8 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <span>Email: </span>{data?.user?.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span>Role: </span>{data?.user?.role}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span>Location: </span>{data?.additionalInfo?.location}
                            </span>
                        </div>
                    </div>
                </div>

                {/* additionlaInfo  */}
                <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-5'>

                    {/* left col */}
                    <div className='col-span-2 flex flex-col gap-5'>

                        {/* description */}
                        <div className="bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">About Me</h2>
                            </div>
                            <div className="px-6 py-4">
                                <p className="text-sm text-slate-600 leading-relaxed">{data?.additionalInfo?.description || 'No description yet.'}</p>
                            </div>
                        </div>

                        {/* table of applied jobs */}
                        <div className={`bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300  ${data?.user?.role === 'Recruiter' ? 'hidden' : ''} `}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Applied Jobs</h2>
                                <span className="text-[#1b1b1b] font-medium flex items-center justify-center w-5 h-5 bg-emerald-400 rounded-full shadow">{data?.additionalInfo?.appliedJobs?.length || 0}</span>
                            </div>
                            <div className="px-6 py-4">
                                <div className="overflow-x-auto -mx-1">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-xs text-slate-400 uppercase tracking-wider border-b border-slate-200">
                                                <th className="text-left pb-2 font-semibold px-2">title</th>
                                                <th className="text-left pb-2 font-semibold px-2">Company</th>
                                                <th className="text-left pb-2 font-semibold px-2">job type</th>
                                                <th className="text-left pb-2 font-semibold px-2">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {appliedJobs.map((job, i) => (
                                                <tr key={job.id || `${job._id}-${i}`} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/40'}`}>
                                                    <td className="max-sm:text-xs py-3 px-2 font-medium text-slate-800">{job?.jobPostId?.title}</td>
                                                    <td className="max-sm:text-xs py-3 px-2 text-slate-500">{job?.jobPostId?.recruiterId?.companyName}</td>
                                                    <td className="max-sm:text-xs py-3 px-2 text-slate-500">{job?.jobPostId?.jobType}</td>
                                                    <td className="py-3 px-2">
                                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[job.status] || 'bg-slate-100 text-slate-600 border border-slate-200'}`}>{job?.status}</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {(!data?.additionalInfo?.appliedJobs || data.additionalInfo.appliedJobs.length === 0) && <p className="text-center text-slate-400 text-sm py-6">No applications yet.</p>}
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* right col */}
                    <div className='flex flex-col gap-5'>

                        {/* skills */}
                        <div className={`bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300 ${data?.user?.role === 'Recruiter' ? 'hidden' : ''}`}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Skills</h2>
                            </div>
                            <div className="px-6 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {(data?.additionalInfo?.skills || []).map((skill) => (
                                        <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100 transition-all hover:bg-indigo-100">
                                            {skill}
                                        </span>
                                    ))}
                                    {(!data?.additionalInfo?.skills || data?.additionalInfo?.skills.length === 0) && <p className="text-sm text-slate-400">No skills added yet.</p>}
                                </div>
                            </div>
                        </div>

                        {/* field of expertise  or  business sector */}
                        {data?.user?.role !== 'Recruiter' ? (
                            <div className="bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Field of expertise</h2>
                                </div>
                                <div className="px-6 py-4">
                                    <div className="flex items-center gap-2.5 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                                        <span className="text-sm font-semibold text-indigo-700">{data?.additionalInfo?.fieldOfExpertise || 'Not set'}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Business Sector</h2>
                                </div>
                                <div className="px-6 py-4">
                                    <div className="flex items-center gap-2.5 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                                        <span className="text-sm font-semibold text-indigo-700">{data?.additionalInfo?.businessSector || 'Not set'}</span>
                                    </div>
                                </div>
                            </div>
                        )}


                        {/* upload resume */}
                        <div className={`bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300  ${data?.user?.role === 'Recruiter' ? 'hidden' : ''}`}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Upload resume</h2>
                            </div>
                            <div className="px-6 py-4">
                                {(data?.additionalInfo?.resumeUrl && data?.additionalInfo?.resumeUrl !== "") ? (
                                    <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                                        <div className="flex-1 min-w-0">
                                            <a
                                                href={data?.additionalInfo?.resumeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block w-full truncate text-sm font-medium text-emerald-800"
                                            >
                                                {data?.additionalInfo?.resumeUrl}
                                            </a>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-400 italic mb-3">No resume uploaded yet.</p>
                                )}
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* ── Edit Modal ── */}
            {editing && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
                    {/* backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => { setEditing(false); resetDraftData(); }}
                    />

                    {/* bottom-sheet on mobile, centered dialog on sm+ */}
                    <div className="relative w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto bg-white sm:rounded-2xl rounded-t-3xl shadow-2xl flex flex-col">

                        {/* drag handle – mobile only */}
                        <div className="sm:hidden flex justify-center pt-3 pb-1 flex-shrink-0">
                            <div className="w-10 h-1 rounded-full bg-slate-300" />
                        </div>

                        {/* header */}
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 flex-shrink-0">
                            <div>
                                <h1 className="text-base font-bold text-slate-900 tracking-tight">Edit Profile</h1>
                                <p className="text-xs text-slate-400 mt-0.5">Update your public information</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => { setEditing(false); resetDraftData(); }}
                                    className="text-slate-500 text-sm font-medium cursor-pointer px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        saveProfile();
                                        setTimeout(() => { setEditing(false); resetDraftData(); }, 1000);
                                    }}
                                    className="px-3 py-1.5 cursor-pointer rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>

                        {/* scrollable body */}
                        <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4">

                            {/* Description */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Description</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400 resize-none"
                                    placeholder="Write a short bio about yourself…"
                                    value={draft.description}
                                    onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                                />
                            </div>

                            {/* two-col row: Location + Expertise/Company */}
                            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">📍 Location</label>
                                    <input
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                                        placeholder="City, Country"
                                        value={draft.location}
                                        onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                                    />
                                </div>

                                {data?.user?.role !== 'Recruiter' ? (
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">🎯 Expertise</label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                                            placeholder="e.g. Full-Stack Dev"
                                            value={draft.fieldOfExpertise}
                                            onChange={(e) => setDraft({ ...draft, fieldOfExpertise: e.target.value })}
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-1.5">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">🏢 Company Name</label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                                            placeholder="Your company"
                                            value={draft.companyName}
                                            onChange={(e) => setDraft({ ...draft, companyName: e.target.value })}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Business Sector – Recruiter only */}
                            {data?.user?.role === 'Recruiter' && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">💼 Business Sector</label>
                                    <input
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                                        placeholder="e.g. Technology, Finance"
                                        value={draft.businessSector}
                                        onChange={(e) => setDraft({ ...draft, businessSector: e.target.value })}
                                    />
                                </div>
                            )}

                            {/* Skills – Job Seeker only */}
                            {data?.user?.role !== 'Recruiter' && (
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">⚡ Skills</label>

                                    {(draft?.skills || []).length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                            {(draft?.skills || []).map((skill, idx) => (
                                                <span
                                                    key={skill + idx}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100"
                                                >
                                                    {skill}
                                                    <button
                                                        onClick={() => setDraft({ ...draft, skills: draft.skills.filter((_, i) => i !== idx) })}
                                                        className="text-indigo-400 hover:text-indigo-700 ml-0.5 leading-none cursor-pointer"
                                                    >×</button>
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <input
                                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-400"
                                            placeholder="Add a skill and press +"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && newSkill.trim()) {
                                                    setDraft({ ...draft, skills: [...draft.skills, newSkill.trim()] });
                                                    setNewSkill('');
                                                }
                                            }}
                                        />
                                        <button
                                            onClick={() => {
                                                if (newSkill.trim()) {
                                                    setDraft({ ...draft, skills: [...draft.skills, newSkill.trim()] });
                                                    setNewSkill('');
                                                }
                                            }}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl cursor-pointer bg-indigo-600 text-white text-lg font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-sm flex-shrink-0"
                                        >+</button>
                                    </div>
                                </div>
                            )}

                            {/* Upload Resume – Job Seeker only */}
                            {data?.user?.role !== 'Recruiter' && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-widest">📄 Resume</label>
                                    <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeChange} />
                                    {resumeFile ? (
                                        <div className="flex items-center justify-between gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span className="text-emerald-600 text-lg flex-shrink-0">✅</span>
                                                <p className="text-sm font-medium text-emerald-800 truncate">{resumeFile.name}</p>
                                            </div>
                                            <button
                                                onClick={() => setResumeFile(null)}
                                                className="text-xs text-emerald-600 hover:text-red-500 font-semibold flex-shrink-0 cursor-pointer transition-colors"
                                            >Remove</button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full py-5 rounded-xl cursor-pointer border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 active:scale-[0.98] transition-all flex flex-col items-center justify-center gap-1"
                                        >
                                            <span className="text-2xl">⬆️</span>
                                            <span className="font-semibold">Upload Resume</span>
                                            <span className="text-xs text-slate-400">PDF, DOC, DOCX · Max 5 MB</span>
                                        </button>
                                    )}
                                </div>
                            )}

                        </div>
                        {/* safe-area spacer for mobile */}
                        <div className="sm:hidden h-4 flex-shrink-0" />
                    </div>
                </div>
            )}
        </div >
    )
}

export default ProfileClaude