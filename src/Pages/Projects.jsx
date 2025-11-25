import React from 'react'
import ProjectCard from '../components/ProjectCard'
import tic from "../assets/tic.png";
import apple from "../assets/apple.png";
import choco from "../assets/choco.png";

function Projects() {
  return (
    <>
    <div style={{textAlign:'center', margin:'40px', color:'white'}}>
      <h1 >My Recent <span style={{color:'purple'}}>  Works</span></h1>
      <h4>Here are a few projects I've worked on recently.</h4>
    </div>
       <div className="project-container">
      <ProjectCard
        img={apple}
        title="Apple Store Clone"
        description="A modern and visually appealing Apple Store clone featuring sleek UI components, product showcases, and smooth transitions inspired by Apple’s design language."
        github="https://github.com/anusree2002/Apple-Store-Clone.git"
        demo="https://anusree2002.github.io/Apple-Store-Clone/"
      />

      <ProjectCard
        img={choco}
        title="Veloura Chocolate"
        description="Velora is a stylish chocolate shopping platform with an elegant UI that highlights premium chocolate collections. It includes category-wise browsing, product highlights, and a clean, user-friendly layout that makes exploring and selecting chocolates simple and enjoyable."
        github="https://github.com/anusree2002/Chocolate.git"
        demo="https://anusree2002.github.io/Chocolate/"
      />

      <ProjectCard
        img={tic}
        title="Tickify"
        description="Tickify is a React-powered ticket generator that allows users to instantly create event tickets with custom details. It features a clean interface with dynamic form handling, instant preview, and downloadable ticket output. Ideal for small events, meetups, or fun digital passes."
        github=""
        demo="https://transcendent-yeot-e06530.netlify.app/"
      />

    </div>
    </>
  )
}

export default Projects
