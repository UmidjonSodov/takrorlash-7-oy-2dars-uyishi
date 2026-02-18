import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./Layout";
import Home from "./Home";

const routes = createBrowserRouter([
    {
        element: <Layout/>,
        path: "/",
        children: [
            {
                path: '/',
                element: <Home/>
            },
            {
                element: <h1>Business</h1>,
                path: "/Business",
            },
            {
                element: <h1>Entertainment</h1>,
                path: "/Entertainment",
            },
            {
                element: <h1>General</h1>,
                path: "/General",
            },
            {
                element: <h1>Health</h1>,
                path: "/Health",
            },
            {
                element: <h1>Science</h1>,
                path: "/Science",
            },
            {
                element: <h1>Sports</h1>,
                path: "/Sports",
            },
            {
                element: <h1>Technology</h1>,
                path: "/Technology",
            },
        ],
    },
]);
function App() {

  
  return (
    <div>
        
        <RouterProvider router={routes}/>
    </div>
  )
}

export default App
