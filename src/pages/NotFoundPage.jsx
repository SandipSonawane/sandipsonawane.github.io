import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => {
    return (
        <section className="text-center flex flex-col justify-center items-center h-96">
            <FaExclamationTriangle className='text-orange-400 text-6xl mb-4' />
            <h1 className="text-4xl font-bold mb-4">404 Not Found</h1>
            <p className="text-lg mb-5">This page could not be found and may not exist.</p>
            <Link
                to="/"
                className="text-white bg-evr-500 hover:bg-evr-600 hover:text-evr-500 rounded-md px-3 py-2 mt-4"
            >Go Back</Link
            >
        </section>
    )
}

export default NotFoundPage;