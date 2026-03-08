import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const Landing = () => {
  return (
    <div className="font-barlow text-white relative">
      {/* Fixed Background — CSS gradient on mobile, video on desktop */}
      <div className="fixed inset-0 z-0 md:hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#0f0f23]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,30,114,0.25)_0%,_transparent_60%)] animate-[shimmer-drift_8s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(20,20,60,0.3)_0%,_transparent_60%)] animate-[shimmer-drift_10s_ease-in-out_infinite_reverse]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(80,40,140,0.08)_0%,_transparent_50%)] animate-[pulse-glow_6s_ease-in-out_infinite]" />
      </div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 hidden md:block"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_074215_04640ca7-042c-45d6-bb56-58b1e8a42489.mp4"
          type="video/mp4"
        />
      </video>

      {/* === HERO SECTION === */}
      <section className="relative z-10 w-full min-h-screen">
        {/* Transparent Navigation */}
        <nav className="flex items-center justify-between px-6 sm:px-12 py-5">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Resume<span className="font-instrument italic font-normal">Forge</span>
          </h1>
          <div className="hidden sm:flex items-center gap-1">
            <a href="#template" className="text-sm text-white/80 hover:bg-white/10 px-4 py-2 rounded-full transition-colors">
              Template
            </a>
            <a href="#features" className="text-sm text-white/80 hover:bg-white/10 px-4 py-2 rounded-full transition-colors">
              Features
            </a>
          </div>
          <Link
            to="/builder"
            className="text-sm font-medium bg-[#f8f8f8] text-[#171717] px-5 py-2 rounded-[2px] hover:bg-white transition-colors flex items-center gap-1.5"
          >
            Build Resume <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Hero Content */}
        <div className="flex flex-col items-center justify-center px-6 pt-20 sm:pt-28 pb-[250px]">
          {/* Featured Badge */}
          <div className="mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-1 py-1">
              <div className="bg-white/90 backdrop-blur-md text-[#171717] text-xs font-medium px-5 py-1.5 rounded-full flex items-center gap-1.5">
                ✦ Built on the Jake Gutierrez LaTeX Template
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <div className="relative max-w-4xl text-center px-6 py-4">
            <div className="absolute -top-2 -left-2 w-[7px] h-[7px] bg-white" />
            <div className="absolute -top-2 -right-2 w-[7px] h-[7px] bg-white" />
            <div className="absolute -bottom-2 -left-2 w-[7px] h-[7px] bg-white" />
            <div className="absolute -bottom-2 -right-2 w-[7px] h-[7px] bg-white" />

            <h2 className="text-4xl sm:text-6xl lg:text-[76px] font-bold text-white leading-[1.05] tracking-tight">
              The resume that
              <br />
              <span className="font-instrument italic font-normal">gets you hired</span>
            </h2>

            <p className="mt-6 text-white/75 text-base sm:text-lg max-w-lg mx-auto leading-relaxed font-light">
              The most popular ATS-friendly resume template — now as a live builder. No LaTeX needed.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/builder"
                className="inline-flex items-center justify-center gap-2 bg-[#f8f8f8] text-[#171717] font-medium px-7 py-3 rounded-[2px] hover:bg-white transition-colors text-sm"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Start Building
              </Link>
              <a
                href="#template"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-medium px-7 py-3 rounded-[2px] hover:bg-white/10 transition-colors text-sm"
              >
                See the Template
              </a>
            </div>
          </div>

          {/* Resume Preview Card */}
          <div className="relative mt-16 max-w-2xl w-full mx-auto">
            <div className="absolute -top-3 -left-3 w-[7px] h-[7px] bg-white" />
            <div className="absolute -top-3 -right-3 w-[7px] h-[7px] bg-white" />
            <div className="absolute -bottom-3 -left-3 w-[7px] h-[7px] bg-white" />
            <div className="absolute -bottom-3 -right-3 w-[7px] h-[7px] bg-white" />

            <div className="bg-white rounded-[2px] shadow-2xl shadow-black/40 overflow-hidden">
              <div className="resume-page p-6 sm:p-10 text-[9px] sm:text-[10.5px] leading-[1.3]">
                {/* Header */}
                <div className="text-center mb-2">
                  <h1 className="text-[16px] sm:text-[20px] font-bold mb-0.5">Jake Ryan</h1>
                  <p className="text-[8px] sm:text-[9.5px]">
                    123-456-7890 | <span className="text-blue-700 underline">jake@su.edu</span> | <span className="text-blue-700 underline">linkedin.com/in/jake</span> | <span className="text-blue-700 underline">github.com/jake</span>
                  </p>
                </div>

                {/* Education */}
                <div className="mt-2">
                  <div className="section-title !text-[10px] sm:!text-[11px]">Education</div>
                  <div className="flex justify-between"><span className="font-bold">Southwestern University</span><span>Aug. 2018 -- May 2021</span></div>
                  <div className="flex justify-between"><span className="italic">Bachelor of Arts in Computer Science, Minor in Business</span><span className="italic">Georgetown, TX</span></div>
                  <div className="flex justify-between mt-1"><span className="font-bold">Blinn College</span><span>Aug. 2014 -- May 2018</span></div>
                  <div className="flex justify-between"><span className="italic">Associate's in Liberal Arts</span><span className="italic">Bryan, TX</span></div>
                </div>

                {/* Experience */}
                <div className="mt-2">
                  <div className="section-title !text-[10px] sm:!text-[11px]">Experience</div>
                  <div className="flex justify-between"><span className="font-bold">Undergraduate Research Assistant</span><span>June 2020 -- Present</span></div>
                  <div className="flex justify-between"><span className="italic">Texas A&M University</span><span className="italic">College Station, TX</span></div>
                  <ul className="mt-0.5">
                    <li>Developed a REST API using FastAPI and PostgreSQL to store data from learning management systems</li>
                    <li>Developed a full-stack web application using Flask, React, PostgreSQL and Docker to analyze GitHub data</li>
                    <li>Explored methods to generate dependencies among sequential caused by implicit memory dependencies</li>
                  </ul>

                  <div className="flex justify-between mt-1.5"><span className="font-bold">Information Technology Support Specialist</span><span>Sep. 2018 -- Present</span></div>
                  <div className="flex justify-between"><span className="italic">Southwestern University</span><span className="italic">Georgetown, TX</span></div>
                  <ul className="mt-0.5">
                    <li>Communicate with managers to set up campus dependencies using Campus Map Embedded498 in software</li>
                    <li>Assess and troubleshoot computer problems brought by students, extract and maintain 7 updated dependencies</li>
                  </ul>

                  <div className="flex justify-between mt-1.5"><span className="font-bold">Artificial Intelligence Research Assistant</span><span>May 2019 -- July 2019</span></div>
                  <div className="flex justify-between"><span className="italic">Southwestern University</span><span className="italic">Georgetown, TX</span></div>
                  <ul className="mt-0.5">
                    <li>Explored methods to generate dependencies among 900+ recipes using the Word2Vec algorithm</li>
                    <li>Collaborated with stakeholders to design an ideation for a Chatbot to extract key dependencies from dialogue</li>
                  </ul>
                </div>

                {/* Projects */}
                <div className="mt-2">
                  <div className="section-title !text-[10px] sm:!text-[11px]">Projects</div>
                  <div className="flex justify-between"><span className="font-bold">Gitlytics</span> | <span className="italic text-[8px] sm:text-[9px]">Python, Flask, React, PostgreSQL, Docker</span><span>June 2020 -- Present</span></div>
                  <ul className="mt-0.5">
                    <li>Developed a full-stack web application using with Flask serving a REST API with React as the frontend</li>
                    <li>Implemented GitHub OAuth to get data from user's repositories</li>
                    <li>Visualized GitHub data to show commit statistics and contributions of each member</li>
                  </ul>

                  <div className="flex justify-between mt-1.5"><span className="font-bold">Simple Paintball</span> | <span className="italic text-[8px] sm:text-[9px]">Spigot API, Java, Maven, TravisCI, Git</span><span>May 2020 -- July 2020</span></div>
                  <ul className="mt-0.5">
                    <li>Developed a Minecraft server plugin to entertain kids during extract extract extract extract</li>
                    <li>Published plugin to websites extract extract extract extract extract extract</li>
                  </ul>
                </div>

                {/* Technical Skills */}
                <div className="mt-2">
                  <div className="section-title !text-[10px] sm:!text-[11px]">Technical Skills</div>
                  <div><span className="font-bold">Languages</span>: Java, Python, C/C++, SQL (Postgres), JavaScript, HTML/CSS, R</div>
                  <div><span className="font-bold">Frameworks</span>: React, Node.js, Flask, JUnit, WordPress, Material-UI, FastAPI</div>
                  <div><span className="font-bold">Developer Tools</span>: Git, Docker, TravisCI, Google Cloud Platform, VS Code, Visual Studio, PyCharm, IntelliJ, Eclipse</div>
                  <div><span className="font-bold">Libraries</span>: pandas, NumPy, Matplotlib</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === STATS SECTION — transparent, video shows through === */}
      <section id="template" className="relative z-10 py-24 sm:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-medium">Why This Template</p>
            <h3 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
              One template. <span className="font-instrument italic font-normal">Thousands of offers.</span>
            </h3>
            <p className="mt-5 text-white/60 max-w-2xl mx-auto leading-relaxed">
              Jake Gutierrez's LaTeX resume template is the most forked resume template on GitHub. 
              Used by engineers at Google, Meta, Amazon, and top startups worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { stat: "50K+", label: "GitHub Stars & Forks", desc: "The most popular resume template in the developer community" },
              { stat: "ATS", label: "Optimized Format", desc: "Passes every applicant tracking system with clean, parseable formatting" },
              { stat: "1-Click", label: "PDF Download", desc: "Export a pixel-perfect PDF that matches the original LaTeX output" },
            ].map((item) => (
              <div key={item.label} className="border border-white/10 bg-black/40 p-6 rounded-[2px]">
                <p className="text-3xl font-bold text-white mb-1">{item.stat}</p>
                <p className="text-sm font-medium text-white/80 mb-2">{item.label}</p>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section id="features" className="relative z-10 py-24 sm:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 font-medium">How It Works</p>
          <h3 className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-16">
            Three steps to <span className="font-instrument italic font-normal">your perfect resume</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Fill in your details", desc: "Use the intuitive form editor to add your education, experience, projects, and skills." },
              { step: "02", title: "Preview in real-time", desc: "Watch your resume update instantly in the live preview panel as you type." },
              { step: "03", title: "Download as PDF", desc: "One click to export a pixel-perfect PDF ready to send to recruiters." },
            ].map((item) => (
              <div key={item.step} className="text-left border border-white/10 bg-black/40 p-6 rounded-[2px]">
                <p className="text-xs text-white/30 font-bold mb-3">{item.step}</p>
                <p className="text-lg font-semibold text-white mb-2">{item.title}</p>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <Link
              to="/builder"
              className="inline-flex items-center justify-center gap-2 bg-[#f8f8f8] text-[#171717] font-medium px-8 py-3.5 rounded-[2px] hover:bg-white transition-colors text-sm"
            >
              Build Yours Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            ResumeForge — Built on the Jake Gutierrez LaTeX template
          </p>
          <Link
            to="/builder"
            className="text-xs text-white/50 hover:text-white transition-colors"
          >
            Open Builder →
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
