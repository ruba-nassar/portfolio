import React from "react";
import { Col, Row } from "react-bootstrap";

import w from "../../Assets/TechIcons/web-development (2).svg";
import w2 from "../../Assets/TechIcons/responsive-design.svg";
import w3 from "../../Assets/TechIcons/uiux.svg";
import w4 from "../../Assets/TechIcons/brand.svg";
import w5 from "../../Assets/TechIcons/graphic.svg";
import w6 from "../../Assets/TechIcons/com.svg";
import w7 from "../../Assets/TechIcons/team.svg";







function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={w} alt="Web Development" />
        <div className="tech-icons-text">Web Development</div>
      </Col>
       <Col xs={4} md={2} className="tech-icons">
        <img src={w2} alt="Responsive Design" />
        <div className="tech-icons-text">Responsive Design</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={w3} alt="UI/UX Basics" />
        <div className="tech-icons-text">UI/UX Basics</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={w4} alt="Brand Identity" />
        <div className="tech-icons-text">Brand Identity</div>
      </Col>
       <Col xs={4} md={2} className="tech-icons">
        <img src={w5} alt="Graphic Design" />
        <div className="tech-icons-text">Graphic Design</div>
      </Col>
       <Col xs={4} md={2} className="tech-icons">
        <img src={w6} alt="Communication" />
        <div className="tech-icons-text">Communication</div>
      </Col>
       <Col xs={4} md={2} className="tech-icons">
        <img src={w7} alt="Teamwork" />
        <div className="tech-icons-text">Teamwork</div>
      </Col>
     
    </Row>
  );
}

export default Techstack;
