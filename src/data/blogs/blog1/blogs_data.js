// // Import images
// import Image1 from '..../images/ui-project-1.jpg';
// import Image2 from '..../images/web-project-2.jpg';
import Image3 from './images/mobile-project-2.jpg';
import Image4 from './images/mobile-project-1.jpg';
import Image5 from './images/web-project-1.jpg';
import Image6 from './images/ui-project-2.jpg';
// import Image7 from '..../images/post-image-01.png';
import Image8 from './images/reactHooks.jpg';


export const singleProjectData = {
	ProjectHeader: {
		title: 'React Hooks and its features',
		publishDate: 'June 20, 2024',
		tags: 'UI / Frontend',
	},

	ProjectInfo: {
		ProjectDetails: [
			{
				id: 1,
				heading: 'Introduction',
				details:
					`In this article, I am going to talk about React Hooks.
					 React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class.
					 In this article, I am going to talk about React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features 
					 without writing a class.
					 `,
			},
			{
				id: 2,
				heading: 'Why React Hooks?',
				details:
					'In the past, we used to write class components to use state and other features. But with the introduction of React Hooks, we can now use state and other features in functional components. This makes our code cleaner and easier to read. In the past, we used to write class components to use state and other features. But with the introduction of React Hooks, we can now use state and other features in functional components. This makes our code cleaner and easier to read.',
			},
			{
				id: 3,
				image: Image8,
				details:
					'Different types of React Hooks. There are different types of React Hooks. Some of the most commonly used React Hooks are useState, useEffect, useContext, and useReducer. In this article, I am going to talk about these hooks in detail. There are different types of React Hooks. Some of the most commonly used React Hooks are useState, useEffect, useContext, and useReducer. In this article, I am going to talk about these hooks in detail.',
			},
			{
				id: 4,
				heading: 'Recent changes in React Hooks',
				quote: 'React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class.',
				code: {
					language: 'jsx',
					code: `
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`.trim(),
				},

				details:
					'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil vel illum asperiores dignissimos cumque quibusdam et fugiat voluptatem nobis suscipit explicabo, eaque consequatur nesciunt, fugit eligendi corporis laudantium adipisci soluta? Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt totam dolorum, ducimus obcaecati, voluptas facilis molestias nobis ut quam natus similique inventore excepturi optio ipsa deleniti fugit illo. Unde, amet! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum illo necessitatibus perspiciatis! Aperiam perferendis labore temporibus, eos culpa corporis recusandae quas, fuga voluptatibus nesciunt odit libero tenetur neque consequatur ea.',
			},
			{
				id: 5,
				heading: 'Improvements in React Hooks',
				details:
					'In this article, I am going to talk about some of the improvements in React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class. In this article, I am going to talk about some of the improvements in React Hooks. React Hooks are a new addition in React 16.8 that lets you use state and other React features without writing a class.',
			},
		],

	},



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
};
