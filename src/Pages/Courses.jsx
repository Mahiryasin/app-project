import React from 'react'
import { useLoaderData } from 'react-router';
import Coursersdiv from './Coursersdiv';
import { useActionData } from 'react-router';

function Courses() {

     const coursers=useLoaderData();
     console.log(coursers);
       const action=useActionData();
      console.log(action);
  return (
    <div>
     <div className='Course-flex'>

       {coursers.map((key,index)=>{
        return <Coursersdiv key={index} course={key} />
       
      })}

     </div>
    
        </div>

    
  )
}

export default Courses

export async function CoursesApi(){
    const response=await fetch("http://localhost:3005/posts");
    if(!response.ok){
      throw new Response("Kurs listesi yuklenemedi",{status:500})
    }
    return response.json();
}
