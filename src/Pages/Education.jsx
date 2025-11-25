import React from 'react'

const educationData = [
  {
    id: 1,
    degree: "B.Tech in Computer Science Engineering",
    college: "Rajadhani Institute of Engineering and Technology, Nagaroor",
    year: "2022 – 2025"
  },
  {
    id: 2,
    degree: "Diploma in Computer Hardware Engineering",
    college: "Government Polytechnic College, Attingal",
    year: "2020 – 2022"
  },
  {
    id: 3,
    degree: "Higer Secondary in Computer Science",
    college: "Raja Ravi Varma Higer Secondary School, Kilimanoor",
    year: "2018 – 2020"
  }
];

function Education() {
  return (
    <>
      <section className="education-section">

        {/* MAIN FLEX WRAPPER */}
        <div className="education-row">

          {/* LEFT SIDE — HEADING + CONTENT */}
          <div className="education-left">
            <h1 className="education-title">Education</h1>
<br /> <br /> <br />
            <div className="education-list">
              {educationData.map((edu) => (
                <div className="education-card" key={edu.id}>
                  <div className="edu-left">
                    <p className="edu-year">{edu.year}</p>
                  </div>

                  <div className="edu-right">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-college">{edu.college}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className="education-right">
            <img
              src="./src/assets/images/book.jpg"
              alt="Book Illustration"
              className="education-img"
            />
          </div>

        </div>
      </section>
    </>
  )
}

export default Education
