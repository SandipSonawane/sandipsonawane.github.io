import React from 'react'
import logo from '../assets/img/logo_Sandip.png'

const Footer = () => {
    return (
        <>
            <footer className="bg-evr-100 text-black">
                <div className="container mx-auto py-20">
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <img src={logo} alt="logo" className="w-20 rounded-full" />
                        <p className="text-center">Follow me on</p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-black">Facebook</a>
                            <a href="#" className="text-black">Twitter</a>
                            <a href="#" className="text-black">Instagram</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
};

export default Footer;