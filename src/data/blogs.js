import ReactDOMServer from 'react-dom/server';

import Image3 from '../images/mobile-project-2.jpg';
import Image4 from '../images/mobile-project-1.jpg';
import Image5 from '../images/web-project-1.jpg';
import Image6 from '../images/ui-project-2.jpg';
// import Image7 from '..../images/post-image-01.png';
import Image8 from '../images/reactHooks.jpg';
import default_view_scrolly_center_blog4 from '../data/blogs/blog4/scrolly_handlers_center_blog_4.js';
// import default_view_sc_1_blg4 from '../data/blogs/blog4/scrolly_center_1_blog4';
// import scrolly_events_sc_1_blg4 from '../data/blogs/blog4/scrolly_center_1_blog4.jsx';
import { default_view_sc_1_blg4, scrolly_events_sc_1_blg4 } from './blogs/blog4/scrolly_center_1_blog4.js';
import { scrolly_events_sl_1_blg4 } from './blogs/blog4/scrolly_left_1_blog4.js';



export const blogs = {
    "blogs": [
        {
            "id": "1",
            "Image": Image3,
            "blogHeader": [
                {
                    "title": "React Hooks and its features",
                    "publishDate": "June 20, 2024",
                    "tags": "UI / Frontend",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "In this article, I am going to talk about React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class. React Hooks are a great way to simplify your code and make it more readable. In this article, I am going to talk about the different types of React Hooks and how you can use them in your projects."
                },
                {
                    "heading": "Why React Hooks?",
                    "details": "In the past, we used to write class components to use state and other features. But with the introduction of React Hooks, we can now use state and other features in functional components. This makes our code cleaner and easier to read."
                },
                {
                    "heading": "Different types of React Hooks",
                    "image": Image8,
                    "details": "There are different types of React Hooks. Some of the most commonly used React Hooks are useState, useEffect, useContext, and useReducer. In this article, I am going to talk about these hooks in detail."
                },
                {
                    "heading": "Recent changes in React Hooks",
                    "customSection": [{
                        "type": "quote",
                        "quote": "React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class."
                    }]
                },
                {
                    "details": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illonecessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.",

                    "customSection": [{
                        "type": "code",
                        "language": "jsx",
                        "code": "import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}"
                    }],
                },
                {
                    "heading": "Improvements in React Hooks",
                    "image": Image4,
                    "details": "In this article, I am going to talk about some of the improvements in React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class."
                }
            ],
            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'Mobile UI',
                        img: Image4,
                    },
                    {
                        id: 2,
                        title: 'Web Application',
                        img: Image5,
                    },
                    {
                        id: 3,
                        title: 'UI Design',
                        img: Image6,
                    },
                    {
                        id: 4,
                        title: 'Kabul Mobile App UI',
                        img: Image3,
                    },
                ],
            },
        },
        {
            "id": "2",
            "Image": Image3,
            "blogHeader": [
                {
                    "title": "React Native vs Flutter",
                    "publishDate": "June 20, 2024",
                    "tags": "Mobile / Frontend",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "In this article, I am going to talk about React Native and Flutter. React Native and Flutter are two of the most popular frameworks for building mobile applications. In this article, I am going to compare these two frameworks and discuss their pros and cons."
                },
                {
                    "heading": "React Native",
                    "details": "React Native is a framework for building mobile applications using JavaScript and React. It was developed by Facebook and is used by companies like Facebook, Instagram, and Airbnb. React Native allows you to build mobile applications for both iOS and Android using a single codebase."
                },
                {
                    "heading": "Flutter",
                    "image": Image6,
                    "details": "Flutter is a framework for building mobile applications using Dart. It was developed by Google and is used by companies like Google, Alibaba, and Tencent. Flutter allows you to build mobile applications for both iOS and Android using a single codebase."
                },
                {
                    "heading": "Comparison",
                    "details": "In this article, I am going to compare React Native and Flutter based on various factors like performance, developer experience, community support, and more. I will also discuss which framework is better suited for different types of projects."
                },
                {
                    "heading": "Conclusion",
                    "details": "In this article, I have compared React Native and Flutter based on various factors like performance, developer experience, community support, and more. Both frameworks have their pros and cons, and the choice between them depends on the specific requirements of your project."
                }
            ],
            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'Mobile UI',
                        img: Image4,
                    },
                    {
                        id: 2,
                        title: 'Web Application',
                        img: Image5,
                    },
                    {
                        id: 3,
                        title: 'UI Design',
                        img: Image6,
                    },
                    {
                        id: 4,
                        title: 'Kabul Mobile App UI',
                        img: Image3,
                    },
                ],
            },
        },

        {
            "id": "3",
            "Image": Image3,
            "blogHeader": [
                {
                    "title": "Thinking Beyond Predictions in Healthcare",
                    "publishDate": "June 23, 2024",
                    "tags": "Machine Learning / AI",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "In the realm of healthcare, predictive algorithms have become a powerful tool, promising to identify at-risk patients and personalize treatment plans. But what if there's more to the story? My recent exploration of the AI in Healthcare course on Stanford University's Coursera platform delved into the exciting potential of Artificial Intelligence, but it also shed light on the limitations of solely relying on predictions. This blog post will explore the concept of thinking beyond predictions in healthcare, drawing on the insights gained from this thought-provoking course."
                },
                {
                    "heading": "3 Key Considerations",
                    "details": `                    
                    Not all AI solutions in healthcare are created equal. Here are 3 key questions to consider when building impactful ones:`,
                    "customSection": [{
                        "type": "numerical_list",
                        "numerical_list": [
                            {
                                "bullet": "Clinical Utility: ",
                                "details": "Will the AI's predictions actually lead to better care and outcomes for patients?"
                            },
                            {
                                "bullet": "Feasibility: ",
                                "details": "Is there enough support (resources, IT, staffing) to actually implement the AI solution in a real-world healthcare setting?"
                            },
                            {
                                "bullet": "Financial Impact: ",
                                "details": "Overall, will the AI solution save money, or will it be a financial burden?"
                            }
                        ]
                    }],
                },
                {
                    "details": `When it comes to clinical utility, the evaluation depends to two components: number needed to screen and number needed to treat.
                    Number needed to screen (NNS) is the number of patients that need to be screened to identify one "True Positive" patient. Number needed to treat (NNT) is the number of patients that need to be treated for one patient "to benefit". NNS depends on performance of the AI model and how well it is able to identify risky patients. The later depends upon intervention efficiency, not everyone the care management team reaches out takes action. The lower the NNS and NNT, the more clinically useful the AI solution is.
                    `,
                },
                {
                    "details": `The feasibility of an AI solution is dependent on the resources available to implement it. This includes IT infrastructure, staffing, and training. The financial impact of an AI solution is also important to consider. While AI solutions have the potential to save money in the long run, they can be expensive to implement initially. It's important to weigh the costs and benefits of an AI solution before deciding to implement it.`
                },
                {
                    "details": `There are few additional questions to consider when designing AI solutions for healthcare:`,
                    "numerical_list": [
                        {
                            "details": "What action can be taken based on the model output?",
                        },
                        {
                            "details": "Does a mitigating action (or therapy) exist?",
                        },
                        {
                            "details": "What is the ability to intervene?",
                        },
                        {
                            "details": "Who needs to take the action?",
                        },
                        {
                            "details": "What is the lead time offered by the prediction?",
                        },
                        {
                            "details": "What are the logistics and costs of the intervention?",
                        },
                        {
                            "details": "What are the incentives for acting on the output?",
                        }
                    ]
                },
                {
                    "heading": "Outcome Action Pairing",
                    "details": "Outcome can include disease diagnosis (e.g., cancer diagnosis), risk stratification (e.g., identify top risky patients), or event prediction (e.g., hospitalization, death). Action can include a change in therapy, a diagnostic test, or a referral to a specialist. The pairing of outcome and action is critical to the success of an AI solution in healthcare.",
                    "quote": "It's the combination of a good prediction and a clear action that makes AI truly helpful in healthcare."
                },
                {
                    "heading": "Net Benefit",
                    "details": "In this article, I am going to talk about some of the applications of machine learning and AI in various industries like healthcare, finance, retail, and more. I will also discuss how machine learning and AI are changing the world and how you can get started with these technologies."
                },
                {
                    "heading": "Conclusion",
                    "details": "In this article, I have discussed how machine learning and AI are changing the world and how you can get started with these technologies. Machine learning and AI are two of the most exciting fields in technology today, and they have the potential to revolutionize the way we live and work."
                }
            ],
            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'Mobile UI',
                        img: Image4,
                    },
                    {
                        id: 2,
                        title: 'Web Application',
                        img: Image5,
                    },
                    {
                        id: 3,
                        title: 'UI Design',
                        img: Image6,
                    },
                    {
                        id: 4,
                        title: 'Kabul Mobile App UI',
                        img: Image3,
                    },
                ],
            },
        },
        {
            "id": "4",
            "Image": Image3,
            "blogHeader": [
                {
                    "title": "Trajectory based adherence prediction",
                    "subtitle": "A new deep learning based approach which is something new and innovative!",
                    "publishDate": "July 04, 2024",
                    "tags": "Machine Learning / AI",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel rerum fuga ullam illo maxime, repudiandae architecto, libero veritatis atque ipsa ea iure! Qui, quis? Nisi ullam, unde, excepturi laudantium quas ex ratione et totam minima sequi quae fugit non optio quisquam ab autem animi error. Molestias, perspiciatis nemo distinctio rem eius suscipit iure cum dolore illo necessitatibus nobis sed veritatis! Deleniti recusandae debitis hic, non ratione minus doloremque nihil voluptatum earum! Nulla error eaque fuga perferendis temporibus, cumque aperiam dolorem adipisci praesentium quisquam deleniti dolore vero pariatur, eos voluptas iure laboriosam voluptatibus quaerat unde? Officiis cumque, dolorum fuga iusto soluta minima eos cupiditate, tempora quod corrupti maxime repellendus, ut reprehenderit sapiente consequatur reiciendis id voluptates commodi nobis earum ipsam officia."
                },
                {
                    "customSection": [{
                        "type": "infoCardsWithImages",
                        "cardInfo": [
                            {
                                id: 1,
                                title: '1. Historical Process',
                                bullets: [
                                    "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                                    "Eius explicabo ab odio quisquam?",
                                    "Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                                    "Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                                ],
                                img: Image4,
                            },
                            {
                                id: 2,
                                title: '2. New Process',
                                bullets: [
                                    "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                                    "Eius explicabo ab odio quisquam?",
                                    "Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                                    "Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                                ],
                                img: Image5,
                            },
                            {
                                id: 3,
                                title: '3. Streaming Process',
                                bullets: [
                                    "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                                    "Eius explicabo ab odio quisquam?",
                                    "Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                                    "Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                                    "Nostrum, commodi. Tempora asperiores architecto sit quae enim aperiam nemo eligendi, unde dolores omnis quia officiis laudantium tenetur molestiae quibusdam, magni consectetur temporibus."
                                ],
                                img: Image6,
                            },
                            {
                                id: 4,
                                title: '4. Performance Boost',
                                bullets: [
                                    "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                                    "Eius explicabo ab odio quisquam?",
                                    "Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                                    "Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                                    "Nostrum, commodi. Tempora asperiores architecto sit quae enim aperiam nemo eligendi, unde dolores omnis quia officiis laudantium tenetur molestiae quibusdam."
                                ],
                                img: Image3,
                            },
                        ],

                    }],
                    "details": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius explicabo ab odio quisquam? Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi. Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae! Nostrum, commodi. Tempora asperiores architecto sit quae enim aperiam nemo eligendi, unde dolores omnis quia officiis laudantium tenetur molestiae quibusdam, magni consectetur temporibus. Explicabo necessitatibus nam dolorem, numquam corporis et accusamus rem ipsam perferendis! Adipisci, magni quas. Consectetur eaque omnis tempore enim deleniti ullam earum quas cum dicta, est a delectus nulla voluptate mollitia."
                },
                {
                    "details": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius explicabo ab odio quisquam? Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi. Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae! Nostrum, commodi. Tempora asperiores architecto sit quae enim aperiam nemo eligendi, unde dolores omnis quia officiis laudantium tenetur molestiae quibusdam, magni consectetur temporibus. Explicabo necessitatibus nam dolorem, numquam corporis et accusamus rem ipsam perferendis! Adipisci, magni quas. Consectetur eaque omnis tempore enim deleniti ullam earum quas cum dicta, est a delectus nulla voluptate mollitia."
                },
                {
                    "heading": "What is a trajectory?",
                    "details": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius explicabo ab odio quisquam? Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi. Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae! Nostrum, commodi. Tempora asperiores architecto sit quae enim aperiam nemo eligendi, unde dolores omnis quia officiis laudantium tenetur molestiae quibusdam, magni consectetur temporibus. Explicabo necessitatibus nam dolorem, numquam corporis et accusamus rem ipsam perferendis! Adipisci, magni quas. Consectetur eaque omnis tempore enim deleniti ullam earum quas cum dicta."
                },
                {
                    "heading": "Data Preprocessing",
                    "details": "In this article, I am going to talk about some of the improvements in React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class."
                },
                {
                    "image": Image4
                },
                {
                    "heading": "Streaming",
                    "details": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo dicta ut, debitis iure soluta eligendi qui ipsam cupiditate error quis doloribus animi quidem sint veritatis. Cupiditate ullam sequi harum iusto! Ut, possimus amet? Harum commodi cum consequuntur placeat, rem delectus dolorem. Ad dicta quam nisi modi nobis ipsum nostrum commodi blanditiis incidunt quidem, soluta sunt distinctio, cupiditate quaerat perferendis adipisci a quibusdam hic! Quisquam, sunt. Dolor maxime animi aliquam iure. Provident, laboriosam. Temporibus, delectus soluta."
                },
                {
                    "image": Image4
                },
                {
                    "heading": "Interpretation",
                    "details": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo dicta ut, debitis iure soluta eligendi qui ipsam cupiditate error quis doloribus animi quidem sint veritatis. Cupiditate ullam sequi harum iusto! Ut, possimus amet? Harum commodi cum consequuntur placeat, rem delectus dolorem. Ad dicta quam nisi modi nobis ipsum nostrum commodi blanditiis incidunt quidem, soluta sunt distinctio, cupiditate quaerat perferendis adipisci a quibusdam hic! Quisquam, sunt. Dolor maxime animi aliquam iure. Provident, laboriosam. Temporibus, delectus soluta."
                },
                {
                    "customSection": [{
                        "type": "scrolly",
                        "position": "left",
                        "messages": [
                            "Message 1: Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                            "Message 2: Eius explicabo ab odio quisquam?",
                            "Message 3: Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                            "Message 4: Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                        ],
                        "scrolly_events": scrolly_events_sl_1_blg4
                    }
                    ]
                },
                {
                    "heading": "Performance",
                    "details": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo dicta ut, debitis iure soluta eligendi qui ipsam cupiditate error quis doloribus animi quidem sint veritatis. Cupiditate ullam sequi harum iusto! Ut, possimus amet? Harum commodi cum consequuntur placeat, rem delectus dolorem. Ad dicta quam nisi modi nobis ipsum nostrum commodi blanditiis incidunt quidem, soluta sunt distinctio, cupiditate quaerat perferendis adipisci a quibusdam hic! Quisquam, sunt. Dolor maxime animi aliquam iure. Provident, laboriosam. Temporibus, delectus soluta."
                },
                {
                    "customSection": [{
                        "type": "scrolly",
                        "position": "center",
                        "messages": [
                            "Message 1: Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                            "Message 2: Eius explicabo ab odio quisquam?",
                            "Message 3: Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                            "Message 4: Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                        ],
                        "default_html": `
                        <div id="graph-section">
                <svg width="100%" height="1600" viewBox="0 0 7329 2000" fill="none" id="traj"
                    xmlns="http://www.w3.org/2000/svg">
                    <g filter="url(#filter0_d_112_328)">
                        <rect x="4" width="100%" height="6400" fill="url(#paint0_linear_112_328)" />
                        <line x1="636.943" y1="950.089" x2="1012.94" y2="1201.09" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="863.701" y1="1608.83" x2="1007.7" y2="1202.83" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="867.89" y1="1606.61" x2="1434.89" y2="1755.61" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="1889.92" y1="1463.93" x2="1435.92" y2="1761.93" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="1891.39" y1="1460.14" x2="2004.39" y2="1907.14" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="2336.27" y1="1781.26" x2="2002.27" y2="1911.26" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="2910.5" y1="1508.16" x2="2336.5" y2="1781.16" stroke="#0ACF83" stroke-width="7" />
                        <line x1="3008.3" y1="1237.18" x2="2912.3" y2="1506.18" stroke="#0ACF83" stroke-width="7" />
                        <line x1="3234.52" y1="1002.43" x2="3007.52" y2="1238.43" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="3234.46" y1="999.486" x2="3309.46" y2="1504.49" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="3663.98" y1="1761.86" x2="3303.98" y2="1507.86" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="3896.27" y1="2032.82" x2="4146.27" y2="1719.82" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="4850.63" y1="1426.91" x2="5331.63" y2="1680.91" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="5608.66" y1="1939.6" x2="5327.66" y2="1686.6" stroke="#0ACF83" stroke-width="7" />
                        <line x1="5837.52" y1="1896.46" x2="5611.52" y2="1930.46" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="5953.2" y1="1637.41" x2="5840.2" y2="1894.41" stroke="#0ACF83" stroke-width="7" />
                        <line x1="6066.2" y1="1380.41" x2="5953.2" y2="1637.41" stroke="#0ACF83" stroke-width="7" />
                        <line x1="6179.2" y1="1123.41" x2="6066.2" y2="1380.41" stroke="#0ACF83" stroke-width="7" />
                        <line x1="6514.24" y1="1199.42" x2="6175.24" y2="1124.42" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="4399.16" y1="1405.5" x2="4849.16" y2="1426.5" stroke="#0ACF83" stroke-width="7" />
                        <line x1="4146.27" y1="1719.82" x2="4396.27" y2="1406.82" stroke="#0ACF83"
                            stroke-width="7" />
                        <line x1="3668.67" y1="1756.74" x2="3901.67" y2="2032.74" stroke="#0ACF83"
                            stroke-width="7" />
                        <circle cx="635.5" cy="952.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="1016.5" cy="1203.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="867.5" cy="1609.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="1434.5" cy="1758.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="1888.5" cy="1460.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="2001.5" cy="1907.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="2335.5" cy="1777.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="2908.5" cy="1504.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="3004.5" cy="1235.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="3231.5" cy="999.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="3305.5" cy="1504.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="3665.5" cy="1758.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="3898.5" cy="2034.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="4148.5" cy="1721.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="4398.5" cy="1408.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="4848.5" cy="1429.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="5329.5" cy="1683.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="5610.5" cy="1926.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="5836.5" cy="1892.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="5949.5" cy="1635.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="6062.5" cy="1378.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="6175.5" cy="1121.5" r="74" fill="#0ACF83" stroke="black" />
                        <circle cx="6514.5" cy="1195.5" r="74" fill="#0ACF83" stroke="black" />

                    </g>
                    <defs>
                        <filter id="filter0_d_112_328" x="0" y="0" width="7329" height="3178"
                            filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feColorMatrix in="SourceAlpha" type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                            <feOffset dy="4" />
                            <feGaussianBlur stdDeviation="2" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_112_328" />
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_112_328"
                                result="shape" />
                        </filter>
                        <linearGradient id="paint0_linear_112_328" x1="4099.81" y1="-5.84424e-05" x2="4081.4"
                            y2="3169.94" gradientUnits="userSpaceOnUse">
                            <stop stop-color="white" stop-opacity="0.67" />
                            <stop offset="0.414995" stop-color="#C7F8E5" stop-opacity="0.746161" />
                            <stop offset="0.655" stop-color="#ACEFD5" stop-opacity="0.77395" />
                            <stop offset="0.997686" stop-color="white" stop-opacity="0.83173" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
                        `,
                        "scrolly_events": scrolly_events_sc_1_blg4
                    }
                    ]
                },
                {
                    "heading": "Conclusion",
                    "details": "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo dicta ut, debitis iure soluta eligendi qui ipsam cupiditate error quis doloribus animi quidem sint veritatis. Cupiditate ullam sequi harum iusto! Ut, possimus amet? Harum commodi cum consequuntur placeat, rem delectus dolorem. Ad dicta quam nisi modi nobis ipsum nostrum commodi blanditiis incidunt quidem, soluta sunt distinctio, cupiditate quaerat perferendis adipisci a quibusdam hic! Quisquam, sunt. Dolor maxime animi aliquam iure. Provident, laboriosam. Temporibus, delectus soluta."
                },
                {
                    "customSection": [{
                        "type": "scrolly",
                        "position": "right",
                        "messages": [
                            "Message 1: Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                            "Message 2: Eius explicabo ab odio quisquam?",
                            "Message 3: Impedit incidunt voluptas eum, quos soluta perferendis commodi aut excepturi.",
                            "Message 4: Quos velit temporibus, illo, eligendi amet dolorem, molestias ipsa rerum dicta repellat vitae!",
                        ],
                        "scrolly_events": scrolly_events_sl_1_blg4
                    }
                    ]
                },


            ],
            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'Mobile UI',
                        img: Image4,
                    },
                    {
                        id: 2,
                        title: 'Web Application',
                        img: Image5,
                    },
                    {
                        id: 3,
                        title: 'UI Design',
                        img: Image6,
                    },
                    {
                        id: 4,
                        title: 'Kabul Mobile App UI',
                        img: Image3,
                    },
                ],
            },
        },
    ]
}