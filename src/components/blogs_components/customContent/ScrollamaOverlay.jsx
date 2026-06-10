import React, { useEffect, useState, useRef } from 'react';
import scrollama from 'scrollama';

const ScrollamaOverlay = ({ messages, default_svg, scrolly_events }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const figureRef = useRef(null);
    const stepRefs = useRef([]);

    // console.log(messages);
    // console.log(default_svg);

    useEffect(() => {
        const scroller = scrollama();

        const handleResize = () => {
            const stepH = Math.floor(window.innerHeight * 0.75);
            stepRefs.current.forEach(step => {
                step.style.height = `${stepH}px`;
            });

            const figureHeight = window.innerHeight / 1;
            // const figureMarginTop = (window.innerHeight - figureHeight) / 20;
            const figureMarginTop = 0;

            if (figureRef.current) {
                figureRef.current.style.height = `${figureHeight}px`;
                figureRef.current.style.top = `${figureMarginTop}px`;
            }

            scroller.resize();
        };

        // scrollama event handlers
        const handleStepEnter = ({ index, direction }) => {
            // setActiveIndex(index);
            // console.log(index, direction);
            // console.log('activeIndex: ', activeIndex);
            // when index and direction is not null
            if (index !== null && direction !== null) {
                setActiveIndex(index);
                scrolly_events(index, direction, '#chart_cside');
            }
        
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



    useEffect(() => {
        scrolly_events(0, 'initial', '#chart_cside');
      }, []);

    return (
        <>
            <hr className='border-t-2 border-base-content my-4' />
            <h2 className='my-4'>Scrollama Overlay: </h2>

            <main id="main_overlay" className='w-full sm:w-[140%] sm:-mx-[20%]'>
                <section id="scrolly_overlay" className="relative p-2">
                    <figure
                        ref={figureRef}
                        id="figure_overlay"
                        className="sticky left-0 w-full h-full z-0 flex justify-center items-center border"
                    >
                        {/* <p className="text-center p-4 top-1/2 left-1/2 text-8xl font-extrabold text-evr-500"> {activeIndex + 1} </p> */}


                        <div id="chart_cside">
                            {/* {

                                scrolly_events(activeIndex, 'initial', '#chart_cside')

                            } */}
                        </div>

                    </figure>

                    <article id="article_overlay" className="relative max-w-[100%]">
                        {[...Array(4)].map((_, i) => (
                            <div
                                ref={el => stepRefs.current[i] = el}
                                className={`step z-20 m-auto mb-8 text-base-content bg-black bg-opacity-0 ${i === activeIndex ? 'is-active' : ''}`}
                                data-step={i + 1}
                                key={i}
                            >
                                <p className={`sm:w-[50%] mx-auto text-center bg-base-100 p-4 text-md border-2 rounded-md border-base-content/30 text-base-content ${i === activeIndex ? '' : ''}`}>
                                    {messages[i]}
                                </p>
                            </div>
                        ))}
                    </article>
                </section>
            </main>

            <hr className='border-t-2 border-base-content my-4' />
        </>
    );
};

export default ScrollamaOverlay;