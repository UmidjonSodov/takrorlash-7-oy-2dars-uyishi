import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      {/* NAVBAR */}
      <div className="bg-blue-600">
        <div className="container mx-auto">
          <nav className="flex items-center gap-8 h-16 text-white font-medium text-[18px]">

            <NavLink to="/"className='text-red-500'>Home</NavLink>
            <NavLink to="/Business" className="hover:text-blue-900">Business</NavLink>
            <NavLink to="/Entertainment" className="hover:text-blue-900">Entertainment</NavLink>
            <NavLink to="/General" className="hover:text-blue-900">General</NavLink>
            <NavLink to="/Health" className="hover:text-blue-900">Health</NavLink>
            <NavLink to="/Science" className="hover:text-blue-900">Science</NavLink>
            <NavLink to="/Sports" className="hover:text-blue-900">Sports</NavLink>
            <NavLink to="/Technology" className="hover:text-blue-900">Technology</NavLink>
          </nav>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="container mx-auto mt-6">
        <Outlet />
      </div>
    </>
  );
}

export default Layout;






