import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainRoot from './components/MainRoot/MainRoot.jsx';
import Banner from './components/Banner/Banner.jsx';
import Success from './components/Success/Success.jsx';
import Choose from './components/Choose/Choose.jsx';
import Plan from './components/Plan/Plan.jsx';
import Also from './components/Also/Also.jsx';

const router = createBrowserRouter ([
  {
    path: "/",
    Component: MainRoot,
    children: [
      { path: "/banner", Component: Banner},
      { path: "/success", Component: Success},
      { path: "/choose", Component: Choose},
      { path: "/plan", Component: Plan},
      { path: "/also", Component: Also},
    ]

  }
])


createRoot(document.getElementById('root')).render(
   <RouterProvider router={router} />,

)
