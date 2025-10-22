// router.js
import { createBrowserRouter } from "react-router-dom";
import App from "../App";

const router = createBrowserRouter([
    { 
        path: "/", 
        element: <App /> 
    },
    { 
        path: "/home", 
        element: <div>Hello</div>
    },
]);

export default router;
