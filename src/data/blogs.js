import ReactDOMServer from 'react-dom/server';

import Image3 from '../images/mobile-project-2.jpg';
import Image4 from '../images/mobile-project-1.jpg';
import Image5 from '../images/web-project-1.jpg';
import Image6 from '../images/ui-project-2.jpg';
import Image7 from '../images/post-image-01.png';
import Image8 from '../images/reactHooks.jpg';

import { scrolly_events_sc_1_blg4 } from './blogs/blog4/scrolly_center_1_blog4.js';
import { scrolly_events_sl_1_blg4 } from './blogs/blog4/scrolly_left_1_blog4.js';
import { scrolly_events_sr_1_blg4 } from './blogs/blog4/scrolly_right_1_blog4.js';
import BarChart from './blogs/blog4/BarChart.jsx';



export const blogs = {
    "blogs": [
        {
            "id": "1",
            "Image": Image4,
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
                    "description": 'An image showing different types of React Hooks',
                    "details": "There are different types of React Hooks. Some of the most commonly used React Hooks are useState, useEffect, useContext, and useReducer. In this article, I am going to talk about these hooks in detail."
                },
                {
                    "heading": "Recent changes in React Hooks",
                    "customSection": [{
                        "type": "quote",
                        "quote": `"React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class."`
                    }]
                },
                {
                    "details": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illonecessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.",

                    "customSection": [{
                        "type": "code",
                        "language": "python",
                        "code": "for i in range(10):\n    print(i) \nprint('Hello World') \nprint('Goodbye World')",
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
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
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
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
                    },
                ],
            },
        },

        {
            "id": "3",
            "Image": Image5,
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
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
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
                    "customSection": [{
                        "type": "custom_component",
                        "component": BarChart
                    }
                    ]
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
                        "scrolly_events": scrolly_events_sr_1_blg4
                    }
                    ]
                },


            ],
            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
                    },
                ],
            },
        },
        {
            "id": "5",
            "Image": Image6,
            "blogHeader": [
                {
                    "title": "AWS lambda and its features",
                    "subtitle": "A serverless computing service provided by Amazon as a part of the Amazon Web Services",
                    "publishDate": "July 13, 2024",
                    "tags": "Cloud",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "In this article, I am going to talk about AWS Lambda. AWS Lambda is a serverless computing service provided by Amazon as a part of the Amazon Web Services. It is a compute service that lets you run code without provisioning or managing servers. In this article, I am going to talk about the different features of AWS Lambda and how you can use it in your projects."
                },
                {
                    "heading": "Why AWS Lambda?",
                    "details": "In the past, we used to write code and deploy it on servers. But with the introduction of AWS Lambda, we can now run code without provisioning or managing servers. This makes our code cleaner and easier to read."
                },
                {
                    "heading": "Different features of AWS Lambda",
                    "details": "There are different features of AWS Lambda. Some of the most commonly used features of AWS Lambda are scalability, cost-effectiveness, and ease of use. In this article, I am going to talk about these features in detail."
                },
                {
                    "heading": "Recent changes in AWS Lambda",
                    "details": "AWS Lambda is a serverless computing service provided by Amazon as a part of the Amazon Web Services. It is a compute service that lets you run code without provisioning or managing servers."
                },
                {
                    "details": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illonecessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.",

                    "customSection": [{
                        "type": "code",
                        "language": "jsx",
                        "code": "import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n};"
                    }],
                },
                {
                    "heading": "Improvements in AWS Lambda",
                    "details": "In this article, I am going to talk about some of the improvements in AWS Lambda. AWS Lambda is a serverless computing service provided by Amazon as a part of the Amazon Web Services. It is a compute service that lets you run code without provisioning or managing servers."
                },
                {
                    "customSection": [{
                        "type": "code",
                        "language": "jsx",
                        "code": "import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n};"
                    }]
                },
                {
                    "heading": "Conclusion",
                    "details": "In this article, I have discussed how AWS Lambda is a serverless computing service provided by Amazon as a part of the Amazon Web Services. It is a compute service that lets you run code without provisioning or managing servers. AWS Lambda is a great way to simplify your code and make it more readable."
                },
            ],

            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
                    },
                ],
            },
        },
        {
            "id": "6",
            "Image": Image7,
            "blogHeader": [
                {
                    "title": "Attention Mechanism in Large Language Models",
                    // "subtitle": "A new deep learning based approach which is something new and innovative!",
                    "publishDate": "July 15, 2024",
                    "tags": "Machine Learning / AI",
                }
            ],
            "details": [
                {
                    "heading": "Introduction",
                    "details": "Attention mechanism is a key component of large language models.The self-attention mechanism in transformers enables models to concentrate on significant segments of the input data, akin to the human ability to focus on specific elements within a conversation or visual scene. In this article, I am going to explain how attention mechanism works and why it is important in large language models."
                },
                {
                    "heading": "Word Embeddings",
                    "details": `Word embeddings are a fundamental component of large language models (LLMs). They are continuous vector representations of words or tokens that capture their semantic meanings in a high-dimensional space.

                    Each word in the vocabulary is mapped to a unique vector in a high-dimensional space. These vectors are essentially lists of numbers that represent the word’s meaning in a way that the model can understand and process. 
                    `
                },
                {
                    "details": "Word embeddings capture relationships between words. For example, words with similar meanings (like “king” and “queen”) will have vectors that are close to each other in this high-dimensional space. This helps the model understand and generate text that is contextually relevant. During the training of an LLM, the model learns these embeddings by analyzing large amounts of text data. This process helps the model to understand the nuances of language, such as synonyms, analogies, and even some grammatical rules. In a natural language, same words can have different meanings based on a context. Simple word embeddings fail to take care of such nuance, and hence, we need attention mechanism."
                },
                {
                    "details": "There are two types of attention mechanisms: self-attention and multi-headed attention. Let's discuss them in detail."
                },
                {
                    "heading": "Self Attention",
                    "details": "Attention mechanism is important in large language models because it allows the model to focus on specific parts of the input sequence when generating the output. This helps the model generate more accurate and coherent outputs. Attention mechanism is also important for tasks like machine translation, where the model needs to focus on specific parts of the input sequence when generating the output sequence."
                },
                {
                    "heading": "Query, Key, and Value",
                    "details": "In self-attention mechanism, the input sequence is transformed into three vectors: query, key, and value. These concepts are analogous to retrival systems.",
                    "customSection": [{
                        "type": "bulleted_list",
                        "bulleted_list": [
                            {
                                "bullet": "Query: ",
                                "details": "The key vector is used to calculate the attention weights, which determine how much each word in the input sequence contributes to the output. When we search for a video on YouTube, the search query is the query vector."
                            },
                            {
                                "bullet": "Key: ",
                                "details": "The key vector is used to calculate the attention weights, which determine how much each word in the input sequence contributes to the output. When we search for a video on YouTube, the search query is the query vector."
                            },
                            {
                                "bullet": "Value: ",
                                "details": "The value vector is used to generate the output sequence. When we search for a video on YouTube, the search results are the value vector."
                            }

                           
                        ]
                    }],
                },
                {
                    "details": "These vectors are then used to calculate the attention weights, which determine how much each word in the input sequence contributes to the output. The attention weights are then used to generate the output sequence."
                },
                {

                },
                {
                    "heading": "Conclusion",
                    "details": "In this article, I have explained what attention mechanism is and how it works in large language models. Attention mechanism is a key component of large language models like GPT-3 and BERT, and it allows the model to focus on specific parts of the input sequence when generating the output. Attention mechanism is important for tasks like machine translation, where the model needs to focus on specific parts of the input sequence when generating the output sequence."
                }
            ],

            RelatedBlogs: {
                title: 'Related Blogs',
                Blogs: [
                    {
                        id: 1,
                        title: 'React Native vs Flutter',
                        img: Image4,
                        tags: 'UI / Frontend',
                    },
                    {
                        id: 2,
                        title: 'AWS lambda and its features',
                        img: Image5,
                        tags: 'Cloud',
                    },
                    {
                        id: 3,
                        title: 'Thinking Beyond Predictions in Healthcare',
                        img: Image6,
                        tags: 'Machine Learning / AI',
                    },
                    {
                        id: 4,
                        title: 'Trajectory based adherence prediction',
                        img: Image3,
                        tags: 'Machine Learning / AI',
                    },
                ],
            },
        }
    ]
}