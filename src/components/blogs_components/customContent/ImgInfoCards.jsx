import React, { useState, useEffect, useRef } from 'react';

const ImgInfoCards = ({ cardInfo }) => {
    const [hoveredCardId, setHoveredCardId] = useState(null);
    // console.log(cardInfo);
    return (
        <>
            <div className="grid md:grid-cols-2 gap-6 mb-10" style={{ height: '42rem' }}>
                {cardInfo.map((card) => (
                    <div
                        className="relative overflow-hidden border border-base-content/30 rounded-xl group hover:scale-105 transition-all duration-300"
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
        </>
    )
};

export default ImgInfoCards;