import React from 'react';
import myLogo from '../assets/img/logo_Sandip.png';
import { NavLink } from 'react-router-dom';


const Navbar = () => {

    const linkClass = ({ isActive }) =>
        isActive ? "text-evr-500 bg-evr-200 rounded-md px-3 py-2" : "text-black bg-evr-100 hover:bg-evr-200 hover:text-evr-500 rounded-md px-3 py-2";
    return (
        <>

            <nav className="bg-evr-100 border-b border-evr-100">
                <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">
                        <div
                            className="flex flex-1 items-center justify-center md:items-stretch md:justify-start"
                        >
                            <NavLink className="flex flex-shrink-0 items-center mr-4" to="/">
                                <img
                                    className="h-10 w-auto rounded-full mr-4"
                                    src={myLogo}
                                    alt="React Jobs"
                                />
                                <span className="hidden md:block text-black text-2xl font-bold ml-2"
                                >React Jobs</span
                                >
                            </NavLink>
                            <div className="md:ml-auto">
                                <div className="flex space-x-2">
                                    <NavLink
                                        to="/"
                                        className={linkClass}
                                    >
                                        Home
                                    </NavLink>

                                    <NavLink
                                        to="/jobs"
                                        className={linkClass}
                                    >Jobs
                                    </NavLink>
                                    <NavLink
                                        to="/add-job"
                                        className={linkClass}
                                    >Contact
                                    </NavLink>
                                    <NavLink
                                        to="/add-job-2"
                                        className={linkClass}
                                    >Log In
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    )
};

export default Navbar;