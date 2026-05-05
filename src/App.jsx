// import { useState } from 'react';
// import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';
// import './App.css';
// import HomePage from './pages/HomePage';
// import MainLayout from './layouts/MainLayout';
// import Blogs from './pages/Blogs';
// import NotFoundPage from './pages/NotFoundPage';
// import Blog from './pages/Blog';

// const router = createBrowserRouter(
//   createRoutesFromElements(

//     <Route path='/' element={<MainLayout />}>
//       <Route index element={<HomePage />} />

//       <Route path='/blogs' element={<Blogs />} />
//       <Route path='/blogs/:id' element={<Blog />} />
//       <Route path='*' element={<NotFoundPage />} />

//     </Route>

//   )
// );

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;

import {
  Route,
  createHashRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import MainLayout from "./layouts/MainLayout";
import Blogs from "./pages/Blogs";
import NotFoundPage from "./pages/NotFoundPage";
import Blog from "./pages/Blog";
import AboutMe from "./pages/AboutMe";

const router = createHashRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:id" element={<Blog />} />
      <Route path="/about" element={<AboutMe />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
