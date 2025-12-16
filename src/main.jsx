import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, BrowserRouter } from "react-router-dom";
import HomePage from "./homepage/homepage.jsx";
import { RouterProvider } from "react-router-dom";
import UserDetail from "./pages/userdetail.jsx";
import PrivateSetting from "./pages/privatesetting.jsx";
import DataCenter from "./pages/database.jsx";
import DataDetail from "./pages/datadetail.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      { path: "usercenter", element: <UserDetail /> },
      { path: "private", element: <PrivateSetting /> },
      { path: "database", element: <DataCenter /> },
      { path: "datadetail", element: <DataDetail /> },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
