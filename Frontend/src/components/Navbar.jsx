import LottieIcon from "./LottieIcon";
import locationIcon from '../assets/locationIcon.json'
import userIcon from '../assets/userIcon.png'
import notificationIcon from '../assets/notificationIcon.png'
import NavButtons from "./NavButtons.jsx";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext.jsx";
import { showInfo } from '../components/ToastMessageBox.jsx'

const Navbar = () => {
    const navigate = useNavigate()
    const { user } = useUserContext()

    return (
        <>
            <div id="navbar" className="w-full h-[12%] bg-[#141414] flex  max-[530px]:flex-col  text-white items-center px-8 justify-between  max-[530px]:gap-2 gap-5">

                <div className="flex items-center gap-3 justify-between py-1    ">
                    <div className="max-sm:hidden w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">JP</span>
                    </div>
                    <h1 className="max-sm:text-lg text-2xl font-bold">Job Portal</h1>
                </div>

                <div className="flex max-[340px]:gap-2 gap-4 items-center justify-around ">
                    <NavButtons route='/' title='Find job' />
                    <NavButtons route='/profile' title='Profile' />
                    {user.role === 'Recruiter' ? (
                        <NavButtons route='/my-posts' title='My Posts' />
                    ) : (
                        <>
                            <NavButtons route='/applied-jobs' title='Applied jobs' />
                            <NavButtons route='/ask-gemini' title='Ask Gemini' />
                        </>
                    )}
                </div>

                <div className="flex items-center justify-around gap-8">
                    <div className=" max-[530px]:hidden flex items-center gap-1 justify-between">
                        <LottieIcon
                            animationData={locationIcon}
                            size={30}
                        />
                        <h1 className="text-md font-medium">{user.location}</h1>
                    </div>

                    <div
                        onClick={() => navigate('/profile')}
                        className="max-sm:hidden flex items-center justify-center object-center w-10 h-10 rounded-full border border-white bg-[#141414] z-1 cursor-pointer"
                    >
                        <img src={userIcon} alt="user-icon" className="w-7" />
                    </div>


                    <div
                        onClick={() => showInfo('Feature available soon')}
                        className="max-md:hidden flex items-center justify-center object-center w-9 h-9 rounded-full border border-white bg-[#141414] z-1 cursor-pointer">
                        <img src={notificationIcon} alt="user-icon" className="w-6" />
                    </div>
                </div>

            </div >
        </>
    )
}

export default Navbar