
import Contact from "./components/Contact";
import { createBrowserRouter } from "react-router";
import Rootlayout from "../src/layout/Rootlayout";
import Home from "./components/Home";
import About from "./components/About";
import Notfound from "./components/Notfound";
import Pokinfo from './components/Pokinfo';
import Pokcart from "./components/Pokcart";

export const router = createBrowserRouter([{
    path: '/',
    element: <Rootlayout></Rootlayout>,
    errorElement: <Notfound></Notfound>,
    children: [
        {
            index: true,
            element: <Home></Home>
        },
        {
            path: '/about',
            element: <About></About>
        },
        { path: '/contact', element: <Contact></Contact> },
        { path: 'pokinfo/:id', element: <Pokinfo></Pokinfo> },
        { path: '/cart', element: <Pokcart></Pokcart> }
    ]
}]);