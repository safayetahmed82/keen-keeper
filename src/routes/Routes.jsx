import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/homepage/homepage";
import Books from "../pages/friends/Friends";
import ErrorPage from "../pages/Errorpage/Errorpage";
import FriendDetails from "../pages/friendDetails/FriendDetails";
import Friends from "../pages/friends/Friends";
import Stats from "../pages/Stats/Stats";

export const router = createBrowserRouter(
  [
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: "/friends",
        element: <Friends></Friends>,
      },
      {
        path: "/friendDetails/:id",
        Component: FriendDetails,
        loader: () => fetch(`${import.meta.env.BASE_URL}friendsData.json`),
      },
      {
        path: "/Stats",
        element: <Stats></Stats>,
      },
      
    ],
    errorElement: <ErrorPage></ErrorPage>,
  },
],
  {
    basename: "/keen-keeper/",
  }
);
