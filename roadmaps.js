// =========================================
// ROADMAPS: edit this list to add goals and stages
// =========================================
const ROADMAPS = [
  {
    id: "ai-data-analyst", // used in the link: lowercase, no spaces
    title: "AI-Native Data Analyst",
    summary: "From analytical thinking to your first analyst job, with AI used and checked along the way.",
    source: { label: "Stage outline inspired by DataReady", url: "https://dataready.byconol.com/" },
    stages: [
      {
        id: "analytical-thinking", title: "Analytical Thinking",
        summary: "Turn a fuzzy request into a question data can answer.",
        overview: "Good analysis starts before any tool: know the decision being made and what would change it.",
        topics: [["Framing questions", "Define the metric, group and time period."], ["Answer-first writing", "Lead with the conclusion, then the evidence."]],
        tip: "Rewrite three vague requests as specific questions, then answer one in a short memo.",
        resources: []
      },
      {
        id: "statistics", title: "Statistics",
        summary: "Know when a number should not be trusted.",
        overview: "Statistics is your quality check on results, including ones AI produces.",
        topics: [["Descriptive statistics", "Averages, medians, spread and outliers."], ["Sampling and bias", "How the way data was collected skews results."], ["Testing", "Confidence intervals and A/B test basics."]],
        tip: "Check whether a difference could simply be chance.",
        resources: [{"label": "Khan Academy: Statistics", "url": "https://www.khanacademy.org/math/statistics-probability"}, {"label": "OpenIntro Statistics", "url": "https://www.openintro.org/book/os/"}]
      },
      {
        id: "ai-for-analysis", title: "AI for Data Analysis",
        summary: "Use AI to move faster and catch its mistakes.",
        overview: "AI helps most when it has context and you verify what it returns.",
        topics: [["Giving context", "Share columns, types and the goal."], ["Verification", "Compare output against totals you already trust."]],
        tip: "Never paste private or company data into a tool that isn't approved for it.",
        resources: [{"label": "Prompt engineering guide", "url": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"}]
      },
      {
        id: "terminal-and-git", title: "Terminal and Git",
        summary: "Work from the command line and version your work.",
        overview: "Version control keeps your work safe and lets others see it.",
        topics: [["Shell basics", "Move around folders and manage files."], ["Git and GitHub", "Commit, branch, push and open pull requests."]],
        tip: "Put every exercise from here on in a GitHub repository.",
        resources: [{"label": "Pro Git book", "url": "https://git-scm.com/book/en/v2"}, {"label": "Learn Git Branching", "url": "https://learngitbranching.js.org/"}]
      },
      {
        id: "sql", title: "SQL",
        summary: "Write queries yourself and review the ones AI writes.",
        overview: "A query can run cleanly and still be wrong, so you need to read SQL fluently.",
        topics: [["Core queries", "Filtering, grouping and joins."], ["CTEs and window functions", "Readable steps, rankings and running totals."], ["Table grain", "Know what one row means so joins don't inflate totals."]],
        tip: "Write by hand first, then ask AI and compare row counts and totals.",
        resources: [{"label": "SQLBolt", "url": "https://sqlbolt.com/"}, {"label": "LeetCode SQL 50", "url": "https://leetcode.com/studyplan/top-sql-50/"}]
      },
      {
        id: "python", title: "Python",
        summary: "Clean, explore and automate with pandas.",
        overview: "Python handles the repetitive and messy work that SQL does poorly.",
        topics: [["Python basics", "Types, loops and functions."], ["pandas", "Load, clean, join and summarize tables."], ["Charts", "Plot data to spot problems early."]],
        tip: "Run AI-written code one step at a time and inspect each result.",
        resources: [{"label": "Python tutorial", "url": "https://docs.python.org/3/tutorial/"}, {"label": "Kaggle: pandas", "url": "https://www.kaggle.com/learn/pandas"}]
      },
      {
        id: "data-modeling", title: "Data Modeling",
        summary: "Structure data so everyone gets the same answer.",
        overview: "Clear tables and definitions stop people and AI from guessing.",
        topics: [["Facts and dimensions", "Separate events from the things they describe."], ["dbt", "Build, test and document transformations."]],
        tip: "Add tests for duplicate and missing keys.",
        resources: [{"label": "dbt documentation", "url": "https://docs.getdbt.com/"}]
      },
      {
        id: "bi-and-semantic-layer", title: "BI and Semantic Layer",
        summary: "Build dashboards on metrics defined once.",
        overview: "A dashboard should support a decision, using definitions everyone shares.",
        topics: [["Dashboard design", "Few charts, clear labels, one purpose."], ["Semantic layer", "One definition per metric, reused everywhere."]],
        tip: "Write down the decision each chart supports; remove charts with none.",
        resources: [{"label": "Power BI training", "url": "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"}, {"label": "Tableau Public", "url": "https://public.tableau.com/"}]
      },
      {
        id: "stakeholder-communication", title: "Stakeholder Communication",
        summary: "Explain results so people act on them.",
        overview: "Analysis only matters when someone understands and trusts it.",
        topics: [["Presenting", "State the finding, its impact and the next step."], ["Pushing back", "Say what the data cannot show."]],
        tip: "Explain one result to a non-technical friend and note where they get lost.",
        resources: []
      },
      {
        id: "portfolio", title: "Portfolio",
        summary: "Show one project from question to answer.",
        overview: "One finished, well-explained project says more than many tutorials.",
        topics: [["Project scope", "A real question and a public dataset."], ["Write-up", "Explain your choices, checks and limits."]],
        tip: "Publish the code and a short summary on GitHub.",
        resources: [{"label": "Kaggle datasets", "url": "https://www.kaggle.com/datasets"}, {"label": "GitHub Pages", "url": "https://pages.github.com/"}]
      },
      {
        id: "job-search", title: "Job Search",
        summary: "Apply with focus and prepare for interviews.",
        overview: "Match your evidence to what each job posting asks for.",
        topics: [["Reading postings", "Separate must-have skills from wish lists."], ["Interviews", "Practice SQL, a case question and your project walkthrough."]],
        tip: "Be ready to say how you used AI and how you checked it.",
        resources: []
      },
      {
        id: "hired", title: "Hired!",
        summary: "Plan your first 90 days.",
        overview: "Early trust comes from learning the business and being accurate.",
        topics: [["Days 1–30", "Learn the data, metrics and people."], ["Days 31–90", "Deliver small wins, then own one area."]],
        tip: "Keep a notes file of definitions and data quirks.",
        resources: []
      },
      {
        id: "next-steps", title: "Next Steps",
        summary: "Choose where to grow after your first job.",
        overview: "With experience you can go deeper in one direction.",
        topics: [["Analytics engineering", "More modeling, testing and pipelines."], ["Product analytics or data science", "More experiments and statistics."]],
        tip: "Pick one direction for six months before judging it.",
        resources: []
      }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    summary: "From IT basics to your first security role, practiced legally in labs.",
    stages: [
      {
        id: "foundations", title: "IT Foundations",
        summary: "Learn how computers and operating systems work.",
        overview: "Security builds on knowing how the systems you protect behave.",
        topics: [["Hardware and operating systems", "Processes, files, users and permissions."], ["Windows basics", "Accounts, services and logs."]],
        tip: "Set up a virtual machine to practice in.",
        resources: []
      },
      {
        id: "networking", title: "Networking",
        summary: "Understand how data moves.",
        overview: "Most attacks and defenses happen across a network.",
        topics: [["TCP/IP and subnets", "Addresses, ports and protocols."], ["Common services", "DNS, DHCP, HTTP and TLS."]],
        tip: "Capture your own traffic and explain what you see.",
        resources: [{"label": "Wireshark docs", "url": "https://www.wireshark.org/docs/"}]
      },
      {
        id: "linux-and-scripting", title: "Linux and Scripting",
        summary: "Use the command line and automate tasks.",
        overview: "Many security tools and servers run on Linux.",
        topics: [["Shell", "Files, permissions and processes."], ["Python and Bash", "Small scripts to parse logs and automate checks."]],
        tip: "Script a task you keep repeating.",
        resources: [{"label": "OverTheWire: Bandit", "url": "https://overthewire.org/wargames/bandit/"}, {"label": "Python tutorial", "url": "https://docs.python.org/3/tutorial/"}]
      },
      {
        id: "security-fundamentals", title: "Security Fundamentals",
        summary: "Learn the core ideas of protection.",
        overview: "These concepts guide every later decision.",
        topics: [["CIA triad", "Confidentiality, integrity and availability."], ["Identity and access", "Authentication, MFA and least privilege."], ["Cryptography", "Hashing, encryption and certificates."]],
        tip: "Harden your own accounts and devices first.",
        resources: [{"label": "NIST Cybersecurity Framework", "url": "https://www.nist.gov/cyberframework"}]
      },
      {
        id: "web-security", title: "Web Security",
        summary: "Find and fix common web flaws.",
        overview: "Web applications are a frequent target.",
        topics: [["OWASP Top 10", "The most important web application risks."], ["Secure fixes", "How each flaw is prevented."]],
        tip: "Test only systems you own or are allowed to test.",
        resources: [{"label": "OWASP Top Ten", "url": "https://owasp.org/www-project-top-ten/"}, {"label": "Web Security Academy", "url": "https://portswigger.net/web-security"}]
      },
      {
        id: "defense", title: "Defense and Monitoring",
        summary: "Detect and respond to incidents.",
        overview: "Blue team work is a common first security role.",
        topics: [["Logs and SIEM", "Collect events and spot unusual behavior."], ["Incident response", "Prepare, contain, recover and review."]],
        tip: "Write a short report for each practice incident.",
        resources: [{"label": "MITRE ATT&CK", "url": "https://attack.mitre.org/"}]
      },
      {
        id: "ethical-hacking", title: "Ethical Hacking",
        summary: "Practice testing with permission.",
        overview: "Knowing how attackers work improves defense.",
        topics: [["Method", "Scope, discovery, testing and reporting."], ["Labs", "Use platforms built for legal practice."]],
        tip: "Never test a target without written permission.",
        resources: [{"label": "TryHackMe", "url": "https://tryhackme.com/"}, {"label": "Hack The Box", "url": "https://www.hackthebox.com/"}]
      },
      {
        id: "certifications-and-career", title: "Certifications and Career",
        summary: "Show your skills and apply.",
        overview: "Employers look for evidence you can do the work.",
        topics: [["Certification", "CompTIA Security+ is a common starting point."], ["Portfolio", "Lab write-ups and scripts."]],
        tip: "Pick one role to aim for, such as SOC analyst.",
        resources: [{"label": "CompTIA Security+", "url": "https://www.comptia.org/certifications/security"}]
      }
    ]
  }
  // To add another goal: put a comma above, then copy a { ... } block.
];

// =========================================
// RENDERING (no need to edit below)
// =========================================
(() => {
  const view = document.getElementById("roadmapView");
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  const row = (href, number, title, summary) => `
    <li><a class="roadmap-row" href="${href}">
      <span class="roadmap-num">${pad(number)}</span>
      <span><strong>${esc(title)}</strong><span>${esc(summary)}</span></span>
    </a></li>`;

  const crumbs = (...parts) =>
    `<nav class="roadmap-crumbs" aria-label="Breadcrumb">${parts.join(" › ")}</nav>`;

  function listView() {
    return `
      <h1 class="display-title">roadmaps</h1>
      <p class="site-description">Step-by-step paths for different goals.</p>
      <ol class="roadmap-list">
        ${ROADMAPS.map((r, i) => row(`#roadmaps/${r.id}`, i + 1, r.title, r.summary)).join("")}
      </ol>`;
  }

  function goalView(goal) {
    return `
      ${crumbs('<a href="#roadmaps">Roadmaps</a>', esc(goal.title))}
      <h1 class="display-title">${esc(goal.title)}</h1>
      <p class="site-description">${esc(goal.summary)} Open any stage, in any order.</p>
      <ol class="roadmap-list roadmap-timeline">
        ${goal.stages.map((s, i) =>
          row(`#roadmaps/${goal.id}/${s.id}`, i + 1, `Stage ${i + 1}: ${s.title}`, s.summary)).join("")}
      </ol>
      ${goal.source ? `<p><a class="mono-link" href="${esc(goal.source.url)}" target="_blank" rel="noopener noreferrer">${esc(goal.source.label)} ↗</a></p>` : ""}`;
  }

  function stageView(goal, index) {
    const stage = goal.stages[index];
    const link = (i, label, cls) => goal.stages[i]
      ? `<a class="${cls}" href="#roadmaps/${goal.id}/${goal.stages[i].id}">
           <span class="micro-label">${label}: stage ${pad(i + 1)}</span>${esc(goal.stages[i].title)}</a>`
      : "<span></span>";
    const resources = (stage.resources || [])
      .filter((r) => /^https?:\/\//.test(r.url))
      .map((r) => `<li><a class="mono-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a></li>`)
      .join("");

    return `
      ${crumbs('<a href="#roadmaps">Roadmaps</a>', `<a href="#roadmaps/${goal.id}">${esc(goal.title)}</a>`, esc(stage.title))}
      <span class="micro-label">Stage ${index + 1} of ${goal.stages.length}</span>
      <h1 class="display-title">${esc(stage.title)}</h1>
      <p class="site-description">${esc(stage.overview)}</p>
      <h2 class="roadmap-heading">What you'll need to learn</h2>
      ${(stage.topics || []).map((t) =>
        `<div class="roadmap-topic"><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></div>`).join("")}
      ${stage.progression ? `<p><strong>Progression:</strong> ${esc(stage.progression)}</p>` : ""}
      ${stage.tip ? `<h2 class="roadmap-heading">Tips for this stage</h2><p>${esc(stage.tip)}</p>` : ""}
      ${resources ? `<h2 class="roadmap-heading">Resources</h2><ul>${resources}</ul>` : ""}
      <div class="roadmap-pager">
        ${link(index - 1, "Previous", "card")}
        ${link(index + 1, "Next", "card roadmap-next")}
      </div>`;
  }

  function route() {
    const [tab, goalId, stageId] = location.hash.slice(1).split("/");
    if (tab !== "roadmaps") return;
    const goal = ROADMAPS.find((r) => r.id === goalId);
    const index = goal ? goal.stages.findIndex((s) => s.id === stageId) : -1;
    view.innerHTML = !goal ? listView() : index < 0 ? goalView(goal) : stageView(goal, index);
    switchTab("roadmaps");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelector('.nav-btn[data-tab="roadmaps"]')
    .addEventListener("click", () => { location.hash = "roadmaps"; route(); });

  // Leaving the tab clears the roadmap link from the address bar
  document.querySelectorAll('.nav-btn:not([data-tab="roadmaps"]), .logo-btn')
    .forEach((btn) => btn.addEventListener("click", () => {
      history.replaceState(null, "", location.pathname + location.search);
    }));

  window.addEventListener("hashchange", () => {
    if (location.hash) route(); else switchTab("home");
  });
  route();
})();
