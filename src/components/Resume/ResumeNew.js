// src/components/Resume/ResumeNew.js
import React from "react";

const pdfUrl = "/cv-templates.pdf";               // PDF in public/
const previewImg = "/cv-templates.png";            // Preview image in public/

export default function ResumeNew() {
  return (
    <section
      id="resume"
      className="py-28  text-white flex flex-col items-center"
      style={{ marginTop: "130px" }} // pushes section DOWN away from navbar
    >
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-semibold">My CV</h1>
        <p className="mt-2 text-gray-400">
          Download a printable copy or preview it below.
        </p>
      </div>

      {/* DOWNLOAD BUTTON */}
      <a
        href={pdfUrl}
        download="BoostServices_CV.pdf"
        className="mb-10 inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded font-medium shadow-lg transition"
      >
        ⤓ Download CV
      </a>
      <br/>
            <br/>
      <br/>


      {/* PREVIEW IMAGE — SMALLER + CENTERED */}
      <div className="flex justify-center w-full">
        <img
          src={previewImg}
          alt="CV Preview"
          className="rounded-lg shadow-2xl"
          style={{
            width: "60%",
            maxWidth: "650px",     // keeps it smaller
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
      </div>
    </section>
  );
}
