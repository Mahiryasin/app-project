import React, { useEffect, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import Coursersdiv from './Coursersdiv';
import PersonIcon from '@mui/icons-material/Person';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';
import { useRouteLoaderData } from 'react-router';




function CoursesDetail() {
    const courses=useRouteLoaderData("course-details");
    const params=useParams();// id paramsa duser istedigin yerde kullan !!

   
      return (
        <div>
     {<h2>{ courses.title}</h2>}
        <div className='container-details'>
          { <img src={courses.image}></img> }
            <div className='right-box'>
             {<p>{courses.description}</p>}
                <div className='icons'>
                <div className='icons-details'>
            { <span>{courses.students}</span>}
                <PersonIcon/>
                </div>
                  <div className='icons-details'>
              {<span>{courses.likes}</span>}
                <ThumbUpIcon/>
                </div>
                  <div className='icons-details'>
             {<span>{courses.comments}</span>}
                <CommentIcon/>
                </div>
              
                </div>
            </div>
        </div>


        </div>
      )

    }



  

export default CoursesDetail

export  async function FindCourseById({params}){
    const course=await fetch("http://localhost:3005/posts/"+params.id);
    if(!course.ok){
      throw new Response("id bulunamadı !!",{status:404})
    }
    return course.json();

}
