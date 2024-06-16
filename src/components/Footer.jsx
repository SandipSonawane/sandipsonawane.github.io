import React from 'react'
import logo from '../assets/img/logo_Sandip.png'

const Footer = () => {
    return (
        <>
            <footer className="bg-evr-500 text-white">
                <div className="container mx-auto py-20">
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <img src={logo} alt="logo" className="w-20 rounded-full" />
                        <p className="text-center">Follow me on</p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-white">Facebook</a>
                            <a href="#" className="text-white">Twitter</a>
                            <a href="#" className="text-white">Instagram</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
};

export default Footer;