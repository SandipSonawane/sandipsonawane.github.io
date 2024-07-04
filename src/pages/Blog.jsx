import { useParams } from 'react-router-dom';
import { FiClock, FiTag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { blogs } from '../data/blogs.js';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import React, { useState, useEffect, useRef } from 'react';


const Blog = () => {
    const { id } = useParams();
    const blog = blogs.blogs.find((blog) => blog.id === id);

    const [activeId, setActiveId] = useState(null);
    const headingRefs = useRef({});


    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntries = entries.filter(entry => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visibleEntries.length > 0 && visibleEntries[0].target) {
                    const activeId = visibleEntries[0].target.getAttribute('id');
                    if (activeId) {
                        setActiveId(activeId);
                        // console.log(activeId + ' is active');
                    }
                }
            },
            { rootMargin: '0px', threshold: 1.0 }
        );

        const refs = Object.values(headingRefs.current);
        refs.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            refs.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);


    const [hoveredCardId, setHoveredCardId] = useState(null);



    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, delay: 1 }}
            transition={{
                ease: 'easeInOut',
                duration: 0.6,
                delay: 0.15,
            }}
            className="container mx-auto mt-5 sm:mt-10"
        >


            {/* Project Header */}
            <div className='ml-10'>
                <p className="font-general-medium text-left text-evr-400 text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-12 sm:mt-12 mb-2">
                    {blog.blogHeader[0].title}
                </p>
                <p className="font-general-regular text-left text-evr-400 text-md sm:text-md text-ternary-dark dark:text-ternary-light mb-5 ml-1">
                    {blog.blogHeader[0].subtitle}
                </p>
                <div className="flex">
                    <div className="flex items-center mr-10">
                        <FiClock className="text-lg text-ternary-dark dark:text-ternary-light" />
                        <span className="font-general-regular text-evr-400 ml-2 leading-none text-primary-dark dark:text-primary-light">
                            {blog.blogHeader[0].publishDate}
                        </span>
                    </div>
                    <div className="flex items-center">
                        <FiTag className="text-lg text-ternary-dark dark:text-ternary-light" />
                        <span className="font-general-regular text-evr-400 ml-2 leading-none text-primary-dark dark:text-primary-light">
                            {blog.blogHeader[0].tags}
                        </span>
                    </div>
                </div>
            </div>

            {/* Project Info */}
            <div className="block sm:flex gap-0 sm:gap-10 mt-12 sm:ml-10">
                <div className="w-full sm:w-1/5 text-left ml-0">


                    {/* show content using detail.headings */}
                    <div className='mb-7 hidden sm:block sticky top-10'>
                        <p className="font-general-regular text-evr-400 text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
                            Content
                        </p>

                        {blog.details.map((detail) => {
                            return (
                                <div key={detail.id}>
                                    {detail.heading && <hr />}
                                    <h3 className={`font-general-regular text-evr-500 text-sm text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer ${activeId === `heading-${detail.heading}` ? 'font-bold text-evr-400' : ''}`}
                                        onClick={() => {
                                            const targetElement = document.getElementById(`heading-${detail.heading}`);
                                            if (targetElement) {
                                                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                            }
                                        }}
                                    >
                                        {detail.heading}
                                    </h3>
                                </div>

                            );
                        })}
                    </div>
                </div>

                {/*  Single blog right section */}
                <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0 mx-10 px-10">

                    {blog.details.map((details) => {
                        return (
                            <div key={details.id} >
                                {details.heading && (
                                    <h3 id={`heading-${details.heading}`} ref={(el) => (headingRefs.current[`heading-${details.heading}`] = el)} className="text-evr-400 font-general-regular text-primary-dark dark:text-primary-light text-xl font-bold mb-4 mt-4">
                                        {details.heading}
                                    </h3>
                                )}

                                {details.image && (
                                    <img
                                        src={details.image}
                                        alt={details.heading}
                                        style={{ maxHeight: '60vh' }}
                                        className="w-auto block mx-auto rounded-md mb-5 shadow-lg" />
                                )}


                                {details.code && (
                                    <SyntaxHighlighter language={details.code.language}>
                                        {details.code.code}
                                    </SyntaxHighlighter>
                                )}

                                <p className="text-evr-400 font-general-regular mb-6 text-md leading-loose">
                                    {details.details}
                                </p>

                                {details.numerical_list && (
                                    <ol className="list-decimal pl-4 mb-4 text-evr-500 font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
                                        {details.numerical_list.map((item, index) => (
                                            <li key={index}>
                                                <strong>{item.bullet}</strong> {item.details}
                                            </li>
                                        ))}
                                    </ol>
                                )}

                                {details.quote && (
                                    <blockquote className="mb-4 p-4 italic border-l-4 bg-evr-100 text-evr-500 border-evr-400 quote">
                                        <p className="mb-2">{details.quote}</p>
                                    </blockquote>
                                )}

                                {details.customSection && details.customSection.map((section, index) => (
                                    <>
                                        {section.type === 'video' && (
                                            <div className="video-container">
                                                <video controls src={section.url}></video>
                                            </div>
                                        )}
                                        {section.type === 'imageGallery' && (
                                            <div className="image-gallery">
                                                {section.images.map((image, imgIndex) => (
                                                    <img key={imgIndex} src={image.url} alt={image.alt} />
                                                ))}
                                            </div>
                                        )}
                                        {section.type === 'customHTML' && (
                                            <div className="custom-html" dangerouslySetInnerHTML={{ __html: section.htmlContent }}></div>
                                        )}
                                        {/* {section.type === 'infoCardsWithImages' && (
                                            <div className="grid md:grid-cols-2 gap-4 mb-10">
                                                {details.customSection[0].cardInfo.map((card) => (
                                                    <div className="group relative overflow-hidden border border-gray-400 rounded-md" key={card.id}>
                                                        <img src={card.img} alt={card.title} className="w-full transition-all duration-300 h-4/5 hover:h-1/5" />
                                                        <h2 className="text-left text-lg mt-3 ml-3 text-evr-400 transition-all duration-300">{card.title}</h2>
                                                        <ul className="ml-10 list-disc transition-all duration-300 text-evr-400 transform group-hover:block hidden">
                                                            {card.bullets.map((bullet, index) => (
                                                                <li key={index}>{bullet}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        )} */}


                                        {section.type === 'infoCardsWithImages' && (
                                            <div className="grid md:grid-cols-2 gap-6 mb-10" style={{ height: '40rem' }}>
                                                {details.customSection[0].cardInfo.map((card) => (
                                                    <div
                                                        className="relative overflow-hidden border border-gray-400 rounded-md group hover:scale-105 transition-all duration-300"
                                                        key={card.id}
                                                        onMouseOver={() => setHoveredCardId(card.id)}
                                                        onMouseOut={() => setHoveredCardId(null)}
                                                    >
                                                        <img
                                                            src={card.img}
                                                            alt={card.title}
                                                            className={`w-full transition-all duration-300 ease-in-out ${hoveredCardId === card.id ? 'image-hovered' : 'image-normal'}`}
                                                        />

                                                        <h2 className="text-left text-lg mt-3 ml-3 text-evr-400 font-bold transition-all duration-300">{card.title}</h2>

                                                        <ul className="absolute top-38 left-0 ml-10 list-disc transition-all duration-300 text-evr-400 transform group-hover:opacity-100 opacity-0">
                                                            {card.bullets.map((bullet, index) => (
                                                                <li key={index}>{bullet}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ))}

                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Related Projects */}
            <div className="mt-10 mb-10 md:mb-24 pt-10 sm:pt-14 sm:mt-20 border-t-2 border-primary-light dark:border-secondary-dark">
                <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-10 sm:mb-14 text-left">
                    {blog.RelatedBlogs.title}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-10">
                    {blog.RelatedBlogs.Blogs.map((blg) => {
                        return (

                            <Link to={`/blogs/${blg.id}`} aria-label="Single Project">
                                <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
                                    <div>
                                        <img
                                            src={blg.img}
                                            className="rounded-t-xl border-none h-40 md:h-52 w-full object-cover"
                                            alt="Single Project"
                                        />
                                    </div>
                                    <div className="text-center px-4 py-6">
                                        <p className="font-general-medium text-lg md:text-xl text-ternary-dark dark:text-ternary-light mb-2">
                                            {blg.title}
                                        </p>
                                        {/* <span className="text-lg text-ternary-dark dark:text-ternary-light">
                                            {blg.category}
                                        </span> */}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>

        </motion.div>
    );
};

export default Blog;
