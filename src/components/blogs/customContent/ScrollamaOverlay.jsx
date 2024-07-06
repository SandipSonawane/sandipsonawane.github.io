import React, { useEffect, useState, useRef } from 'react';
import scrollama from 'scrollama';

const ScrollamaOverlay = ({ messages }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const figureRef = useRef(null);
    const stepRefs = useRef([]);

    useEffect(() => {
        const scroller = scrollama();

        const handleResize = () => {
            const stepH = Math.floor(window.innerHeight * 0.75);
            stepRefs.current.forEach(step => {
                step.style.height = `${stepH}px`;
            });

            const figureHeight = window.innerHeight / 2;
            const figureMarginTop = (window.innerHeight - figureHeight) / 3;

            if (figureRef.current) {
                figureRef.current.style.height = `${figureHeight}px`;
                figureRef.current.style.top = `${figureMarginTop}px`;
            }

            scroller.resize();
        };

        // scrollama event handlers
        const handleStepEnter = ({ index, direction }) => {
            setActiveIndex(index);
            // console.log(index, direction);
        };

        scroller.setup({
            step: stepRefs.current,
            offset: 0.5,
            debug: false,
        }).onStepEnter(handleStepEnter);

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => {
            scroller.destroy();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <>
            <hr className='border-t-2 border-black my-4' />
            <h2 className='my-4'>Scrollama Overlay: </h2>

            <main id="main_overlay" className='w-full sm:w-[140%] sm:-mx-[20%]'>
                <section id="scrolly_overlay" className="relative bg-blue-200 p-2">
                    <figure
                        ref={figureRef}
                        id="figure_overlay"
                        className="sticky left-0 w-full h-full bg-[#035C67] z-0 flex justify-center items-center"
                    >
                        <p className="text-center p-4 top-1/2 left-1/2 text-8xl font-extrabold text-white">
                            {activeIndex + 1}
                        </p>
                    </figure>

                    <article id="article_overlay" className="relative max-w-[100%]">
                        {[...Array(4)].map((_, i) => (
                            <div
                                ref={el => stepRefs.current[i] = el}
                                className={`step z-20 m-auto mb-8 text-black bg-black bg-opacity-20 ${i === activeIndex ? 'is-active' : ''}`}
                                data-step={i + 1}
                                key={i}
                            >
                                <p className={`text-center p-4 text-xl border-4 border-solid border-evr-500 ${i === activeIndex ? 'bg-evr-200' : 'bg-[#3b3b3b]'}`}>
                                    {messages[i]}
                                </p>
                            </div>
                        ))}
                    </article>
                </section>
            </main>

            <hr className='border-t-2 border-black my-4' />
        </>
    );
};

export default ScrollamaOverlay;