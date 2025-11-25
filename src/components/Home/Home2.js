import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
            I’m the creator behind Boost Services, where I help individuals and businesses bring their digital presence to life. I specialize in building custom portfolios, modern websites, brand identity revamps, and professionally designed CVs that truly represent your skills and goals.
              <br />
              <br />
              I focus on building  
              <i>
                <b className="purple">
                  {" "}
                 portfolio websites{" "}  , personal sites{" "}   , and business landing pages{" "}
                </b>
              </i>
             — all with modern UI, smooth interactions, and a branding style that feels consistent and intentional.
              <br />
              <br />
I also specialize in              <i>
                <b className="purple">
                  {" "}
                  rebranding{" "}
                </b>
              </i>
, helping clients refresh their image with new colors, typography, and messaging. And for those starting their journey, I design professional CVs that are visually clear, ATS-friendly, and easy to update.               <br />
              <br />
             
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
