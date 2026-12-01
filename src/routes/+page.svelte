<script lang="ts">
let menuOpen = $state(false);
const email = 'muhammedasim103@gmail.com';
const skills = [
['QA & Web Testing','Functional · Regression · Exploratory testing'],
['Test Leadership','Test planning · Documentation · Mentoring'],
['Frontend Development','Svelte · TypeScript · React · JavaScript'],
['Backend Development','Python · Django · Django REST Framework'],
['API & Database Work','REST APIs · SQL · MySQL · PostgreSQL'],
['Web Technologies','HTML · CSS · Tailwind CSS'],
['Document Automation','OCR · OpenCV · Pandas'],
['Tools & Practices','Git · Agile · CI/CD · Postman · PostHog']
];
const projects = [
['01','FULL-STACK DEVELOPMENT','Executive Office Management System','Django system for office workflows and operational records, with secure multi-user access, responsive dashboards, Windows server deployment and backup mechanisms.','Python · Django · SQLite · Waitress'],
['02','DOCUMENT AUTOMATION','HR Document Renaming System','OCR-powered tool to extract employee details and document headings from scanned HR files, classify documents and automate file naming.','Python · OCR · OpenCV · Pandas'],
['03','WEB DEVELOPMENT','Customer Feedback Management System','QR-based feedback platform for restaurant branches with authenticated administration, branch-wise analytics, complaint tracking and role-based access.','JavaScript · Supabase · Analytics'],
['04','WEB DEVELOPMENT','Tea Coupon Management System','Digital employee tea coupon system with authentication, coupon generation, redemption tracking, reporting and administration.','HTML · CSS · JavaScript · Supabase'],
['05','FULL-STACK DEVELOPMENT','Book Review System','Full-stack book review platform with registration, authentication, reviews, Django REST APIs, JavaScript frontend, MySQL and a Java-based recommendation engine.','Python · Django REST · JavaScript · MySQL · Java']
];
const experience = [
['APR 2026 — PRESENT','Human Resources Administrative Assistant','Al Khebra Driving Academy / Vogue Hospitality · Doha, Qatar','Support HR operations through employee records, onboarding and offboarding documentation, recruitment coordination, HR correspondence and cross-department administration.'],
['SEP 2025 — MAR 2026','Frontend Developer / Senior QA Intern','Edgage (QSTP) · Doha, Qatar','Developed responsive interfaces with Svelte, TypeScript and Tailwind CSS; integrated APIs; led QA planning, execution and documentation; mentored two QA interns; and performed functional, regression and exploratory testing.'],
['SEP 2024 — MAR 2025','Frontend Developer (Full-time)','TrickyDot Technologies Pvt. Ltd. · Remote, Kerala, India','Developed responsive frontend components, improved UI performance and collaborated with cross-functional teams in Agile sprints.'],
['JUL 2024 — JAN 2025','Data Science Intern','Soften Technologies · Kochi, Kerala, India','Built Django web applications and REST APIs, integrated MySQL and PostgreSQL through Django ORM, and developed responsive interfaces and admin dashboards.']
];
</script>
<svelte:head>
<title>Muhammed Asim N — QA Web Tester & Developer</title>
<meta name="description" content="Portfolio of Muhammed Asim N, QA Web Tester and Developer with experience in frontend development, software quality assurance and business administration."/>
</svelte:head>
<div class="page">
<header><nav><a class="logo" href="#home">ASIM<span>.</span></a><button class="menu" onclick={() => menuOpen = !menuOpen} aria-label="Toggle menu">☰</button><div class:show={menuOpen} class="nav"><a href="#about" onclick={() => menuOpen=false}>About</a><a href="#experience" onclick={() => menuOpen=false}>Experience</a><a href="#skills" onclick={() => menuOpen=false}>Skills</a><a href="#work" onclick={() => menuOpen=false}>Projects</a><a class="nav-cta" href="#contact" onclick={() => menuOpen=false}>Let's talk ↗</a></div></nav></header>
<main>
<section id="home" class="hero wrap">
<div class="kicker"><i></i> QA WEB TESTER &amp; DEVELOPER · DOHA, QATAR</div><p class="eyebrow">HELLO, I'M</p><h1>Muhammed<br/>Asim<span>.</span></h1><h2>I test the details.<br/><em>I build what works.</em></h2><p class="intro">A Computer Science graduate working across software quality assurance, web testing and development. I enjoy finding issues before users do and building clean, dependable digital experiences.</p><div class="actions"><a class="btn dark" href="#contact">Get in touch ↗</a><a class="under" href="#work">Explore my work ↓</a><a class="btn outline" href="/Muhammed-Asim-N-CV.pdf" download>Download CV ↓</a></div><div class="hero-foot">SCROLL TO EXPLORE <span></span> 01 / 06</div>
</section>
<section id="about" class="section wrap"><div class="label">01 / ABOUT ME</div><div class="two"><h2 class="statement">Good software feels effortless.<br/><em>Quality makes that possible.</em></h2><div class="bodycopy"><p>I’m a Computer Science graduate with professional experience in frontend development, software quality assurance and business administration. I enjoy understanding how a product should work, exploring how it can fail, and communicating issues so they can be fixed clearly.</p><p>My work combines functional, regression and exploratory testing; test planning and documentation; and practical frontend and backend development. At Edgage, I served as Senior QA Intern, leading QA activities and mentoring two QA interns.</p><div class="facts"><b>01 <small>Test with purpose</small></b><b>02 <small>Build with clarity</small></b><b>03 <small>Think about users</small></b></div></div></div></section>
<section id="experience" class="section wrap"><div class="label">02 / EXPERIENCE</div><div class="heading"><h2>Where I’ve <em>worked.</em></h2><p>Experience across software quality, frontend development and HR administration.</p></div><div class="timeline">{#each experience as job}<article><time>{job[0]}</time><div><h3>{job[1]}</h3><b>{job[2]}</b><p>{job[3]}</p></div></article>{/each}</div></section>
<section id="skills" class="section wrap"><div class="label">03 / WHAT I DO</div><div class="heading"><h2>Skills &amp; <em>expertise.</em></h2><p>A balanced toolkit for checking quality and creating web applications, from interface to database.</p></div><div class="skills">{#each skills as skill,i}<article><small>0{i+1}</small><h3>{skill[0]}</h3><p>{skill[1]}</p><b>↗</b></article>{/each}</div></section>
<section id="work" class="section wrap"><div class="label">04 / SELECTED WORK</div><div class="heading"><h2>Testing, building<br/><em>and improving.</em></h2><p>Selected projects from development, automation and digital workflow improvement.</p></div><div class="projects">{#each projects as project}<article><div class="project-meta"><span>{project[0]}</span><span>{project[1]}</span></div><div><h3>{project[2]}</h3><p>{project[3]}</p><small>{project[4]}</small>{#if project[0]==='05'}<a href="https://github.com/azzm103/book_review/tree/main/bookreviewsystem" target="_blank" rel="noreferrer">View GitHub repository ↗</a>{/if}</div></article>{/each}</div></section>
<section id="education" class="section wrap"><div class="label">05 / EDUCATION &amp; CERTIFICATIONS</div><div class="two"><div><h2>Education<span>.</span></h2><div class="edu"><small>JUN 2020 — JUN 2024</small><h3>B.E. Computer Science Engineering</h3><p>Vinayaka Mission’s Kirupananda Variyar Engineering College · Salem, India</p><b>CGPA: 7.0 / 10</b></div><div class="edu"><small>APR 2018 — APR 2020</small><h3>Higher Secondary — Science</h3><p>Nanminda Higher Secondary School · Kerala, India</p><b>75%</b></div></div><div><h2>Certifications<span>.</span></h2><div class="cert"><p>SQL <small>HackerRank</small></p><p>JavaScript <small>HackerRank</small></p><p>Python <small>HackerRank</small></p></div><a class="btn dark cv" href="/Muhammed-Asim-N-CV.pdf" download>Download my CV ↓</a></div></div></section>
<section id="contact" class="contact"><div class="wrap"><div class="label">06 / GET IN TOUCH</div><small>HAVE A PROJECT OR OPPORTUNITY?</small><h2>Let’s make<br/><em>something work.</em></h2><p>Interested in QA, web testing or development opportunities? I’d be happy to connect.</p><div class="actions"><a class="btn light" href="mailto:muhammedasim103@gmail.com">Email me ↗</a><a class="phone" href="tel:+97472197392">+974 7219 7392</a></div><div class="social"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/azzm103" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></section>
</main><footer><div class="wrap"><a class="logo" href="#home">ASIM<span>.</span></a><small>QA WEB TESTER &amp; DEVELOPER</small><small>© {new Date().getFullYear()} · BUILT WITH CARE</small></div></footer></div>
