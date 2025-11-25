import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
           Hey there! I’m the person behind  <span className="purple">Boost Services</span>{" "}
           
          , where I help people level up their online presence with clean, modern, and good-looking designs. I create  {" "}
            <span className="purple">portfolios</span> {" "}
              ,
            <span className="purple"> websites</span> {" "}
              ,
            <span className="purple">  CVs</span> {" "}
              , and 

            <span className="purple"> rebranding packages</span> {" "}
            for anyone who wants to stand out a little more — whether you're a student, a creator, or a professional.

            <br />
            <br />
            When I’m not designing or building something new, you’ll usually find me:          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing around with new design ideas 🎨
            </li>
            <li className="about-activity">
              <ImPointRight /> Checking out cool websites for inspo 🌐
            </li>
            <li className="about-activity">
              <ImPointRight /> Helping friends fix their resumes and portfolios 😄
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
           “Everyone deserves a clean and confident digital identity.”
 {" "}
          </p>
          <footer className="blockquote-footer"> Boost Services</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
