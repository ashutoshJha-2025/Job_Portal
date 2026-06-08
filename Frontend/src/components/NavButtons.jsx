import { NavLink } from "react-router-dom"

const NavButtons = ({ title, route, className }) => {
    return (
        <>
            <NavLink
                to={route}
                className={({ isActive }) => `font-light text-md cursor-pointer py-1 max-sm:text-sm  ${className}  ${isActive ? 'border-b border-white text-blue-300 ' : ''} `}
            >
                {title}
            </NavLink>
        </>
    )
}

export default NavButtons