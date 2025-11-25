import React from 'react'
function Experience() {
  return (
    <>
     <h1 style={{textAlign:'center'}} className="exp-title">Experience</h1>
       <div className="exp-wrapper">
      {/* LEFT Illustration */}
      <div className="exp-left">
        <img
          src="./src/assets/images/lap.jpg" 
          alt="Laptop Illustration"
          className="exp-illustration"
        />
      </div>

      {/* RIGHT Experience Card */}
      <div className="exp-right">

        <div className="exp-card">
          <p className="exp-date">(July 2025 – Present)</p>
          <h2 className="exp-role">MEA(R)N Stack Developer Intern</h2>
          <h3 className="exp-company">Luminar Technolab</h3>
          <p className="exp-desc">
            Working on full-stack development using modern web technologies,
            building scalable applications, and improving hands-on experience in
            React, Node.js, and database-driven systems.
          </p>
        </div>
      </div>
    </div>
    </>
  )
}

export default Experience
