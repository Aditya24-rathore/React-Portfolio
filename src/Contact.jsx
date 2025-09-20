import React from 'react'
import "./contact.css"
import img1 from "./assets/contact.jpg"

function Contact() {
  return (
    <div id= "contact">
      <div className="leftcontact">
        <img src={img1} alt="" />
      </div>
      <div className="rightcontact">
        <form action="https://formspree.io/f/mblanzba" method='POST'>
          <input name='username' type="text" placeholder='Name' />
          <input type="email"  placeholder='Email' name='email'/>
          <textarea name="message" id="textarea" placeholder='Message'></textarea> <br />
          <input type="submit"  id='btn' value='submit' name='submit'/>
        </form>
      </div>
    </div>
  )
}

export default Contact