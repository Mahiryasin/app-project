import React from 'react'
import { Link, useRouteError } from 'react-router';

function ErrorPage() {
    const error=useRouteError();
    let title="error";
    let message="bir hata olustu tekrar deneyiniz";

    console.log(error);

    if(error.status===404){
        title="Not found error";
        message=error.data;
    }
     if(error.status===500){
        title="Server error";
        message=error.data;
    }




  return (
    <div id='error'>
   <h1>{title}</h1>
   <p>{message}</p>
   <p>error code:{error.status}</p>
   <Link to={"/"}>Home page</Link>      
    </div>
  )
}

export default ErrorPage
