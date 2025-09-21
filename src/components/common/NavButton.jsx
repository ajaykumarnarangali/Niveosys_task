import { Link } from "react-router-dom"

function NavButton({ path, title }) {
    return (
        <Link to={path}>
            <button className="px-3 py-2 bg-headerColor text-white font-semibold rounded">
                {title}
            </button>
        </Link>
    )
}

export default NavButton