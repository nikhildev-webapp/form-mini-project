import React, { useState } from 'react'

const ContactForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    //handle form submit
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log('FormData:', { name, email, message });
        alert(`Thanks, ${name}! your message has been received`)
        setName('');
        setEmail('');
        setMessage('');
    }

  return (
      <>
          <form action="" onSubmit={handleSubmit} className='contact-form'>
              <h2>ContactUs</h2>
              <div>
                  <label htmlFor="">Name:</label>
                  <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
              </div>

              <div>
                  <label htmlFor="">Email:</label>
                  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
              </div>

              <div>
                  <label htmlFor="">Message:</label>
                  <textarea value={message} onChange={(e)=>setMessage(e.target.value)} required></textarea>
              </div>

              <button type='submit'>Submit</button>
          </form>
      </>
  )
}

export default ContactForm