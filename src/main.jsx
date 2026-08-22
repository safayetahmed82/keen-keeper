import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {router} from './routes/Routes';
import {RouterProvider } from 'react-router';
import FriendProvider from './context/FriendContext';
import { ToastContainer } from 'react-toastify';





createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FriendProvider>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer />
    </FriendProvider>
  </StrictMode>,
)
