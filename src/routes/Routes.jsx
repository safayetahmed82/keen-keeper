import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/homepage/homepage";
import Books from "../pages/books/Books";
import ErrorPage from "../pages/Errorpage/Errorpage";
import FriendDetails from "../pages/friendDetails/FriendDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element:<MainLayout></MainLayout>,
    children : [
      {
        index:true,
        element:<HomePage></HomePage>,
      },
      {
        path:'/books',
        element:<Books></Books>
      },
      {
        path : '/friendDetails/:id',
        Component: FriendDetails,
        loader : ()=> fetch ("/friendsData.json")
      }
    ],
    errorElement: <ErrorPage></ErrorPage>
  },
 
 
]);