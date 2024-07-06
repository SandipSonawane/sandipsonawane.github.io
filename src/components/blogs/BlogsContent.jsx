import React, { useState, useEffect, useRef } from 'react';

import ImgInfoCards from './customContent/ImgInfoCards';
import CustomContentHandler from './customContent/CustomContentHandler';
import ScrollamaMLSide from './customContent/ScrollamaMLSide';
import ScrollamaMRSide from './customContent/ScrollamaMRSide';
import ScrollamaOverlay from './customContent/ScrollamaOverlay';


const BlogsContent = ({ blog }) => {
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

                                <p className="text-evr-400 font-general-regular mb-6 text-md leading-loose">
                                    {details.details}
                                </p>

                                {details.customSection && (
                                    <CustomContentHandler details={details} />
                                )}

                            </div>
                        );
                    })}

                    <ScrollamaMLSide />
                    <ScrollamaMRSide />
                    <ScrollamaOverlay />

                </div>
            </div>
        </>

    )
};

export default BlogsContent;