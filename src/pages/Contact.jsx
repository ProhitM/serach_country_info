import React from 'react'

export const Contact = () => {
    const handleFormSubmit = (formData)=>{
        // console.log(formData.entries())
        const formInputData = Object.fromEntries(formData.entries());
        console.log(formInputData)

    }
  return (
    <section className="section_contact">
        <h2 className="container_title">
            Contact Us
        </h2>

        <div className="contact_wrapper container">
        <form action={handleFormSubmit}>
            <input type="text" 
            className='form-control'
            placeholder='Enter Your Name' 
            name='username'
            required autoComplete='false'
            />

            <input
             type="email" 
            className='form-control'
            placeholder='Enter Your email' 
            name='email'
            required autoComplete='false'
 
            />

            <textarea
            className='form-control'
            rows="10"
            placeholder='Enter Your message' 
            name='message'
            required autoComplete='off'
            />
            <button type='submit'>Send</button>
        </form>
        </div>
    </section>
  )
}


