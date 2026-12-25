import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import './Home.css';

import ParticlesComponent from '../component/ParticlesComponent';
import NavbarComponent from '../component/NavbarComponent';
import SandComponent from '../component/Sand';
import LogoVideoColor from '../assets/sandbox_logo_video_color.mp4'

const sections = [
  { id: "home", title: "Home" },
  { id: "about", title: "About Me" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

function Home() {
  // const navigator = useNavigate();

  // const handleNavigation = (path) => {
  //   navigator(path);
  // }

  const [clicked, setClicked] = useState(false);

  return (
    <div>
        <ParticlesComponent className="particles"/>
        <NavbarComponent sections={sections} className='navbar' />
        <div className="home-container">
          <section id="home">
            <div className="home-title">
              <h1 className="text-white">Rohan's Sandbox</h1>
              <h3 className="text-secondary">Welcome to my portfolio website!</h3>
            </div>

            <div className="sandbox">
              {!clicked && (
                <div className='click-box' onMouseDown={() => setClicked(true)}>
                  {/* <img className='sandbox-logo' src={LogoColor} alt="Rohan Rokkam Logo" /> */}
                  <video className='sandbox-logo' autoPlay muted loop>
                    <source src={LogoVideoColor} />
                  </video>
                  {/* <p className='click-text'>Click Here<br/>Build Your Sandbox</p> */}
                </div>
              )}
              <SandComponent />
            </div>
          </section>
        </div>
    </div>
  );
}

export default Home;