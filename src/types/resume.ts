export interface ResumeHeading {
  fullName: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface EducationEntry {
  id: string;
  school: string;
  location: string;
  degree: string;
  dateRange: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  dateRange: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  techStack: string;
  dateRange: string;
  bullets: string[];
}

export interface SkillRow {
  id: string;
  category: string;
  values: string;
}

export interface ResumeData {
  heading: ResumeHeading;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillRow[];
}

export const defaultResumeData: ResumeData = {
  heading: {
    fullName: "Jake Ryan",
    phone: "123-456-7890",
    email: "jake@su.edu",
    linkedin: "linkedin.com/in/jake",
    github: "github.com/jake",
  },
  education: [
    {
      id: "1",
      school: "Southwestern University",
      location: "Georgetown, TX",
      degree: "Bachelor of Arts in Computer Science, Minor in Business",
      dateRange: "Aug. 2018 -- May 2021",
    },
    {
      id: "2",
      school: "Blinn College",
      location: "Bryan, TX",
      degree: "Associate's in Liberal Arts",
      dateRange: "Aug. 2014 -- May 2018",
    },
  ],
  experience: [
    {
      id: "1",
      title: "Undergraduate Research Assistant",
      dateRange: "June 2020 -- Present",
      company: "Texas A&M University",
      location: "College Station, TX",
      bullets: [
        "Developed a REST API using FastAPI and PostgreSQL to store data from learning management systems",
        "Developed a full-stack web application using Flask, React, PostgreSQL and Docker to analyze GitHub data",
        "Explored ways to visualize GitHub collaboration in a classroom setting",
      ],
    },
    {
      id: "2",
      title: "Information Technology Support Specialist",
      dateRange: "Sep. 2018 -- Present",
      company: "Southwestern University",
      location: "Georgetown, TX",
      bullets: [
        "Communicate with managers to set up campus computers used on campus",
        "Assess and troubleshoot computer problems brought by students, faculty and staff",
        "Maintain upkeep of computers, classroom equipment, and 200 printers across campus",
      ],
    },
    {
      id: "3",
      title: "Artificial Intelligence Research Assistant",
      dateRange: "May 2019 -- July 2019",
      company: "Southwestern University",
      location: "Georgetown, TX",
      bullets: [
        "Explored methods to generate video game dungeons based off of The Legend of Zelda",
        "Developed a game in Java to test the generated dungeons",
        "Contributed 50K+ lines of code to an established codebase via Git",
        "Conducted a human subject study to determine which video game dungeon generation technique is enjoyable",
        "Wrote an 8-page paper and gave multiple presentations on-campus",
        "Presented virtually to the World Conference on Computational Intelligence",
      ],
    },
  ],
  projects: [
    {
      id: "1",
      name: "Gitlytics",
      techStack: "Python, Flask, React, PostgreSQL, Docker",
      dateRange: "June 2020 -- Present",
      bullets: [
        "Developed a full-stack web application using with Flask serving a REST API with React as the frontend",
        "Implemented GitHub OAuth to get data from user's repositories",
        "Visualized GitHub data to show collaboration",
        "Used Celery and Redis for asynchronous tasks",
      ],
    },
    {
      id: "2",
      name: "Simple Paintball",
      techStack: "Spigot API, Java, Maven, TravisCI, Git",
      dateRange: "May 2018 -- May 2020",
      bullets: [
        "Developed a Minecraft server plugin to entertain kids during free time for a previous job",
        "Published plugin to websites gaining 2K+ downloads and an average 4.5/5-star review",
        "Implemented continuous delivery using TravisCI to build the plugin upon new a release",
        "Collaborated with Minecraft server administrators to suggest features and get feedback about the plugin",
      ],
    },
  ],
  skills: [
    { id: "1", category: "Languages", values: "Java, Python, C/C++, SQL (Postgres), JavaScript, HTML/CSS, R" },
    { id: "2", category: "Frameworks", values: "React, Node.js, Flask, JUnit, WordPress, Material-UI, FastAPI" },
    { id: "3", category: "Developer Tools", values: "Git, Docker, TravisCI, Google Cloud Platform, VS Code, Visual Studio, PyCharm, IntelliJ, Eclipse" },
    { id: "4", category: "Libraries", values: "pandas, NumPy, Matplotlib" },
  ],
};
