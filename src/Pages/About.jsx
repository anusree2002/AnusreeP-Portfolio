import React from 'react'

function About() {
  return (
    <>
<div className="about-wrapper">
  
  {/* LEFT SECTION */}
  <div className="about-left">
    <div className="aboutme-container">
      <h1 className="aboutme-title">Know Who I Am</h1>

      <p className="aboutme-text">
        Hi everyone! I'm <span className="highlight">Anusree P</span> from Trivandrum, India.
        I’m currently working as a 
        <span className="highlight"> MEA(R)N Stack Developer Intern at Luminar Technolab</span>.
        I completed my B.Tech in Computer Science Engineering and enjoy building meaningful
        and impactful applications.
      </p>

      <p className="aboutme-text">
        I’ve worked on projects ranging from adaptive sensory substitution devices to healthcare 
        data systems and embedded gas-detection solutions. These experiences helped me build strong 
        skills in problem-solving, software development, and modern tools like 
        <span className="highlight"> JavaScript</span>, <span className="highlight">C++</span>,
        <span className="highlight"> Java</span>, <span className="highlight">React</span>, 
        <span className="highlight">SQL</span>, and more.
      </p>

      <p className="aboutme-text">
        Outside of coding, I love keeping myself inspired through:
      </p>

      <ul className="aboutme-list">
        <li>📚 Learning New Tech & Tools</li>
        <li>🌍 Exploring New Places</li>
        <li>🎮 Playing Games</li>
        <li>🎧 Listening to Music</li>
      </ul>

      <p className="aboutme-quote">
        "Keep learning, stay curious, and build things that matter."
      </p>
    </div>
  </div>

  {/* RIGHT SECTION */}
  <div className="about-right">
    <img className="about-img" src="./src/assets/images/edited.png" alt="profile" />
  </div>

</div>
<div style={{textAlign:'center'}}>
  <h1 style={{color:'white', marginTop:'80px'}}>Professional <span style={{color:'purple'}}>Skillset</span></h1>
  <div style={{margin:'20px'}}>
    <button class="button1">C++</button>
    <button class="button1">Javascript</button>
    <button class="button1">React.Js</button>
    <button class="button1">Mongo DB</button>
    <button class="button1">Git</button>
    <br /><br />
    <button class="button1">Firebase</button>
    <button class="button1">Python</button>
    <button class="button1">Java</button>
    <button class="button1">C</button>
    <button class="button1">Tailwind CSS</button>
    <button class="button1">Material UI</button>

  </div>
</div>

    </>
  )
}

export default About
