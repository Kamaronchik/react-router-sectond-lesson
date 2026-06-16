import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import './index.css';
import App from './App.jsx';
import Main from './pages/mainPage.jsx';
import Brand from './pages/brandPage.jsx';
import Product from './pages/advantagesPage.jsx';
import Club from './pages/clubPage.jsx';




const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Main />,
      },
      {
        path: "/brand-page",
        element: <Brand />,
      },
      {
        path: "/advantages-page",
        element: <Product />,
      },
      {
        path: "/club-page",
        element: <Club />,
      },

    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);