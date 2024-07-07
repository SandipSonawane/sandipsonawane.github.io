import React, { useEffect, useState, useRef } from 'react';
import scrollama from 'scrollama';

const ScrollamaMLSide = ({ messages, default_svg, scrolly_events }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const figureRef = useRef(null);
    const stepRefs = useRef([]);

    // console.log(messages);


    // set width and height of the SVG
    var figure = document.querySelector('figure');
    var svg = document.querySelector('#chart_lside');

    // Set the SVG width to match the figure's width
    if (figure && svg) {
        var figureWidth = figure.offsetWidth;
        svg.setAttribute('width', figureWidth);
        var figureHeight = figure.offsetHeight;
        svg.setAttribute('height', figureHeight);
    }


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
            scrolly_events(index, direction, '#chart_lside');
        };

        scroller.setup({
            step: stepRefs.current,
            offset: 0.33,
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
            <h2 className='my-4'>Scrollama Message on Left Side: </h2>

            <main id="main_lside" className='w-full sm:w-[140%] sm:-mx-[20%] border'>
                <section id="scrolly_lside" className="relative grid grid-cols-[40%_60%] p-2">
                    <article id="article_lside" className="flex-1 relative pr-2 max-w-[100%]">
                        {[...Array(4)].map((_, i) => (
                            <div
                                ref={el => stepRefs.current[i] = el}
                                className={`step m-auto mb-8 bg-black bg-opacity-0 text-black border ${i === activeIndex ? 'is-active' : ''}`}
                                data-step={i + 1}
                                key={i}
                            >
                                <p className="mx-4 mt-[500px] text-center p-4 text-md text-evr-400 border-2 border-solid border-gray-400 bg-white rounded-md ">
                                    {messages[i]}
                                </p>
                            </div>
                        ))}
                    </article>

                    <figure
                        ref={figureRef}
                        id="figure_lside"
                        className="sticky w-full m-0 z-0 transform translate-x-0 translate-y-0 translate-z-0 border"
                    >



                        {/* <div >
                            {
                                activeIndex === 0 && (
                                    default_svg
                                        ? <div dangerouslySetInnerHTML={{ __html: default_svg }} />
                                        :
                                        <svg id="chart_lside">
                                            {scrolly_events(activeIndex, 'initial', '#chart_lside')}
                                        </svg>

                                )
                            }

                        </div> */}

                        <svg id="chart_lside">
                            {
                                activeIndex === 0 && (
                                    default_svg
                                        ? <div dangerouslySetInnerHTML={{ __html: default_svg }} />
                                        : scrolly_events(activeIndex, 'initial', '#chart_lside')
                                )
                            }

                        </svg>



                        {/* <p className="text-center p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl font-extrabold text-evr-500">
                            {activeIndex + 1}
                        </p> */}



                    </figure>
                </section>
            </main>

        </>
    );
};

export default ScrollamaMLSide;