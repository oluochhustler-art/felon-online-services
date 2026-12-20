<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Explore sample branding, poster, and print design work from Felon Online Services in Migori.">
  <title>Gallery | Felon Online Services</title>
  <link rel="stylesheet" href="styles.css">
  <style>
    .gallery-intro { max-width: 720px; }
    .gallery-intro h2 { margin-bottom: 10px; }
    .gallery-intro > p { margin-top: 0; }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin-top: 36px;
    }

    .work-card {
      overflow: hidden;
      border: 1px solid #e3ebf2;
      border-radius: 16px;
      background: #fff;
      box-shadow: 0 12px 34px #152b4210;
      transition: transform .2s ease, box-shadow .2s ease;
    }

    .work-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 18px 40px #152b4220;
    }

    .artwork {
      min-height: 230px;
      padding: 22px;
      display: grid;
      place-items: center;
      position: relative;
      overflow: hidden;
    }

    .artwork::before,
    .artwork::after {
      content: "";
      position: absolute;
      border-radius: 50%;
      opacity: .35;
    }

    .artwork::before {
      width: 190px;
      height: 190px;
      right: -55px;
      top: -75px;
      background: #fff;
    }

    .artwork::after {
      width: 120px;
      height: 120px;
      left: -45px;
      bottom: -55px;
      background: #fff;
    }

    .art-logo { background: linear-gradient(135deg, #10223d, #1769aa); }
    .art-poster { background: linear-gradient(135deg, #f3a712, #ef5b45); }
    .art-card { background: linear-gradient(135deg, #24b8c7, #1769aa); }
    .art-brand { background: linear-gradient(135deg, #263c33, #87a878); }
    .art-event { background: linear-gradient(135deg, #5b3b91, #d45b91); }
    .art-print { background: linear-gradient(135deg, #e8edf4, #b8c9dd); }

    .sample-design {
      width: min(100%, 275px);
      min-height: 160px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 1;
      border: 1px solid #ffffff70;
      border-radius: 12px;
      color: #fff;
      background: #ffffff1c;
      box-shadow: 0 12px 30px #101d3530;
      backdrop-filter: blur(4px);
    }

    .sample-design small {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      opacity: .85;
    }

    .sample-design strong {
      font-size: 25px;
      line-height: 1.05;
      letter-spacing: -.5px;
    }

    .sample-design span { font-size: 12px; }

    .art-poster .sample-design {
      color: #fff;
      background: #172039;
      transform: rotate(-3deg);
    }

    .art-poster .sample-design strong { font-size: 30px; }
    .art-card .sample-design { background: #10223ddd; }
    .art-brand .sample-design { background: #f6f1e7; color: #263c33; }
    .art-event .sample-design { background: #261c45dd; }
    .art-print .sample-design { background: #fff; color: #18324c; }

    .work-copy { padding: 20px 22px 22px; }
    .work-copy h3 { margin: 0 0 7px; color: #101d35; font-size: 19px; }
    .work-copy p { margin: 0; color: #68758a; font-size: 14px; }
    .work-tag {
      display: inline-block;
      margin-top: 15px;
      padding: 5px 10px;
      border-radius: 20px;
      color: #1769aa;
      background: #eaf5fa;
      font-size: 11px;
      font-weight: 800;
    }

    .gallery-note {
      margin-top: 34px;
      padding: 18px 20px;
      border-left: 4px solid #24b8c7;
      border-radius: 8px;
      background: #f3f7fb;
      color: #526176;
      font-size: 14px;
    }

    @media (max-width: 800px) {
      .gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 520px) {
      .gallery-grid { grid-template-columns: 1fr; }
      .artwork { min-height: 210px; }
    }
  </style>
</head>
<body>
<header class="site-header">
  <a class="logo" href="index.html"><span>F</span> FELON <small>ONLINE SERVICES</small></a>
  <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
  <nav class="nav">
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="services.html">Services</a>
    <a class="active" href="gallery.html">Gallery</a>
    <a href="contact.html">Contact</a>
  </nav>
</header>

<main>
  <section class="page-hero">
    <p class="eyebrow">A LOOK AT WHAT WE CREATE</p>
    <h1>Our Gallery</h1>
    <p>From business branding to posters and print, explore the creative services available at Felon Online Services.</p>
  </section>

  <section class="section">
    <div class="gallery-intro">
      <p class="eyebrow">DESIGN &amp; PRINT</p>
      <h2>Ideas made to stand out</h2>
      <p>Here are sample design previews showing the kinds of work we can help create for your business, event, or personal project.</p>
    </div>

    <div class="gallery-grid">
      <article class="work-card">
        <div class="artwork art-logo">
          <div class="sample-design">
            <small>Brand identity</small>
            <strong>Your brand.<br>Your story.</strong>
            <span>Logo concepts made with care</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Logo Design</h3>
          <p>A memorable look to help your business get noticed.</p>
          <span class="work-tag">Branding</span>
        </div>
      </article>

      <article class="work-card">
        <div class="artwork art-poster">
          <div class="sample-design">
            <small>Make it an occasion</small>
            <strong>BIG<br>EVENT</strong>
            <span>Posters for launches, offers, and celebrations</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Poster Design</h3>
          <p>Bright, clear posters for events, promotions, and announcements.</p>
          <span class="work-tag">Graphic design</span>
        </div>
      </article>

      <article class="work-card">
        <div class="artwork art-card">
          <div class="sample-design">
            <small>Make the right connection</small>
            <strong>BUSINESS<br>CARDS</strong>
            <span>Professional details, beautifully presented</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Business Cards</h3>
          <p>Share your business contact details with confidence.</p>
          <span class="work-tag">Print design</span>
        </div>
      </article>

      <article class="work-card">
        <div class="artwork art-brand">
          <div class="sample-design">
            <small>Fresh ideas for your business</small>
            <strong>Simple.<br>Natural.<br>Distinctive.</strong>
            <span>Colors and styles that work together</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Brand Identity</h3>
          <p>Coordinated colors and design ideas for a consistent brand.</p>
          <span class="work-tag">Branding</span>
        </div>
      </article>

      <article class="work-card">
        <div class="artwork art-event">
          <div class="sample-design">
            <small>You are invited</small>
            <strong>A DAY<br>TO REMEMBER</strong>
            <span>Invitations and event materials</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Event Materials</h3>
          <p>Invitations and event designs made for your special day.</p>
          <span class="work-tag">Custom design</span>
        </div>
      </article>

      <article class="work-card">
        <div class="artwork art-print">
          <div class="sample-design">
            <small>Designed and prepared</small>
            <strong>PRINT<br>MADE EASY</strong>
            <span>Documents, tags, and everyday print needs</span>
          </div>
        </div>
        <div class="work-copy">
          <h3>Tags &amp; Print</h3>
          <p>Helpful document and print services for everyday needs.</p>
          <span class="work-tag">Print services</span>
        </div>
      </article>
    </div>

    <p class="gallery-note">These are sample previews. Add photos of your actual designs and completed work here as you build your portfolio.</p>
  </section>

  <section class="cta">
    <div>
      <p class="eyebrow">HAVE AN IDEA?</p>
      <h2>Let’s bring it to life.</h2>
      <p>Tell us what you need and we’ll be happy to help.</p>
    </div>
    <a class="btn btn-light" href="contact.html">Contact us</a>
  </section>
</main>

<footer>
  <a class="logo footer-logo" href="index.html"><span>F</span> FELON <small>ONLINE SERVICES</small></a>
  <p>Digital services. Creative solutions.</p>
  <small>© <span id="year"></span> Felon Online Services. All rights reserved.</small>
</footer>
<script src="script.js"></script>
</body>
</html>
