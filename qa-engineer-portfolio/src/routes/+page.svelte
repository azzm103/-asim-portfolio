<script lang="ts">
  let menuOpen = $state(false);
  let copied = $state(false);

  const skills = [
    { name: 'Manual & Exploratory Testing', detail: 'Test scenarios · Edge cases · User journeys' },
    { name: 'Web Application Testing', detail: 'Responsive UI · Cross-browser · Usability' },
    { name: 'API Testing', detail: 'Postman · REST APIs · Request/response validation' },
    { name: 'Database Testing', detail: 'SQL · MySQL · PostgreSQL · Data integrity' },
    { name: 'Test Documentation', detail: 'Test cases · Bug reports · Regression evidence' },
    { name: 'Frontend Development', detail: 'Svelte · TypeScript · JavaScript · Tailwind CSS' },
    { name: 'Backend Development', detail: 'Python · Django · Django REST Framework' },
    { name: 'Debugging & Analysis', detail: 'Browser DevTools · PostHog · Session replays' }
  ];

  const projects = [
    {
      number: '01',
      type: 'QUALITY ASSURANCE',
      title: 'EdTech Platform Quality',
      description: 'Tested academic, CRM, sales and HRMS workflows across a web platform. Wrote test cases, documented defects, retested fixes and reviewed user sessions to identify product issues.',
      tags: ['Manual QA', 'PostHog', 'SQL', 'Postman']
    },
    {
      number: '02',
      type: 'FULL-STACK DEVELOPMENT',
      title: 'Book Review System',
      description: 'Built a full-stack book review platform with registration and authentication, Django REST APIs, a JavaScript frontend and a MySQL data layer.',
      tags: ['Python', 'Django REST', 'JavaScript', 'MySQL'],
      link: 'https://github.com/azzm103/book_review/tree/main/bookreviewsystem',
      linkLabel: 'View GitHub repository'
    },
    {
      number: '03',
      type: 'QUALITY & REGRESSION',
      title: 'Workflow and Regression Testing',
      description: 'Validated multi-step user journeys, reproduced reported issues, recorded clear bug reports and verified fixes to reduce regressions across modules.',
      tags: ['Test cases', 'Regression', 'Bug reporting']
    }
  ];

  const email = 'muhammedasim103@gmail.com';
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
      setTimeout(() => copied = false, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
</script>

<svelte:head>
  <title>Asim — QA Web Tester & Developer</title>
  <meta name="description" content="Portfolio of Asim, QA Web Tester and Developer focused on reliable web experiences, thoughtful testing and practical development." />
  <meta property="og:title" content="Asim — QA Web Tester & Developer" />
  <meta property="og:description" content="I test the details and build the experiences that make the web work better." />
</svelte:head>

<div class="min-h-screen bg-[#f7f7f5] text-[#17191b]">
  <header class="site-header">
    <nav class="nav-shell" aria-label="Main navigation">
      <a class="brand" href="#home" aria-label="Asim home">ASIM<span class="brand-dot">.</span></a>
      <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onclick={() => menuOpen = !menuOpen}>
        <span></span><span></span>
      </button>
      <div class:open={menuOpen} class="nav-links">
        <a href="#about" onclick={() => menuOpen = false}>About</a>
        <a href="#skills" onclick={() => menuOpen = false}>Skills</a>
        <a href="#work" onclick={() => menuOpen = false}>Work</a>
        <a href="#contact" class="nav-contact" onclick={() => menuOpen = false}>Let's talk <span>↗</span></a>
      </div>
    </nav>
  </header>

  <main id="home">
    <section class="hero section-wrap">
      <div class="hero-kicker"><span class="availability-dot"></span> QA WEB TESTER &amp; DEVELOPER · DOHA, QATAR</div>
      <p class="eyebrow">HELLO, I'M</p>
      <h1>Asim<span class="hero-period">.</span></h1>
      <h2>I test the details.<br class="desktop-break" /> <span>I build what works.</span></h2>
      <p class="hero-copy">I’m a QA Web Tester and Developer who enjoys exploring how digital products behave, finding issues before users do, and building clean, dependable web experiences.</p>
      <div class="hero-actions">
        <a class="button button-dark" href="#contact">Get in touch <span>↗</span></a>
        <a class="text-link" href="#work">Explore my work <span>↓</span></a>
      </div>
      <div class="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span class="scroll-line"></span>
        <span>01 / 04</span>
      </div>
      <div class="hero-stamp" aria-hidden="true"><span>QUALITY</span><b>×</b><span>CODE</span></div>
    </section>

    <section id="about" class="about-section section-wrap">
      <div class="section-label"><span>01</span> / ABOUT ME</div>
      <div class="about-grid">
        <div><p class="large-statement">Good software feels effortless.<br /><span>Quality makes that possible.</span></p></div>
        <div class="about-copy">
          <p>I’m a QA Web Tester and Developer with a Computer Science background and hands-on experience working with web applications. I enjoy understanding how a product should work, exploring how it can fail, and communicating issues so they can be fixed clearly.</p>
          <p>My work combines manual testing, test-case writing, bug reporting, API checks, SQL validation and regression testing with practical frontend and backend development experience.</p>
          <div class="about-facts">
            <div><strong>01</strong><span>Test with<br />purpose</span></div>
            <div><strong>02</strong><span>Build with<br />clarity</span></div>
            <div><strong>03</strong><span>Think about<br />the user</span></div>
          </div>
        </div>
      </div>
    </section>

    <section id="skills" class="skills-section section-wrap">
      <div class="section-label"><span>02</span> / WHAT I DO</div>
      <div class="section-heading-row">
        <h2>Skills &amp; <span>expertise.</span></h2>
        <p>A balanced toolkit for checking quality and creating web applications — from the interface to the database.</p>
      </div>
      <div class="skills-grid">
        {#each skills as skill, i}
          <article class="skill-card">
            <span class="skill-number">0{i + 1}</span>
            <h3>{skill.name}</h3>
            <p>{skill.detail}</p>
            <span class="skill-arrow">↗</span>
          </article>
        {/each}
      </div>
      <div class="tool-strip"><span>TOOLS &amp; TECHNOLOGIES</span><p>Postman <i>·</i> SQL <i>·</i> MySQL <i>·</i> PostgreSQL <i>·</i> PostHog <i>·</i> DevTools <i>·</i> Svelte <i>·</i> TypeScript <i>·</i> Python <i>·</i> Django <i>·</i> Git</p></div>
    </section>

    <section id="work" class="work-section section-wrap">
      <div class="section-label"><span>03</span> / SELECTED WORK</div>
      <div class="section-heading-row">
        <h2>Testing, building<br /><span>and improving.</span></h2>
        <p>Quality is a process — understand, test, document, improve, repeat.</p>
      </div>
      <div class="project-list">
        {#each projects as project}
          <article class="project-card">
            <div class="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
            <div class="project-main">
              <div><h3>{project.title}</h3><p>{project.description}</p></div>
              <div class="project-side">
                <div class="tag-list">{#each project.tags as tag}<span>{tag}</span>{/each}</div>
                {#if project.link}<a class="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>{/if}
              </div>
            </div>
          </article>
        {/each}
      </div>
    </section>

    <section class="approach-section section-wrap">
      <div class="section-label"><span>04</span> / MY APPROACH</div>
      <div class="approach-content">
        <h2>Curious by nature.<br /><span>Thorough by practice.</span></h2>
        <div class="approach-steps">
          <div><span>01</span><p><strong>Understand</strong> the user journey and expected behaviour.</p></div>
          <div><span>02</span><p><strong>Challenge</strong> the happy path with edge cases and real-world scenarios.</p></div>
          <div><span>03</span><p><strong>Communicate</strong> findings clearly, with steps to reproduce and useful evidence.</p></div>
          <div><span>04</span><p><strong>Improve</strong> the product through retesting and regression checks.</p></div>
        </div>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="section-wrap contact-inner">
        <div class="section-label"><span>05</span> / GET IN TOUCH</div>
        <p class="contact-kicker">HAVE A PROJECT OR OPPORTUNITY?</p>
        <h2>Let’s make<br /><span>something work.</span></h2>
        <p class="contact-copy">Interested in QA, web testing or development opportunities? I’d be happy to connect.</p>
        <div class="contact-actions">
          <a class="button button-light" href={`mailto:${email}?subject=Let's%20connect`}>Email me <span>↗</span></a>
          <button class="copy-button" onclick={copyEmail}>{copied ? 'Email copied ✓' : 'Copy email address'}</button>
        </div>
        <div class="contact-socials">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/azzm103" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="section-wrap footer-inner"><a class="brand" href="#home">ASIM<span class="brand-dot">.</span></a><span>QA WEB TESTER &amp; DEVELOPER</span><span>© {new Date().getFullYear()} · BUILT WITH CARE</span></div>
  </footer>
</div>
