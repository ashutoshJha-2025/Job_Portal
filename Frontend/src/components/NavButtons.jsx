import { NavLink } from "react-router-dom"

const NavButtons = ({ title, route }) => {
    return (
        <>
            <NavLink
                to={route}
                className={({ isActive }) => `font-light text-md cursor-pointer py-1 ${isActive ? 'border-b border-white text-blue-300 ' : ''} `}
            >
                {title}
            </NavLink>
        </>
    )
}

export default NavButtons