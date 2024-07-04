import React, { useState, useEffect, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

import ImgInfoCards from './customContent/ImgInfoCards';


const BlogsContent = ({ blog }) => {
    const [activeId, setActiveId] = useState(null);
    const headingRefs = useRef({});

    const [hoveredCardId, setHoveredCardId] = useState(null);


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

    return (
        <>

            <div className="block sm:flex gap-0 sm:gap-10 mt-12 sm:ml-10">

                <div className="w-full sm:w-1/5 text-left ml-0">


                    <div className='mb-7 hidden sm:block sticky top-10'>
                        <p className="font-general-regular text-evr-400 text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
                            Content
                        </p>

                        {blog.details.map((detail) => {
                            return (
                                <div key={detail.id}>
                                    {detail.heading && <hr />}
                                    <h3 className={`font-general-regular text-evr-500 text-md text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer ${activeId === `heading-${detail.heading}` ? 'font-bold underline text-evr-400' : ''}`}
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
                                        {section.type === 'infoCardsWithImages' && (
                                            <ImgInfoCards cardInfo={details.customSection[0].cardInfo} />
                                        )}
                                    </>
                                ))}

                            </div>
                        );
                    })}
                </div>
            </div>
        </>

    )
}

export default BlogsContent