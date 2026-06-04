import userIconAnimation from '../assets/userIconAnimation.json'
import LottieIcon from '../components/LottieIcon.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { showError, showSuccess } from '../components/ToastMessageBox.jsx'
import { useUserContext } from '../context/UserContext.jsx'

const STATUS_STYLES = {
    'Under Review': 'bg-amber-100 text-amber-700 border border-amber-200',
    'Interview Scheduled': 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    Rejected: 'bg-red-100 text-red-600 border border-red-200',
    Applied: 'bg-blue-100 text-blue-700 border border-blue-200',
}

const Profile = () => {
    const [data, setData] = useState(null)
    const { setUser } = useUserContext()

    const navigate = useNavigate()
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState({
        description: '',
        skills: [],
        location: '',
        fieldOfExpertise: '',
        businessSector: '',
        resumeName: '',
    })
    const [newSkill, setNewSkill] = useState('')
    const [resumeFile, setResumeFile] = useState(null)
    const fileInputRef = useRef(null)

    const getResumeName = (resumeUrl) => {
        if (!resumeUrl) return ''
        try {
            const parsed = new URL(resumeUrl)
            return parsed.pathname.split('/').pop() || resumeUrl
        } catch {
            return resumeUrl.split('/').pop() || resumeUrl
        }
    }

    const resetDraftFromData = (profileData) => {
        setDraft({
            description: profileData?.additionalInfo?.description || '',
            skills: profileData?.additionalInfo?.skills || [],
            location: profileData?.additionalInfo?.location || '',
            fieldOfExpertise: profileData?.additionalInfo?.fieldOfExpertise || '',
            resumeName: getResumeName(profileData?.additionalInfo?.resumeUrl) || '',
            businessSector: profileData?.additionalInfo?.businessSector || ''
        })
    }

    async function getMe() {
        try {
            const response = await axios.get('http://localhost:5000/api/auth/get-me', { withCredentials: true })
            setData(response.data)
            setUser({
                username: response?.data?.user?.username,
                location: response?.data?.additionalInfo?.location,
                role: response?.data?.user?.role,
            })
            resetDraftFromData(response.data)
        } catch (error) {
            showError(error.response?.data?.message || 'Unauthorized user, login/register to continue !')
        }
    }

    useEffect(() => { getMe() }, [])

    const startEditing = () => {
        resetDraftFromData(data)
        setResumeFile(null)
        setNewSkill('')
        setEditing(true)
    }

    const cancelEditing = () => {
        resetDraftFromData(data)
        setResumeFile(null)
        setNewSkill('')
        setEditing(false)
    }

    const handleDraftChange = (key) => (event) => {
        setDraft((prev) => ({ ...prev, [key]: event.target.value }))
    }

    const addSkill = () => {
        const skill = newSkill.trim()
        if (!skill) return
        setDraft((prev) => ({
            ...prev,
            skills: prev.skills.includes(skill) ? prev.skills : [...prev.skills, skill]
        }))
        setNewSkill('')
    }

    const removeSkill = (skillToRemove) => {
        setDraft((prev) => ({
            ...prev,
            skills: prev.skills.filter((skill) => skill !== skillToRemove)
        }))
    }

    const handleResumeChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return
        setResumeFile(file)
        setDraft((prev) => ({ ...prev, resumeName: file.name }))
    }

    const saveProfile = async () => {
        if (!data?.user) {
            showError('Unable to update profile without user data.')
            return
        }

        try {
            if (data?.user?.role === 'Recruiter') {
                // For recruiters, send JSON (no file upload)
                const payload = {}
                if (draft.description) payload.description = draft.description
                if (draft.location) payload.location = draft.location
                if (draft.businessSector) payload.businessSector = draft.businessSector

                const response = await axios.post('http://localhost:5000/api/update-user-info/recruiter', payload, {
                    withCredentials: true,
                    headers: { 'Content-Type': 'application/json' }
                })
                showSuccess(response.data?.message || 'Profile updated successfully')
            } else {
                // For job seekers, send FormData (with file upload)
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
                    headers: { 'Content-Type': 'multipart/form-data' }
                })
                showSuccess(response.data?.message || 'Profile updated successfully')
            }
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || 'Invalid credentials')
        }
    }

    const display = editing ? draft : {
        description: data?.additionalInfo?.description || '',
        skills: data?.additionalInfo?.skills || [],
        location: data?.additionalInfo?.location || '',
        fieldOfExpertise: data?.additionalInfo?.fieldOfExpertise || '',
        resumeName: getResumeName(data?.additionalInfo?.resumeUrl),
        businessSector: data?.additionalInfo?.businessSector || ''
    }

    const renderTextInput = (label, value, onChange, placeholder) => (
        <input
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
    )

    const date = data?.additionalInfo?.updatedAt ? new Date(data.additionalInfo.updatedAt).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }) : '';

    async function logout() {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true })
            showSuccess('Logged out successfully')
            setUser({ username: null, role: null, location: null, businessSector: null })
            navigate('/')
        } catch (error) {
            showError(error.response?.data?.message || error.response?.data?.errors[0]?.msg || 'Unauthorized user, login / register to continue !')
        }
    }

    return (
        <div id="profile-page" className="w-full min-h-screen bg-slate-50 pb-10">
            <div className="w-full sticky top-0 z-30 backdrop-blur-md bg-white/90 border-b border-slate-300 px-6 md:px-12 py-3.5 shadow-sm flex items-center justify-between">
                <span className="text-slate-800 font-semibold text-md tracking-tight">Profile updated at : {date}</span>

                <div className="flex items-center gap-2.5">
                    {editing ? (
                        <>
                            <button onClick={cancelEditing} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all">Cancel</button>
                            <button onClick={saveProfile} className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-300 transition-all">Save Changes</button>
                        </>
                    ) : (
                        <>
                            <button onClick={startEditing} className="px-4 py-2 rounded-xl text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-all">Edit Profile</button>
                            <button onClick={() => navigate('/profile/sign-in')} className="px-4 py-2 rounded-xl text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 transition-all">Sign In</button>
                            <button onClick={logout} className="px-4 py-2 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-100 transition-all">Sign Out</button>
                        </>
                    )}
                </div>
            </div>

            <div className="h-36 w-full relative overflow-hidden" style={{ background: 'linear-gradient(120deg, #6366f1 0%, #8b5cf6 60%, #a78bfa 100%)' }} />

            <div className="max-w-4xl mx-auto px-4 md:px-8 -mt-16 relative z-10 flex flex-col gap-5">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col md:flex-row gap-5">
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

                    <div className="flex-1 flex flex-col justify-center gap-3">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {data?.user?.username
                                ?.split(' ')
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                                .join(' ') || null}
                        </h1>


                        <p className="text-indigo-600 font-medium text-sm mt-0.5">{display.fieldOfExpertise || display.businessSector}</p>

                        <div className="mt-3 flex flex-col sm:flex-row gap-3 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <span>Email: </span>{data?.user?.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span>Role: </span>{data?.user?.role}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span>Location: </span>
                                {editing ? (
                                    renderTextInput('Location', draft.location, handleDraftChange('location'), 'Add new location')
                                ) : (
                                    <span className="text-slate-500">{display.location || 'Not set'}</span>
                                )}
                            </span>
                        </div>
                    </div>
                </div>

                <div className='w-full grid grid-cols-1 md:grid-cols-3 gap-5'>
                    <div className='md:col-span-2 flex flex-col gap-5'>
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">About Me</h2>
                            </div>
                            <div className="px-6 py-4">
                                {editing ? (
                                    <textarea
                                        rows={5}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                                        placeholder="Add new description"
                                        value={draft.description}
                                        onChange={handleDraftChange('description')}
                                    />
                                ) : (
                                    <p className="text-sm text-slate-600 leading-relaxed">{display.description || 'No description yet.'}</p>
                                )}
                            </div>
                        </div>

                        <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300  ${data?.user?.role === 'Recruiter' ? 'hidden' : ''} `}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Applied Jobs</h2>
                                <span className="text-[#1b1b1b] font-medium flex items-center justify-center w-5 h-5 bg-emerald-400 rounded-full shadow">{data?.additionalInfo?.appliedJobs?.length || 0}</span>
                            </div>
                            <div className="px-6 py-4">
                                <div className="overflow-x-auto -mx-1">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="text-xs text-slate-400 uppercase tracking-wider border-b border-slate-100">
                                                <th className="text-left pb-2 font-semibold px-2">Position</th>
                                                <th className="text-left pb-2 font-semibold px-2">Company</th>
                                                <th className="text-left pb-2 font-semibold px-2">Applied</th>
                                                <th className="text-left pb-2 font-semibold px-2">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data?.additionalInfo?.appliedJobs?.map((job, i) => (
                                                <tr key={job.id || `${job._id}-${i}`} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/40'}`}>
                                                    <td className="py-3 px-2 font-medium text-slate-800">{job.title}</td>
                                                    <td className="py-3 px-2 text-slate-500">{job.company}</td>
                                                    <td className="py-3 px-2 text-slate-400">{job.date ? new Date(job.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</td>
                                                    <td className="py-3 px-2">
                                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[job.status] || 'bg-slate-100 text-slate-600 border border-slate-200'}`}>{job.status}</span>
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

                    <div className="flex flex-col gap-5">
                        <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 ${data?.user?.role === 'Recruiter' ? 'hidden' : ''}`}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Skills</h2>
                            </div>
                            <div className="px-6 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {(display.skills || []).map((skill) => (
                                        <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100 transition-all hover:bg-indigo-100">
                                            {skill}
                                            {editing && (
                                                <button onClick={() => removeSkill(skill)} className="ml-0.5 text-indigo-400 hover:text-red-500 transition-colors leading-none">×</button>
                                            )}
                                        </span>
                                    ))}
                                    {(!display.skills || display.skills.length === 0) && <p className="text-sm text-slate-400">No skills added yet.</p>}
                                </div>
                                {editing && (
                                    <div className="mt-3 flex gap-2">
                                        <input
                                            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all"
                                            placeholder="Add skill…"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                        />
                                        <button onClick={addSkill} className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition-all shadow-sm">+</button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {editing ? (
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Field of expertise</h2>
                                </div>
                                <div className="px-6 py-4">
                                    {renderTextInput('Field of expertise', (draft.fieldOfExpertise || draft.businessSector), handleDraftChange('fieldOfExpertise' || 'businessSector'), 'Enter your expertise')}
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                                <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Field of expertise</h2>
                                </div>
                                <div className="px-6 py-4">
                                    <div className="flex items-center gap-2.5 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                                        <span className="text-sm font-semibold text-indigo-700">{display.fieldOfExpertise || display.businessSector || 'Not set'}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300  ${data?.user?.role === 'Recruiter' ? 'hidden' : ''}`}>
                            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-slate-300">
                                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Upload resume</h2>
                            </div>
                            <div className="px-6 py-4">
                                {(display.resumeName || draft.resumeName) ? (
                                    <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-emerald-800 truncate">{display.resumeName || draft.resumeName}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-400 italic mb-3">No resume uploaded yet.</p>
                                )}

                                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleResumeChange} />
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="mt-3 w-full py-2.5 rounded-xl border-2 border-dashed border-slate-200 text-sm text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
                                >
                                    <span>⬆️</span> {display.resumeName || draft.resumeName ? 'Replace Resume' : 'Upload Resume'}
                                </button>
                                <p className="text-center text-xs text-slate-400 mt-2">PDF, DOC, DOCX • Max 5 MB</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile