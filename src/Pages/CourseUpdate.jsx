import React, { useEffect, useState } from 'react'
import { useRouteLoaderData, useParams } from 'react-router'
import CourseForm from '../Form/CourseForm'
function CourseUpdate() {
   const [object,setobject]=useState(null);
        const courses=useRouteLoaderData("course-details");
    
  return (
    <div>
        <CourseForm method={"PUT"} data={courses}/>
    </div>
  )
}

export default CourseUpdate