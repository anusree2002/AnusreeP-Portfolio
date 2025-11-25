import React from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaStackOverflow, FaFacebook } from "react-icons/fa6";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import emailjs from "emailjs-com";
import { useRef } from "react";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_cfbp45z",
      "template_eq87ido",
      form.current,
      "Hx8gPFGDTjWGpdDLE"
    )
    .then(() => {
      alert("Message Sent Successfully!");
    })
    .catch((err) => {
      alert("Failed to send message");
      console.log(err);
    });
  };
  return (
    <section className="contact-section" id="contact">

      <h2 className="contact-title" style={{textAlign:'center'}}>CONTACT WITH ME</h2>

      <div className="contact-container">

        {/* LEFT SIDE — FORM */}
        <div className="contact-form-box" style={{marginLeft:'200px'}}>
          <p className="contact-desc">
            If you have any questions or concerns, please don't hesitate to contact me.  
            I am open to any work opportunities that align with my skills and interests.
          </p>

              <form ref={form} onSubmit={sendEmail} className="contact-form">

            <label>Your Name:</label>
            <input type="text" name="user_name" required />

      <label>Your Email:</label>
      <input type="email" name="user_email" required />

      <label>Your Message:</label>
      <textarea name="message" required></textarea>

      <button className="send-btn" type="submit">SEND MESSAGE ✉</button>
          </form>
        </div>

        {/* RIGHT SIDE — INFO */}
        <div className="contact-info" style={{marginLeft:'200px', marginTop:'100px'}}>
          <p className="contact-info-item">
            <MdEmail className="contact-icon" /> anuanusreevlr@gmail.com
          </p>

          <p className="contact-info-item">
            <MdLocationOn className="contact-icon" /> Trivandrum, Kerala, India
          </p>

          <div className="contact-socials" style={{marginLeft:'70px'}}>
            <a href="https://github.com/anusree2002"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/anusreepushpan/"><FaLinkedin /></a>
          </div>
        </div>

        {/* SIDE LABEL */}
        <div className="vertical-label">CONTACT</div>
      </div>

    </section>
  );
}

export default Contact;
