"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { jsPDF } from "jspdf";

const SITE = {
  name: "Dr. Steve Mwende",
  title: "Lecturer | Researcher | Software Developer",
  domain: "https://yourdomain.com",
  cvPdfUrl: ""
};

function SEO() {
  return (
    <>
      <title>{SITE.name} | Academic Portfolio</title>
      <meta name="description" content="Academic portfolio of Dr. Steve Mwende." />
    </>
  );
}

export default function Portfolio() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState("whatsapp");
  const [cvFile, setCvFile] = useState(null);

  const about = `Academic professional specializing in Mathematical Modelling, AI systems, and computational research.`;

  const achievements = [
    "Developed AI-based security detection system",
    "Published research in mathematical modelling applications",
    "Designed university registration automation system"
  ];

  const academicBackground = [
    "PhD in Mathematical Modelling",
    "MSc in Mathematical Modelling",
    "BSc in Mathematics & Computer Science"
  ];

  const professionalBackground = [
    "Lecturer – University level teaching",
    "Researcher – AI & Mathematical Systems",
    "Software Developer – Educational systems"
  ];

  const experiences = [
    {
      role: "Lecturer",
      org: "University",
      desc: "Teaching mathematics and supervising research projects"
    },
    {
      role: "Researcher",
      org: "AI & Modelling Lab",
      desc: "Developing computational models and AI systems"
    },
    {
      role: "Software Developer",
      org: "Tech Projects",
      desc: "Building intelligent academic and security systems"
    }
  ];

  const sendMessage = () => {
    const text = encodeURIComponent(`Hello, I am ${name}. ${message}`);

    if (method === "whatsapp") {
      window.open(`https://wa.me/254700000000?text=${text}`, "_blank");
    } else {
      window.location.href = `mailto:your@email.com?subject=Contact from ${name}&body=${text}`;
    }
  };

  // 📄 PDF GENERATOR
  const downloadCV = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text(SITE.name, 20, 20);

    doc.setFontSize(12);
    doc.text(SITE.title, 20, 30);

    doc.text("\nAbout:\n" + about, 20, 40);

    doc.text("\nAcademic Background:", 20, 70);
    academicBackground.forEach((item, i) => {
      doc.text("- " + item, 25, 80 + i * 10);
    });

    doc.text("\nAchievements:", 20, 120);
    achievements.forEach((item, i) => {
      doc.text("- " + item, 25, 130 + i * 10);
    });

    doc.save("Dr_Steve_Mwende_CV.pdf");
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-sky-300 to-blue-500 text-gray-900">
      <SEO />

      {/* NAVIGATION */}
      <div className="sticky top-0 z-50 flex flex-wrap justify-center gap-3 py-4 bg-white/40 backdrop-blur-md rounded-xl mb-10">
        <a href="#about"><Button>About</Button></a>
        <a href="#achievements"><Button>Achievements</Button></a>
        <a href="#academic"><Button>Academic</Button></a>
        <a href="#professional"><Button>Professional</Button></a>
        <a href="#experience"><Button>Experience</Button></a>
        <a href="#contact"><Button>Contact</Button></a>
      </div>

      {/* HERO */}
      <div className="text-center py-10">
        <img
          src="https://via.placeholder.com/180"
          alt="profile"
          className="w-40 h-40 mx-auto rounded-full border-4 border-white shadow-lg"
        />
        <h1 className="text-4xl font-bold mt-4">{SITE.name}</h1>
        <p className="mt-2">{SITE.title}</p>

        {/* CV BUTTONS */}
        <div className="mt-4 flex justify-center gap-3">
          <Button onClick={downloadCV}>⬇ Download CV (PDF)</Button>
        </div>
      </div>

      {/* EDITABLE CV UPLOAD SECTION */}
      <section className="max-w-4xl mx-auto mb-10">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">CV Upload (Editable Section)</h2>
            <p className="text-sm mb-3">
              You can upload your official CV here later (for hosting or linking).
            </p>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setCvFile(e.target.files[0])}
              className="w-full"
            />
            {cvFile && (
              <p className="text-sm mt-2">Uploaded: {cvFile.name}</p>
            )}
          </CardContent>
        </Card>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto mb-10">
        <Card><CardContent className="p-6"><h2 className="text-2xl font-bold mb-2">About Me</h2><p>{about}</p></CardContent></Card>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="max-w-4xl mx-auto mb-10">
        <Card><CardContent className="p-6"><h2 className="text-2xl font-bold mb-2">Achievements</h2><ul className="list-disc pl-5">{achievements.map(a => <li key={a}>{a}</li>)}</ul></CardContent></Card>
      </section>

      {/* ACADEMIC */}
      <section id="academic" className="max-w-4xl mx-auto mb-10">
        <Card><CardContent className="p-6"><h2 className="text-2xl font-bold mb-2">Academic Background</h2><ul className="list-disc pl-5">{academicBackground.map(a => <li key={a}>{a}</li>)}</ul></CardContent></Card>
      </section>

      {/* PROFESSIONAL */}
      <section id="professional" className="max-w-4xl mx-auto mb-10">
        <Card><CardContent className="p-6"><h2 className="text-2xl font-bold mb-2">Professional Background</h2><ul className="list-disc pl-5">{professionalBackground.map(p => <li key={p}>{p}</li>)}</ul></CardContent></Card>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-4xl mx-auto mb-10">
        <Card><CardContent className="p-6"><h2 className="text-2xl font-bold mb-4">Experience</h2><div className="space-y-4">{experiences.map(e => (<div key={e.role} className="border-l-2 pl-4"><h3 className="font-semibold">{e.role}</h3><p className="text-sm text-gray-600">{e.org}</p><p className="text-sm">{e.desc}</p></div>))}</div></CardContent></Card>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-4xl mx-auto mb-16">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Contact Me</h2>

            <input
              className="w-full p-2 border rounded mb-3"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <textarea
              className="w-full p-2 border rounded mb-3"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <select
              className="w-full p-2 border rounded mb-3"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option value="whatsapp">Send via WhatsApp</option>
              <option value="email">Send via Email</option>
            </select>

            <Button onClick={sendMessage} className="w-full">Send Message</Button>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t bg-white/30 backdrop-blur-md">
        <div className="flex justify-center gap-6 mb-3">
          <a href="mailto:your@email.com">Email</a>
          <a href="https://wa.me/254700000000">WhatsApp</a>
          <a href="https://linkedin.com">LinkedIn</a>
          <a href="https://github.com">GitHub</a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} {SITE.name}</p>
      </footer>

    </div>
  );
}
