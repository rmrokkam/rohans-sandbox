import React, { useRef } from 'react';
import NavbarComponent from '../component/NavbarComponent';
import ParticlesComponent from '../component/ParticlesComponent';
import { ProjectData } from '../data/ProjectData.js';
import Cards from '../component/Cards';
import './Projects.css';

function Projects() {
  const ref = useRef(null);
  return (
    <div>
      <ParticlesComponent className="particles" />
      <NavbarComponent />
      <div ref={ref} className="projects-container">
        {ProjectData.map((d) => (
          <Cards key={d.id} data={d} />
        ))}
      </div>
    </div>
  );
}

export default Projects;