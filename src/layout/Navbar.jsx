import { IoFastFood } from "react-icons/io5";
import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <>
      <nav className="bg-black flex justify-between items-center h-16 md:h-20 px-4 md:px-8">
        <div className="flex items-center">
          <p className="text-2xl font-bold text-white">Recipe App</p>
          <IoFastFood className="text-3xl text-white mx-2" />
        </div>
        <div className=" md:flex md:items-center md:space-x-4">
          <NavLink
            to="/"
            activeclassname="active"
            className="text-white hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            activeclassname="active"
            className="text-white hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
          >
            About
          </NavLink>
        </div>
      </nav>
    </>
  );
}
export default Navbar;