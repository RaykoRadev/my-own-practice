import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import GetPost from "./GetPost";
import Home from "./Home";
import Details from "./Details";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            {
                path: "/posts",
                element: <GetPost />,
            },
        ],
    },
    {
        path: "/details/:id",
        element: <Details />,
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
