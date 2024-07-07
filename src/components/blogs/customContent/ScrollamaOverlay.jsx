import React, { useEffect, useState, useRef } from 'react';
import scrollama from 'scrollama';

const ScrollamaOverlay = ({ messages, default_view }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const figureRef = useRef(null);
    const stepRefs = useRef([]);

    // console.log(messages);
    // console.log(default_view);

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
                <section id="scrolly_overlay" className="relative p-2">
                    <figure
                        ref={figureRef}
                        id="figure_overlay"
                        className="sticky left-0 w-full h-full z-0 flex justify-center items-center border"
                    >
                        {/* <p className="text-center p-4 top-1/2 left-1/2 text-8xl font-extrabold text-evr-500"> {activeIndex + 1} </p> */}

                        {/* show default view when activeIndex is 0 */}
                        {activeIndex === 0 ? (
                            <div dangerouslySetInnerHTML={{ __html: default_view }} />
                        ) : (
                            <p className="text-center p-4 top-1/2 left-1/2 text-8xl font-extrabold text-evr-500">
                                {activeIndex + 1}
                            </p>
                        )}

                    </figure>

                    <article id="article_overlay" className="relative max-w-[100%]">
                        {[...Array(4)].map((_, i) => (
                            <div
                                ref={el => stepRefs.current[i] = el}
                                className={`step z-20 m-auto mb-8 text-black bg-black bg-opacity-0 ${i === activeIndex ? 'is-active' : ''}`}
                                data-step={i + 1}
                                key={i}
                            >
                                <p className={`sm:w-[50%] mx-auto text-center bg-white p-4 text-xl border-2 border-gray-400 text-evr-400 ${i === activeIndex ? '' : ''}`}>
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