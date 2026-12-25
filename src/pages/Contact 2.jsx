import React, { useRef } from 'react';
import NavbarComponent from '../component/NavbarComponent';
import ParticlesComponent from '../component/ParticlesComponent';
import emailjs from '@emailjs/browser';
import './contact.css';

function Contact() {
  // Create a reference to the form element
  const form = useRef();

  // Function to handle form submission and send email
  const sendEmail = (e) => {
    e.preventDefault(); // Prevent the default form submission behavior

    // Check if the message field is empty
    const message = form.current.message.value.trim();
    if (!message) {
      alert('Message is required. Please enter your message.');
      return;
    }

    // Use emailjs to send the form data
    emailjs
      .sendForm('service_z2n5mjb', 'template_zla1esu', form.current, {
        publicKey: 'olXOvIk_zpcs0fGOb',
      })
      .then(
        () => {
          console.log('SUCCESS!'); // Log success message
          alert('Email sent successfully!'); // Show confirmation popup
          form.current.reset(); // Clear the form fields
        },
        (error) => {
          console.log('FAILED...', error.text); // Log error message
          alert('Failed to send email. Please try again.'); // Show error popup
        },
      );
  };

  return (
    <div>
      {/* Render the particles background */}
      <ParticlesComponent className="particles"/>

      {/* Render the navigation bar */}
      <NavbarComponent />

      {/* Container for the contact section */}
      <div className='contact-container'>
        {/* Contact form */}
        <form ref={form} onSubmit={sendEmail}>
          <label>Name <span className='text-danger'>&#40;optional&#41;</span></label>
          <input className='contact-input' type="text" name="user_name" />
          <label>Email <span className='text-danger'>&#40;optional&#41;</span></label>
          <input className='contact-input' type="text" name="user_email" />
          <label>Message</label>
          <textarea name="message" required />
          <input type="submit" className='btn btn-primary' value="Send" />
        </form>
      </div>
    </div>
  );
}

export default Contact;