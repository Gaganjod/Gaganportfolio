import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "node:fs";
import path from "node:path";

async function generateResumePdf() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);

  const ink = rgb(0.11, 0.12, 0.14);
  const muted = rgb(0.28, 0.31, 0.36);
  const accentBlue = rgb(0.118, 0.345, 0.78);
  const hairline = rgb(0.76, 0.8, 0.86);

  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: rgb(1, 1, 1),
  });

  const margin = 36;
  const contentWidth = width - margin * 2;
  let y = height - 38;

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

  const drawRightText = (text, yPos, size, font = fontRegular, color = ink) => {
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: width - margin - textWidth,
      y: yPos,
      size,
      font,
      color,
    });
  };

  const drawSectionHeading = (title) => {
    y -= 9;
    page.drawText(title, {
      x: margin,
      y,
      size: 10.2,
      font: fontBold,
      color: accentBlue,
    });
    y -= 5;
    drawRule(y);
    y -= 13;
  };

  const drawRichBullet = (
    boldPrefix,
    restText,
    { fontSize = 9.0, lineHeight = 11.6, prefixColor = accentBlue } = {}
  ) => {
    const bulletChar = "\u2022 ";
    const bulletW = fontBold.widthOfTextAtSize(bulletChar, fontSize);
    page.drawText(bulletChar, {
      x: margin + 4,
      y,
      size: fontSize,
      font: fontBold,
      color: accentBlue,
    });

    const startX = margin + 4 + bulletW;
    const maxW = contentWidth - 4 - bulletW;

    if (boldPrefix) {
      page.drawText(boldPrefix, {
        x: startX,
        y,
        size: fontSize,
        font: fontBold,
        color: prefixColor,
      });
      const bpW = fontBold.widthOfTextAtSize(boldPrefix, fontSize) + 4;
      const firstMaxW = maxW - bpW;
      const words = restText.split(/\s+/);
      let firstLine = "";
      let idx = 0;
      while (idx < words.length) {
        const cand = firstLine ? `${firstLine} ${words[idx]}` : words[idx];
        if (fontRegular.widthOfTextAtSize(cand, fontSize) <= firstMaxW) {
          firstLine = cand;
          idx++;
        } else {
          break;
        }
      }
      if (firstLine) {
        page.drawText(firstLine, {
          x: startX + bpW,
          y,
          size: fontSize,
          font: fontRegular,
          color: ink,
        });
      }
      y -= lineHeight;

      const remaining = words.slice(idx).join(" ");
      if (remaining) {
        for (const line of wrapText(remaining, fontRegular, fontSize, maxW)) {
          page.drawText(line, {
            x: startX,
            y,
            size: fontSize,
            font: fontRegular,
            color: ink,
          });
          y -= lineHeight;
        }
      }
    } else {
      for (const line of wrapText(restText, fontRegular, fontSize, maxW)) {
        page.drawText(line, {
          x: startX,
          y,
          size: fontSize,
          font: fontRegular,
          color: ink,
        });
        y -= lineHeight;
      }
    }
  };

  // Header
  page.drawText("Gagan", {
    x: margin,
    y,
    size: 22,
    font: fontBold,
    color: accentBlue,
  });

  y -= 16;
  page.drawText("LinkedIn: ", {
    x: margin,
    y,
    size: 9.0,
    font: fontBold,
    color: ink,
  });
  const liLabelW = fontBold.widthOfTextAtSize("LinkedIn: ", 9.0);
  page.drawText("linkedin.com/in/gagan", {
    x: margin + liLabelW,
    y,
    size: 9.0,
    font: fontRegular,
    color: accentBlue,
  });

  const emailText = "gaganchaudhary.s2005@gmail.com";
  const emailLabel = "Email: ";
  const emailTotalW =
    fontBold.widthOfTextAtSize(emailLabel, 9.0) +
    fontRegular.widthOfTextAtSize(emailText, 9.0);
  page.drawText(emailLabel, {
    x: width - margin - emailTotalW,
    y,
    size: 9.0,
    font: fontBold,
    color: ink,
  });
  page.drawText(emailText, {
    x: width - margin - fontRegular.widthOfTextAtSize(emailText, 9.0),
    y,
    size: 9.0,
    font: fontRegular,
    color: accentBlue,
  });

  y -= 12.5;
  page.drawText("GitHub: ", {
    x: margin,
    y,
    size: 9.0,
    font: fontBold,
    color: ink,
  });
  const ghLabelW = fontBold.widthOfTextAtSize("GitHub: ", 9.0);
  page.drawText("github.com/Gagan", {
    x: margin + ghLabelW,
    y,
    size: 9.0,
    font: fontRegular,
    color: accentBlue,
  });

  const mobileText = "+91 8979228704";
  const mobileLabel = "Mobile: ";
  const mobileTotalW =
    fontBold.widthOfTextAtSize(mobileLabel, 9.0) +
    fontRegular.widthOfTextAtSize(mobileText, 9.0);
  page.drawText(mobileLabel, {
    x: width - margin - mobileTotalW,
    y,
    size: 9.0,
    font: fontBold,
    color: ink,
  });
  page.drawText(mobileText, {
    x: width - margin - fontRegular.widthOfTextAtSize(mobileText, 9.0),
    y,
    size: 9.0,
    font: fontRegular,
    color: ink,
  });

  y -= 8;

  // SKILLS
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
    drawRichBullet(label, detail, {
      fontSize: 9.0,
      lineHeight: 11.8,
      prefixColor: accentBlue,
    });
  }

  // INTERNSHIP
  drawSectionHeading("INTERNSHIP");
  page.drawText("Vyloo Technologies Pvt. Ltd  |  Certificate", {
    x: margin,
    y,
    size: 9.6,
    font: fontBold,
    color: accentBlue,
  });
  drawRightText("Jun 2025 \u2013 Jul 2025", y, 9.0, fontRegular, ink);
  y -= 13;

  const internBullets = [
    ["", "Worked on real-time development modules as part of the software engineering team."],
    ["", "Demonstrated strong understanding of software development fundamentals and clean coding practices."],
    ["", "Contributed to backend logic, debugging, and improving the performance of assigned modules."],
    [
      "",
      "Delivered assigned tasks within deadlines while maintaining high coding standards and accuracy. Strengthened skills in C++, APIs, version control (Git), and problem-solving",
    ],
    ["Tech:", "C++, JavaScript, Git, APIs, MySQL"],
  ];
  for (const [bp, pt] of internBullets) {
    drawRichBullet(bp, pt, {
      fontSize: 8.9,
      lineHeight: 11.5,
      prefixColor: ink,
    });
  }

  // PROJECTS
  drawSectionHeading("PROJECTS");
  const projects = [
    {
      title: "AUREVA  |  Project",
      period: "Sep 2026 \u2013 Nov 2026",
      bullets: [
        [
          "",
          "Architected an editorial interior design platform and AI spatial studio using React 19, TypeScript, and Tailwind CSS.",
        ],
        [
          "",
          "Built an interactive AI Room Transformation Studio featuring custom photo uploads, Before/After comparison slider, and multi-stage concept synthesis saved to a persistent Atelier client dossier.",
        ],
        [
          "",
          "Implemented multi-facet archive search, material filtering, studio monographs, and consultation inquiry modals.",
        ],
        [
          "",
          "Choreographed smooth scrolling, page transitions, and responsive layouts with Framer Motion, GSAP, and Lenis.",
        ],
        [
          "Tech:",
          "React 19, TypeScript, Tailwind CSS v4, Framer Motion, GSAP, Lenis, React Router, Vite, Vercel.",
        ],
      ],
    },
    {
      title: "Medical Emergency Portal  |  Project",
      period: "May 2026 \u2013 Jun 2026",
      bullets: [
        [
          "",
          "Architected a Full-Stack Healthcare Dispatch Platform using Next.js 15 and MongoDB, implementing JWT authentication and bcrypt password hashing.",
        ],
        [
          "",
          "Developed Geospatial REST APIs integrating Google Places API to locate nearby hospitals within a 5 km radius and enable emergency ambulance dispatch.",
        ],
        [
          "",
          "Engineered backend services for ambulance dispatch, appointment scheduling, digital medical records, and automated medication reminders.",
        ],
        [
          "",
          "Containerized and deployed applications using Docker, Docker Compose, AWS EC2, and Nginx, automating infrastructure with Terraform, Ansible, GitHub Actions CI/CD.",
        ],
        [
          "Tech:",
          "Next.js 15, Node.js, TypeScript, MongoDB, Mongoose, REST APIs, JWT, Google Places API, Docker, Docker Compose, AWS EC2, Terraform, Ansible, GitHub Actions, Nagios, Nginx.",
        ],
      ],
    },
  ];

  for (const proj of projects) {
    page.drawText(proj.title, {
      x: margin,
      y,
      size: 9.6,
      font: fontBold,
      color: accentBlue,
    });
    drawRightText(proj.period, y, 9.0, fontRegular, ink);
    y -= 12.5;
    for (const [bp, pt] of proj.bullets) {
      drawRichBullet(bp, pt, {
        fontSize: 8.85,
        lineHeight: 11.4,
        prefixColor: ink,
      });
    }
    y -= 3;
  }

  // CERTIFICATES
  drawSectionHeading("CERTIFICATES");
  const certs = [
    ["Oracle Data Platform 2025 Certified Foundations Associate  |  Certificate", "Jul 2026"],
    ["Ciphers School C++ & Data Structure and Algorithm  |  Certificate", "Jul 2025"],
    ["NPTEL cloud computing  |  Certificate", "Apr 2025"],
    ["FreeCodeCamp-Responsive Web design  |  Certificate", "Oct 2023"],
  ];
  for (const [cTitle, cDate] of certs) {
    page.drawText("\u2022", {
      x: margin + 4,
      y,
      size: 9.0,
      font: fontBold,
      color: accentBlue,
    });
    page.drawText(cTitle, {
      x: margin + 14,
      y,
      size: 9.0,
      font: fontBold,
      color: ink,
    });
    drawRightText(cDate, y, 8.9, fontRegular, ink);
    y -= 12.2;
  }

  // ACHIEVEMENTS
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
    page.drawText("\u2022", {
      x: margin + 4,
      y,
      size: 9.0,
      font: fontBold,
      color: accentBlue,
    });
    page.drawText(aTitle, {
      x: margin + 14,
      y,
      size: 9.1,
      font: fontBold,
      color: accentBlue,
    });
    drawRightText(aDate, y, 8.9, fontRegular, ink);
    y -= 11.4;
    page.drawText(aDesc, {
      x: margin + 14,
      y,
      size: 8.85,
      font: fontRegular,
      color: ink,
    });
    y -= 12.6;
  }

  // EDUCATION
  drawSectionHeading("EDUCATION");
  const edus = [
    [
      "Lovely Professional University",
      "Punjab, India",
      "Bachelor of Technology - Computer Science and Engineering; CGPA: 6.89",
      "Since Aug 2023",
    ],
    [
      "St. Paul\u2019s Sr. Secondary School",
      "Mathura, India",
      "Intermediate; Percentage: 72.80 %",
      "Apr 2021 \u2013 Mar 2022",
    ],
    [
      "St. Paul\u2019s Sr. Secondary School",
      "Mathura, India",
      "Matriculation; Percentage: 79.00 %",
      "Apr 2019 \u2013 Mar 2020",
    ],
  ];
  for (const [inst, loc, sub, eDate] of edus) {
    page.drawText("\u2022", {
      x: margin + 4,
      y,
      size: 9.0,
      font: fontBold,
      color: accentBlue,
    });
    page.drawText(inst, {
      x: margin + 14,
      y,
      size: 9.2,
      font: fontBold,
      color: accentBlue,
    });
    drawRightText(loc, y, 8.9, fontRegular, ink);
    y -= 11.4;
    page.drawText(sub, {
      x: margin + 14,
      y,
      size: 8.9,
      font: fontRegular,
      color: ink,
    });
    drawRightText(eDate, y, 8.8, fontRegular, muted);
    y -= 12.6;
  }

  if (y < 20) {
    throw new Error(`Resume content overflowed page bottom (y=${y.toFixed(2)})`);
  }

  const outPath = path.join(process.cwd(), "public", "Gagan-Resume.pdf");
  const pdfBytes = await doc.save();
  fs.writeFileSync(outPath, pdfBytes);
  console.log(
    `Generated resume PDF at ${outPath} (${pdfBytes.length} bytes, pages=${doc.getPageCount()}, bottomY=${y.toFixed(1)})`
  );
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
