import React from 'react'
import { Form, useActionData, useSubmit } from 'react-router-dom'
import { useFormik } from 'formik';
import { schema } from './Yup';


export default function CourseForm({method,data}) {

    const useaction=useActionData();
    console.log(useaction);
   
    const title=data ? data.title : "";
    const description=data ? data.description : "";
    const image=data ? data.image : ""
    const submit=useSubmit();
    
    const {values,handleChange,errors,handleBlur,touched,handleSubmit}=useFormik({
        initialValues:{
            title:title,
            description:description,
            image:image
        },
        validationSchema:schema,
        onSubmit:(values,action)=>{
            submit(values,{method:method})
          
        }
      
       
    })

    return (
        <Form className='Course-form' method={method} onSubmit={handleSubmit}>
           <div className='input'>
            <label htmlFor='text'>Title</label>
            <input type='text' name='title' id='title' onBlur={handleBlur} required  value={values.title} onChange={handleChange}/>
            {errors.title && touched.title  ? <p className='error'>{errors.title}</p>:null}
           </div>
           <div className='input'>
            <label htmlFor='text'>Description</label>
            <textarea id='description' value={values.description} onBlur={handleBlur}  onChange={handleChange} name='description' rows={5} required/>
            {errors.description && touched.description ? <p className='error'>{errors.description}</p>:null}
           </div>
           <div className='input'>
            <label htmlFor='text'>Image</label>
            <input type='text' value={values.image} onBlur={handleBlur} onChange={handleChange} name='image' id='image' required />
            {errors.image && touched.image ? <p className='error'>{errors.image}</p>:null}

           </div>
           <button type='submit'>Submit</button>
        </Form>
    )
}
