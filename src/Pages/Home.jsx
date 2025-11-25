import React from 'react'
import CodeCard from '../components/CodeCard';
import { BiSolidUserDetail } from "react-icons/bi";
import { FaDownload } from "react-icons/fa6";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Link } from 'react-router-dom';


function Home() {
  return (
    <>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "80px",
        color: "white",
      }}
    >
      {/* LEFT SECTION */}
      <div style={{ maxWidth: "500%" , marginLeft:'100px' }}>
        <h1>Hi There !</h1>
        <h1>
          I'M <span style={{ color: "purple" }}>ANUSREE P</span>
        </h1>
        <br />
<h2 className="typewriter-loop" style={{color:'gray'}}>MERN Stack Developer</h2>

<br /><br /><br />
<Link to='/contact'>
<button  className="btn-outline" style={{marginRight:'40px'}}><BiSolidUserDetail />Contact Me</button>
</Link>
<a 
  href="./src/assets/Anusree P resume.pdf" 
  download="Anusree_P_Resume.pdf"
>
  <button className="btn-gradient">
    Get Resume <FaDownload />
  </button>
</a>

      </div>
      

      {/* RIGHT SECTION */}
      <div>
        <CodeCard />
      </div>
    </div>
    

    {/* about section */}
    
    <div className="about-container">
      <h1 className="about-title">LET ME INTRODUCE MYSELF</h1>

      <p className="about-text">
        I’m a passionate Software Developer with a strong foundation in Computer Science 
        and hands-on experience across full-stack development, embedded systems, and 
        data-driven applications. I love turning real-world problems into efficient, scalable, 
        and user-focused solutions.
      </p>

      <p className="about-text">
        I’ve worked with technologies like <span className="highlight">JavaScript</span>, 
        <span className="highlight"> C</span>, <span className="highlight">C++</span>, 
        <span className="highlight"> Java</span>, and <span className="highlight">Python</span>, 
        and I’m familiar with frameworks such as <span className="highlight">React</span>, 
        <span className="highlight">Django</span>, and tools like 
        <span className="highlight"> Git</span> and <span className="highlight">SQL</span>. 
      </p>

      <p className="about-text">
        My experience spans building adaptive sensory devices, healthcare data systems, 
        and embedded gas-detection solutions — helping me strengthen problem-solving 
        and adaptability. Currently, as a 
        <span className="highlight"> MEA(R)N Stack Developer Intern at Luminar Technolab</span>, 
        I am sharpening my skills in building modern, scalable full-stack applications.
      </p>

      <p className="about-text">
        I enjoy working on web applications, creating intuitive interfaces, optimizing backend 
        logic, and exploring new frameworks. Whenever possible, I love building projects with 
        <span className="highlight"> React.js</span>, <span className="highlight">Node.js</span> and 
        other modern tools.
      </p>
    </div>
    <div style={{textAlign:'center', color:'white', marginTop:'100px'}}>
      <h1>Find Me On</h1>
      <h5>Feel free to <span style={{color:'purple'}}>connect</span> with me</h5>
      <ul class="wrapper" style={{marginTop:'-20px'}}>
  <li class="icon github">
    <span class="tooltip">GitHub</span>   
    <a href="https://github.com/anusree2002">
        <FaGithub style={{color:'black'}} />
    </a>
    
  </li>
  <li class="icon linkedin">
    <span class="tooltip">LinkedIn</span>
    <a href="https://www.linkedin.com/in/anusreepushpan/">
    <FaLinkedin style={{color:'black'}}/>
    </a>
    
  </li>
  <li class="icon instagram">
    <span class="tooltip">Instagram</span>
    <a href="https://www.instagram.com/a_nusree_e?igsh=emk1NmN0ZXAxazYz&utm_source=qr">
    <FaInstagram style={{color:'black'}}/>

    </a>
    
  </li>
</ul>

    </div>
    </>
  );
}
      

export default Home
