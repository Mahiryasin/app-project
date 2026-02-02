import React from 'react'
import CourseForm from '../Form/CourseForm'
import { redirect, useActionData } from 'react-router'

function CourseCreate() {
  const useaction=useActionData();
  console.log(useaction);


  return (
    <div>
        <CourseForm method={"POST"}/>
    </div>
  )
}

export default CourseCreate

export async  function CourseAction({request,params}){// useparmas demek params request ise form nesneleri
  console.log(request);
    const courses=await request.formData();
    console.log(courses);
    const Method_Type=request.method;
    let url="http://localhost:3005/posts";
      
    if(Method_Type==="PUT"){
      url+="/"+params.id;
    }
    const random=Math.random();
    const value=Number.parseInt((random*100));
    console.log(value);

    const form_object={
        title:courses.get("title"),
        image:`https://loremflickr.com/640/480/web,html?lock=${value+11}`,
        description:courses.get("description")

    };
  


try{
   const response=await  fetch(url,{
    method:"PUT",
    headers:{
      "Content-Type": "application/x-www-form-urlencoded",

},
body:JSON.stringify(form_object)

   })
 if(!response.ok){
  if(response.status==404){
    throw new  Response("error",{status:404});
  }
 }
 else if(response.ok){
  return redirect("/Coursers");
 }

}
 catch(error){
  console.log("error");
 }
  

    }
    

