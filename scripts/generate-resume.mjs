import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "node:fs";
import path from "node:path";

async function generateResumePdf() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);

  const charcoal = rgb(0.078, 0.078, 0.075);
  const muted = rgb(0.43, 0.42, 0.4);
  const cobalt = rgb(0.122, 0.369, 1);
  const hairline = rgb(0.84, 0.82, 0.78);

  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: rgb(0.992, 0.99, 0.985),
  });

  const margin = 42;
  const contentWidth = width - margin * 2;
  let y = height - 42;

  const drawRule = (yPos) => {
    page.drawLine({
      start: { x: margin, y: yPos },
      end: { x: width - margin, y: yPos },
      thickness: 0.75,
      color: hairline,
    });
  };

  const wrapText = (text, font, size, maxWidth) => {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const drawSectionHeading = (title) => {
    y -= 7;
    page.drawText(title, {
      x: margin,
      y,
      size: 9.2,
      font: fontBold,
      color: cobalt,
    });
    y -= 5;
    drawRule(y);
    y -= 11;
  };

  // Header
  page.drawText("GAGAN", {
    x: margin,
    y,
    size: 22,
    font: fontBold,
    color: charcoal,
  });

  y -= 15;
  page.drawText(
    "LinkedIn: linkedin.com/in/gagan   |   GitHub: github.com/Gagan",
    {
      x: margin,
      y,
      size: 8.6,
      font: fontRegular,
      color: charcoal,
    }
  );
  y -= 12;
  page.drawText(
    "Email: gaganchaudhary.s2005@gmail.com   |   Mobile: +91 8979228704",
    {
      x: margin,
      y,
      size: 8.6,
      font: fontRegular,
      color: charcoal,
    }
  );

  y -= 10;
  drawRule(y);
  y -= 8;

  // Skills
  drawSectionHeading("SKILLS");
  const skills = [
    ["Languages:", "C++, JavaScript, C, SQL"],
    [
      "Frameworks:",
      "React.js, Next.js, Redux, Tailwind CSS, Three.js, Bootstrap, HTML5, CSS3",
    ],
    [
      "Tools/Platforms:",
      "Node.js, Express.js, MongoDB, MySQL, Socket.io, Docker, AWS, Git, GitHub",
    ],
    [
      "DevOps:",
      "AWS EC2, Docker, Docker Compose, Terraform, Ansible, GitHub Actions CI/CD, Nginx, Nagios",
    ],
    [
      "Soft Skills:",
      "Problem-Solving, Team Collaboration, Project Management, Adaptability",
    ],
  ];

  for (const [label, detail] of skills) {
    page.drawText(label, { x: margin, y, size: 8.5, font: fontBold, color: charcoal });
    const wrapped = wrapText(detail, fontRegular, 8.5, contentWidth - 95);
    wrapped.forEach((line, idx) => {
      page.drawText(line, {
        x: margin + 95,
        y: y - idx * 10.5,
        size: 8.5,
        font: fontRegular,
        color: charcoal,
      });
    });
    y -= wrapped.length * 10.5 + 3;
  }

  // Internship
  drawSectionHeading("INTERNSHIP");
  page.drawText("Vyloo Technologies Pvt. Ltd  |  Certificate", {
    x: margin,
    y,
    size: 9.4,
    font: fontBold,
    color: charcoal,
  });
  const internPeriod = "Jun 2025 - Jul 2025";
  page.drawText(internPeriod, {
    x: width - margin - fontRegular.widthOfTextAtSize(internPeriod, 8.4),
    y,
    size: 8.4,
    font: fontRegular,
    color: muted,
  });
  y -= 11;

  const internBullets = [
    "Worked on real-time development modules as part of the software engineering team.",
    "Demonstrated strong understanding of software development fundamentals and clean coding practices.",
    "Contributed to backend logic, debugging, and improving the performance of assigned modules.",
    "Delivered assigned tasks within deadlines while maintaining high coding standards and accuracy. Strengthened skills in C++, APIs, version control (Git), and problem-solving.",
    "Tech: C++, JavaScript, Git, APIs, MySQL",
  ];
  for (const pt of internBullets) {
    for (const line of wrapText(`- ${pt}`, fontRegular, 8.4, contentWidth - 8)) {
      page.drawText(line, { x: margin + 6, y, size: 8.4, font: fontRegular, color: charcoal });
      y -= 10.4;
    }
  }

  // Projects
  drawSectionHeading("PROJECTS");

  const projects = [
    {
      title: "Portfolio Website  |  Project",
      period: "Jul 2026 - Aug 2026",
      bullets: [
        "Developed a fully responsive personal portfolio website using React.js with a Node.js and Express.js.",
        "Designed dynamic UI sections including projects, skills, and contact form with smooth navigation and interactive elements.",
        "Built RESTful APIs to handle contact form submissions and integrated MongoDB for data storage.",
        "Implemented reusable React components and efficient state management for better performance.",
        "Tech: React.js, Node.js, Express.js, MongoDB, HTML5, CSS3, JavaScript (ES6).",
      ],
    },
    {
      title: "Medical Emergency Portal  |  Project",
      period: "May 2026 - Jun 2026",
      bullets: [
        "Architected a Full-Stack Healthcare Dispatch Platform using Next.js 15 and MongoDB, implementing JWT authentication and bcrypt password hashing.",
        "Developed Geospatial REST APIs integrating Google Places API to locate nearby hospitals within a 5 km radius and enable emergency ambulance dispatch.",
        "Engineered backend services for ambulance dispatch, appointment scheduling, digital medical records, and automated medication reminders.",
        "Containerized and deployed applications using Docker, Docker Compose, AWS EC2, and Nginx, automating infrastructure with Terraform, Ansible, GitHub Actions CI/CD.",
        "Tech: Next.js 15, Node.js, TypeScript, MongoDB, Mongoose, REST APIs, JWT, Google Places API, Docker, Docker Compose, AWS EC2, Terraform, Ansible, GitHub Actions, Nagios, Nginx.",
      ],
    },
  ];

  for (const proj of projects) {
    page.drawText(proj.title, { x: margin, y, size: 9.4, font: fontBold, color: charcoal });
    page.drawText(proj.period, {
      x: width - margin - fontRegular.widthOfTextAtSize(proj.period, 8.4),
      y,
      size: 8.4,
      font: fontRegular,
      color: muted,
    });
    y -= 11;
    for (const pt of proj.bullets) {
      for (const line of wrapText(`- ${pt}`, fontRegular, 8.3, contentWidth - 8)) {
        page.drawText(line, { x: margin + 6, y, size: 8.3, font: fontRegular, color: charcoal });
        y -= 10.2;
      }
    }
    y -= 3;
  }

  // Certificates
  drawSectionHeading("CERTIFICATES");
  const certs = [
    ["Oracle Data Platform 2025 Certified Foundations Associate  |  Certificate", "Jul 2026"],
    ["Ciphers School C++ & Data Structure and Algorithm  |  Certificate", "Jul 2025"],
    ["NPTEL cloud computing  |  Certificate", "Apr 2025"],
    ["FreeCodeCamp-Responsive Web design  |  Certificate", "Oct 2023"],
  ];
  for (const [cTitle, cDate] of certs) {
    page.drawText(`- ${cTitle}`, { x: margin + 4, y, size: 8.4, font: fontRegular, color: charcoal });
    page.drawText(cDate, {
      x: width - margin - fontRegular.widthOfTextAtSize(cDate, 8.3),
      y,
      size: 8.3,
      font: fontRegular,
      color: muted,
    });
    y -= 11;
  }

  // Achievements
  drawSectionHeading("ACHIEVEMENTS");
  const achs = [
    [
      "Earned top badges on Leetcode and 5 Star in C++ on HackerRank",
      "Apr 2026",
      "Validated expertise in C++ through elite badges and 5-star ratings.",
    ],
    [
      "Solved 200+ Data Structures & Algorithms Problems Across Multiple Platforms",
      "Mar 2026",
      "Mastered core DSA concepts by solving 200+ problems across LeetCode, Hacker Rank.",
    ],
  ];
  for (const [aTitle, aDate, aDesc] of achs) {
    page.drawText(`- ${aTitle}`, { x: margin + 4, y, size: 8.5, font: fontBold, color: charcoal });
    page.drawText(aDate, {
      x: width - margin - fontRegular.widthOfTextAtSize(aDate, 8.3),
      y,
      size: 8.3,
      font: fontRegular,
      color: muted,
    });
    y -= 10.5;
    page.drawText(`  ${aDesc}`, { x: margin + 8, y, size: 8.2, font: fontRegular, color: muted });
    y -= 11.5;
  }

  // Education
  drawSectionHeading("EDUCATION");
  const edus = [
    [
      "Lovely Professional University  |  Punjab, India",
      "Since Aug 2023",
      "Bachelor of Technology - Computer Science and Engineering; CGPA: 6.89",
    ],
    [
      "St. Paul's Sr. Secondary School  |  Mathura, India",
      "Apr 2021 - Mar 2022",
      "Intermediate; Percentage: 72.80 %",
    ],
    [
      "St. Paul's Sr. Secondary School  |  Mathura, India",
      "Apr 2019 - Mar 2020",
      "Matriculation; Percentage: 79.00 %",
    ],
  ];
  for (const [inst, eDate, sub] of edus) {
    page.drawText(`- ${inst}`, { x: margin + 4, y, size: 8.6, font: fontBold, color: charcoal });
    page.drawText(eDate, {
      x: width - margin - fontRegular.widthOfTextAtSize(eDate, 8.3),
      y,
      size: 8.3,
      font: fontRegular,
      color: muted,
    });
    y -= 10.5;
    page.drawText(`  ${sub}`, { x: margin + 8, y, size: 8.3, font: fontRegular, color: charcoal });
    y -= 11.5;
  }

  const outPath = path.join(process.cwd(), "public", "Gagan-Resume.pdf");
  const pdfBytes = await doc.save();
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF at ${outPath} (${pdfBytes.length} bytes)`);
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
