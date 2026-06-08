import userIconAnimation from '../assets/userIconAnimation.json'
import LottieIcon from '../components/LottieIcon.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { showError, showSuccess } from '../components/ToastMessageBox.jsx'
import { useUserContext } from '../context/UserContext.jsx'

const Profile = () => {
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
            <div className="w-full sticky top-0 z-30 backdrop-blur-md bg-white/90 border-b border-slate-300 px-6 md:px-12 py-3.5 shadow-sm flex items-center justify-between">
                <span className="text-slate-800 font-semibold text-md tracking-tight">Profile updated at : {date}</span>

                <div className="flex items-center gap-2.5">
                    <button onClick={() => setEditing(true)} className="px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-all">Edit Profile</button>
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
                        <span className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-400 rounded-full border-2 border-white shadow" />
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
                                                    <td className="py-3 px-2 font-medium text-slate-800">{job?.jobPostId?.title}</td>
                                                    <td className="py-3 px-2 text-slate-500">{job?.jobPostId?.recruiterId?.companyName}</td>
                                                    <td className="py-3 px-2 text-slate-500">{job?.jobPostId?.jobType}</td>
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

            {/* start editing page */}
            {editing ? (
                <div className='w-screen h-screen backdrop-blur-xs bg-black/50 fixed top-0 left-0 z-50 flex items-center justify-center p-4'>
                    <div className='max-w-4xl bg-[#ecf0ec] rounded-2xl border border-gray-500 shadow-sm p-6 w-full flex flex-col gap-5'>

                        {/* buttons */}
                        <div className="w-full flex justify-between items-center px-2">
                            <h1 className='text-lg font-medium'>Edit your profile info :-</h1>
                            <div className=' flex items-center justify-around gap-4'>
                                <button onClick={() => (
                                    setEditing(false),
                                    resetDraftData()
                                )} className="text-yellow-600 font-medium text-sm cursor-pointer px-4 py-2 rounded-xl bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 transition-all">Cancel</button>
                                <button onClick={() => (
                                    saveProfile(),
                                    setTimeout(() => (
                                        setEditing(false),
                                        resetDraftData()
                                    ), 1000)
                                )} className="px-4 py-2 cursor-pointer rounded-xl text-sm font-medium text-indigo-600 bg-indigo-100 hover:bg-indigo-200 border border-indigo-300 transition-all">Save Changes</button>
                            </div>
                        </div>

                        {/* editing info */}
                        <div className='w-full flex flex-col gap-2'>

                            <div className='w-full flex items-center justify-around gap-2'>
                                {/* description */}
                                <div className="w-[60%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                        <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Description</h2>
                                    </div>
                                    <div className="px-6 py-4">
                                        <textarea
                                            rows={5}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                            placeholder="Add new description"
                                            value={draft.description}
                                            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* resume or company name */}
                                {data?.user?.role !== 'Recruiter' ? (
                                    <div className={`w-[40%] bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 `}>
                                        <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Upload resume</h2>
                                        </div>
                                        <div className="px-6 py-4">
                                            <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeChange} />
                                            {resumeFile ? (
                                                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-emerald-800 truncate">resume.pdf</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-slate-400 italic mb-3">No resume uploaded yet.</p>
                                            )}
                                            <button
                                                onClick={() => fileInputRef.current?.click()}
                                                className="mt-3 w-full py-2.5 rounded-xl cursor-pointer border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
                                            >
                                                <span className='text-slate-800'>⬆️ Upload Resume</span>
                                            </button>
                                            <p className="text-center text-xs text-slate-400 mt-2">PDF, DOC, DOCX • Max 5 MB</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-[40%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Company Name</h2>
                                        </div>
                                        <div className="px-6 py-4">
                                            <input
                                                className="w-full  bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                                placeholder='Enter company name'
                                                value={draft.companyName}
                                                onChange={(e) => setDraft({ ...draft, companyName: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className='w-full flex items-center justify-around gap-2'>
                                {/* location */}
                                <div className="w-[33%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                        <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Location</h2>
                                    </div>
                                    <div className="px-6 py-4">
                                        <input
                                            className="w-full  bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                            placeholder='Enter location'
                                            value={draft.location}
                                            onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* field of expertise or business sector*/}
                                {data?.user?.role !== 'Recruiter' ? (
                                    <div className="w-[33%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">field of expertise</h2>
                                        </div>
                                        <div className="px-6 py-4">
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                                placeholder='Enter new specialize field'
                                                value={draft.fieldOfExpertise}
                                                onChange={(e) => setDraft({ ...draft, fieldOfExpertise: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-[33%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">business sector</h2>
                                        </div>
                                        <div className="px-6 py-4">
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                                placeholder='Enter business sector'
                                                value={draft.businessSector}
                                                onChange={(e) => setDraft({ ...draft, businessSector: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* skills */}
                                <div className={`w-[33%] bg-white rounded-2xl border border-slate-300 shadow-sm hover:shadow-md transition-shadow duration-300  ${data?.user?.role === 'Recruiter' ? 'hidden' : ''}`}>
                                    <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                        <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Skills</h2>
                                    </div>
                                    <div className="px-6 py-4">
                                        <div className="flex flex-wrap gap-2">
                                            {(draft?.skills || []).map((skill) => (
                                                <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100 transition-all hover:bg-indigo-100">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="px-6 py-4 flex gap-2">
                                        <input
                                            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all placeholder:text-slate-800"
                                            placeholder="Add skill…"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                        />
                                        <button
                                            onClick={() => (
                                                draft.skills.push(newSkill),
                                                setNewSkill('')
                                            )}
                                            className="px-3 py-2 rounded-xl cursor-pointer bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition-all shadow-sm">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : ('')
            }
        </div >
    )
}

export default Profile