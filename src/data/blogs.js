
import Image3 from '../images/mobile-project-2.jpg';
import Image4 from '../images/mobile-project-1.jpg';
import Image5 from '../images/web-project-1.jpg';
import Image6 from '../images/ui-project-2.jpg';
// import Image7 from '..../images/post-image-01.png';
import Image8 from '../images/reactHooks.jpg';



export const blogs = {
    "blogs": [
        {
            "id": "1",
            "blogHeader": [
                {
                    "title": "React Hooks and its features",
                    "publishDate": "June 20, 2024",
                    "tags": "UI / Frontend",
                    "image": "Image1"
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
                    "quote": "React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class.",
                    "code": {
                        "language": "jsx",
                        "code": "import React, { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}"
                    },
                    "details": "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illonecessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea."
                },
                {
                    "heading": "Improvements in React Hooks",
                    "details": "In this article, I am going to talk about some of the improvements in React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class."
                }
            ],
            RelatedProject: {
                title: 'Related Projects',
                Projects: [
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
            "blogHeader": [
                {
                    "title": "React Native vs Flutter",
                    "publishDate": "June 20, 2024",
                    "tags": "Mobile / Frontend",
                    "image": "Image1"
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
            RelatedProject: {
                title: 'Related Projects',
                Projects: [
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
        }
    ]
}