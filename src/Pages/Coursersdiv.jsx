import React from 'react'
import { Link, useActionData, useNavigate } from 'react-router'
import { useSubmit } from 'react-router';
import { useParams } from 'react-router';
import { redirect } from 'react-router';
import { useNavigation } from 'react-router';

function Coursersdiv({course}) {

   const navigation=useNavigation();
 
    const usesubmit=useSubmit();

    const state=navigation.state=="submitting";
    const action_func=()=>{
     usesubmit(null,{
      method:"DELETE",
      action:"/Coursers/"+course.id+"/delete"// silme islemi hangi routa yonlendirilsin
     }
     )
    }
  return (
    <div className='Course-Box'>
        <img src={course.image}></img>
        <div className='right-container'>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <div className='links'>
            <Link to={`${course.id}`}>Details</Link>
            <Link to={`${course.id}/edit`}>Edit</Link>
            <button disabled={state} onClick={action_func}>Delete</button>
            </div>
            </div>
    </div>
  )
}

export default Coursersdiv

export async function deletepost({request,params}) {
  console.log("girdi");
  console.log(params.id);
 const method=request.method;

 let url="http://localhost:3005/post/"+params.id;

 const response=await fetch(url,{
  method:method,
  headers:{
      "Content-Type": "application/x-www-form-urlencoded",

  },
 });

 console.log(response.status)
 if(!response.ok){
  if(response.status===404){
    throw new Response("Methot not allowed",{status:405})
  }
 }
}




 


