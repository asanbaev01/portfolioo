import React from "react";
import "./port.css";
import oi5 from '../../assets/o.jpg'

function Port() {
  return (
    <div className="resume-container">
      <div className="resume-header">
        <div className="photo-wrapper">
          <img src={oi5}  alt="profile" />
        </div>

        <div className="header-text">
          <h1>Asanbaev<br />Asylbek</h1>
          <h3>Front-End Developer</h3>
        </div>
      </div>

      <div className="resume-body">

        <div className="left-side">

          <h2>About Me</h2>
          <p>
            I am a junior Front-End Developer with hands-on experience in
            JavaScript and React. Open to learning new technologies and
            building clean UI. Organized, responsible, and strong in teamwork.
          </p>

          <h2>Contact</h2>
          <ul className="contact">
            <li>📞 +996 708 891 232</li>
            <li>📧 asanbaevasylbek@gmail.com</li>
            <li>📍 Bishkek, Kyrgyzstan</li>
            <li>
              🔗 <a href="https://github.com/asanbaev01">github.com/asanbaev01</a>
            </li>
          </ul>

          <h2>Skills</h2>

          <h3>Coding Languages</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>

          <h3>Libraries & Tools</h3>
          <ul>
            <li>React</li>
            <li>Redux</li>
            <li>Git</li>
            <li>Axios</li>
            <li>GitHub</li>
          </ul>

          <h2>Education</h2>
          <p>
            <strong>Okurmen IT Academy</strong><br />
            Front-End Development<br />
            2025 (Jan – Dec)
          </p>

          <h2>Languages</h2>
          <ul>
            <li>Russian</li>
            <li>English</li>
          </ul>
        </div>
        <div className="right-side">
          <h2>Projects</h2>

          <div className="project">
            <h3>GLOBUS</h3>
            <p>
              A shopping-cart application with backend integration. Users can
              browse products, add to favorites, and manage their cart.
            </p>
          </div>

          <div className="project">
            <h3>PIZZA</h3>
            <p>
              A UI-focused project with interactive buttons and dynamic images.
              Clicking buttons opens popups and changes images.
            </p>
          </div>
          <div className="project">
            <h3>TODO LIST</h3>
            <p>
            In this project, the input is written with the value below
             the time and the button is underlined otherwise, when you
              click the delete button, it disappears.
            </p>
          </div>
           <div className="project">
            <h3>SWEETS</h3>
            <p>
          Cakes and cupcakes for 150 ₽/pc. with delivery to St.
           Petersburg Delicate cream of any color to choose from,
            wafer base We prepare orders of any complexity according
             to a photo or sketch
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Port;
