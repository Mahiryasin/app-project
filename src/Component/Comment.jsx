import React from 'react'

function Comment() {
  return (

    <div className='comment'>
   <span>Comment</span>
     <form>
     <div className='input'>
      <label htmlFor='email'>E-mail</label>
      <input type='email' name='email' id='email'></input>

     </div>
     <div className='input'>
      <label htmlFor='message'>Message</label>
       <textarea name='textarea' id='textarea'></textarea>
     </div>
     <button type='submit'>Send</button>
       

     </form>
        
    </div>
   
  )
}

export default Comment
