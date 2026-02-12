import Home from "./pages/Home";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RegisterForm from "./components/regiseter";
import Navbar from "./components/Navbar";
import LoginForm from "./components/Login";

import './App.css'

function App() {
  
const router = createBrowserRouter([
  {
    path: "/",
    element: <div>
      <Navbar></Navbar>
      
      <Home></Home>     

    </div>,
  },
  {
    path:"/regester",
    element: <div>
      <Navbar></Navbar>
      <RegisterForm></RegisterForm>

    </div>
  },
  {
    path:"/login",
    element:<div>
      <Navbar></Navbar>
      <LoginForm></LoginForm>
      

    </div>
  }
]);
  

  return (
  <>
  
  <RouterProvider router={router} />,
  </>
  )
}

export default App
