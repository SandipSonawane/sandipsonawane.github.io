import React from 'react'

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import ImgInfoCards from './ImgInfoCards';
import ScrollamaMLSide from './ScrollamaMLSide';
import ScrollamaMRSide from './ScrollamaMRSide';
import ScrollamaOverlay from './ScrollamaOverlay';

const CustomContentHandler = ({ details }) => {
  // console.log(details);
  return (
    <>
      {details.customSection.map((customSection, index) => (
        <>
          {customSection.type === 'infoCardsWithImages' && (
            <ImgInfoCards cardInfo={customSection.cardInfo} />
          )}

          {customSection.type === 'code' && (
            <SyntaxHighlighter language={customSection.language}>
              {customSection.code}
            </SyntaxHighlighter>
          )}

          {customSection.type === 'quote' && (
            <blockquote className="mb-4 p-4 italic border-l-4 bg-evr-100 text-evr-500 border-evr-400 quote">
              <p className="mb-2">{customSection.quote}</p>
            </blockquote>
          )}

          {customSection.type === 'numerical_list' && (
            <ol className="list-decimal pl-4 mb-4 text-evr-500 font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
              {customSection.numerical_list.map((item, index) => (
                <li key={index}>
                  <strong>{item.bullet}</strong> {item.details}
                </li>
              ))}
            </ol>
          )}

          {customSection.type === 'scrolly' && customSection.position === 'left' && (
            <ScrollamaMLSide messages={customSection.messages} default_svg= {customSection.default_svg} scrolly_events= {customSection.scrolly_events} />
          )}

          {customSection.type === 'scrolly' && customSection.position === 'center' && (
            <ScrollamaOverlay messages={customSection.messages} default_svg= {customSection.default_svg} scrolly_events= {customSection.scrolly_events}/>
          )}

          {customSection.type === 'scrolly' && customSection.position === 'right' && (
            <ScrollamaMRSide messages={customSection.messages} default_svg= {customSection.default_svg} scrolly_events= {customSection.scrolly_events} />
          )}

          {customSection.type === 'custom_component' && (
            <customSection.component data={[21,51,51,53,50,50,50,50,35,78,87,27,12,15,75,72]} />
          )}
        </>
      )
      )}
    </>
  )
};

export default CustomContentHandler;