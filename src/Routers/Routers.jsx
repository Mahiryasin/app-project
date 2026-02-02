import { createBrowserRouter, Router, Routes } from "react-router"
import Navbar from '../Component/Navbar'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Courses, { CoursesApi } from '../Pages/Courses'
import Login from "../Pages/Login"
import NotFoundPage from "../Pages/NotFoundPage"
import SubLayout from "../Component/SubLayout"
import Comment from "../Component/Comment"
import Help from "../Component/Help"
import CoursesDetail from "../Pages/CoursesDetail"
import { FindCourseById } from "../Pages/CoursesDetail"
import Courserspage from "../Component/Courserspage"
import CourseUpdate from "../Pages/CourseUpdate"
import CourseCreate, { CourseAction } from "../Pages/CourseCreate"
import { deletepost } from "../Pages/Coursersdiv"
import ErrorPage from "../Pages/ErrorPage"

export const router=createBrowserRouter([
  {path:"/",element:<Navbar/>,errorElement:<ErrorPage/>,children:[// bunu mutlaka koyucak / alttakinleri yanına
    {index:true,element:<Home/>},
    {path:"Home",element:<Home/>},
    {path:"About",element:<About/>},
    {path:"Coursers",element:<Courserspage/>,children:[// bu routeda id verilerek loaderınına child routelar erisebilir.
     {index:true,element:<Courses/>,loader:CoursesApi},
     {id:"course-details",path:":id",children:[
      {path:"edit",element:<CourseUpdate/>,action:CourseAction},
     {index:true,element:<CoursesDetail/>},
     {path:"delete",action:deletepost}
     ] ,loader:FindCourseById},
     {path:"create",element:<CourseCreate/>,action:CourseAction},
    
     

    ]},
  
    {path:"SubLayout/",element:<SubLayout/>,children:[
        {path:"Comment",element:<Comment/>},
        {path:"Help",element:<Help/>}
    ]}
  ]},
  {path:"/Login",element:<Login/>},
  {path:"*",element:<NotFoundPage/>}
  
 
  
])