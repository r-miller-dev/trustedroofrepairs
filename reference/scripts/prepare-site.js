#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const baseUrl = 'https://trustedroofrepairs.uk';
const today = new Date().toISOString().slice(0, 10);

const COMPANY = {
  name: 'Trusted Roof Repairs',
  legalName: 'Trusted Roof Repairs Colne',
  phoneDisplay: '07467 062511',
  phoneE164: '+447467062511',
  email: 'info@trustedroofrepairscolne.co.uk',
  ogImage: `${baseUrl}/images/photo-roof-ridge-tiles.jpg`,
  oldDomains: [
    'https://www.trustedroofrepairscolne.co.uk',
    'http://www.trustedroofrepairscolne.co.uk',
    'https://trustedroofrepairscolne.co.uk',
    'http://trustedroofrepairscolne.co.uk'
  ]
};

const locations = readJson('site-data/locations.json');
const posts = readJson('site-data/blog-posts.json');

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services.html', label: 'Services' },
  { href: '/locations/', label: 'Locations' },
  { href: '/blog/', label: 'Blog' },
  { href: '/reviews.html', label: 'Reviews' },
  { href: '/faq.html', label: 'FAQ' },
  { href: '/about.html', label: 'About' },
  { href: '/contact.html', label: 'Contact' }
];

const serviceLinks = [
  { href: '/gutters.html', label: 'Gutter Cleaning & Repairs' },
  { href: '/broken-tiles.html', label: 'Slipped & Broken Tile Repairs' },
  { href: '/roof-leaks.html', label: 'Small Roof Leak Repairs' },
  { href: '/chimney-repairs.html', label: 'Chimney & Flashing Repairs' }
];

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${baseUrl}/#organization`,
  name: COMPANY.name,
  url: baseUrl,
  logo: COMPANY.ogImage,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: COMPANY.phoneE164,
      contactType: 'customer service',
      areaServed: 'GB',
      availableLanguage: ['en-GB']
    }
  ]
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${baseUrl}/#website`,
  url: `${baseUrl}/`,
  name: COMPANY.name,
  publisher: {
    '@id': `${baseUrl}/#organization`
  }
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  '@id': `${baseUrl}/#business`,
  name: COMPANY.legalName,
  url: `${baseUrl}/`,
  telephone: COMPANY.phoneE164,
  email: COMPANY.email,
  image: COMPANY.ogImage,
  areaServed: locations.map((location) => location.name),
  serviceType: [
    'Gutter Cleaning and Repair',
    'Slipped Tile Repair',
    'Small Roof Leak Repair',
    'Chimney and Flashing Repair'
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Colne',
    addressRegion: 'Lancashire',
    postalCode: 'BB8',
    addressCountry: 'GB'
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '13:00'
    }
  ]
};

ensureDir('partials');
ensureDir('blog');
ensureDir('locations');

writeFile('partials/site-header.html', renderHeader());
writeFile('partials/site-footer.html', renderFooter(locations));
writeFile('blog/index.html', renderBlogIndex(posts));
writeFile('locations/index.html', renderLocationIndex(locations));
writeFile('chimney-repairs.html', renderChimneyServicePage());

posts.forEach((post) => {
  writeFile(`blog/${post.slug}.html`, renderBlogPost(post));
});

locations.forEach((location) => {
  writeFile(`locations/${location.slug}.html`, renderLocationPage(location));
});

normalizeExistingPages();
writeSitemap();
writeRobots();

console.log('Site preparation complete.');

function renderHeader() {
  const nav = navItems
    .map(
      (item) =>
        `<a href="${item.href}" data-nav-link class="nav-link hover:text-blue-700 transition">${item.label}</a>`
    )
    .join('\n            ');

  return `<div class="bg-blue-900 text-white text-center py-2 md:py-3 px-4 shadow-md sticky top-0 z-50 flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-6">
    <p class="text-xs sm:text-base font-medium">Need help today? Reach out:</p>
    <div class="flex gap-4">
        <a href="tel:${COMPANY.phoneE164}" data-track="call" class="hover:text-blue-200 inline-flex items-center text-base sm:text-lg font-bold transition-transform hover:scale-105">
            <i class="fa-solid fa-phone mr-2"></i> ${COMPANY.phoneDisplay}
        </a>
        <span class="text-blue-400">|</span>
        <a href="https://wa.me/447467062511" data-track="whatsapp" class="text-green-400 hover:text-green-300 inline-flex items-center text-base sm:text-lg font-bold transition-transform hover:scale-105">
            <i class="fa-brands fa-whatsapp mr-2 text-lg sm:text-xl"></i> WhatsApp Us
        </a>
    </div>
</div>
<header class="bg-white shadow-sm py-4 px-4">
    <div class="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        <a href="/" class="flex items-center gap-3 md:gap-4 hover:opacity-90 transition">
            <div class="bg-blue-100 p-3 md:p-4 rounded-full text-blue-700">
                <i class="fa-solid fa-house-chimney-crack text-2xl md:text-4xl"></i>
            </div>
            <div class="text-center md:text-left">
                <p class="text-xl md:text-3xl font-bold text-blue-900 tracking-tight">Trusted Roof Repairs</p>
                <p class="text-gray-600 font-medium text-sm md:text-lg">Colne's Specialist for Small Roof Repairs</p>
            </div>
        </a>
        <nav class="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base font-semibold text-gray-600">
            ${nav}
        </nav>
    </div>
</header>
`;
}

function renderFooter(locationList) {
  const locationsHtml = locationList
    .map(
      (location) =>
        `<li><a href="/locations/${location.slug}.html" class="hover:text-blue-400 transition">Roof Repairs ${location.name}</a></li>`
    )
    .join('');

  const servicesHtml = serviceLinks
    .map(
      (service) =>
        `<li><a href="${service.href}" class="hover:text-blue-400 transition">${service.label}</a></li>`
    )
    .join('');

  return `<footer class="bg-gray-950 text-gray-400 py-12 text-center px-4 mt-auto">
    <div class="max-w-5xl mx-auto">
        <div class="flex justify-center items-center gap-3 mb-6">
            <i class="fa-solid fa-house-chimney-crack text-2xl text-blue-500"></i>
            <h4 class="text-white text-2xl font-bold">Trusted Roof Repairs</h4>
        </div>
        <p class="mb-8 text-lg">Proudly serving Colne, Nelson, Barrowford, Brierfield, Foulridge, and Trawden.</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left bg-gray-900 p-8 rounded-xl">
            <div>
                <h5 class="text-white font-bold mb-4 text-lg">Contact Us</h5>
                <p class="mb-3"><i class="fa-solid fa-phone w-6 text-gray-400"></i> <a href="tel:${COMPANY.phoneE164}" data-track="call" class="hover:text-white transition">${COMPANY.phoneDisplay}</a></p>
                <p><i class="fa-brands fa-whatsapp w-6 text-green-400"></i> <a href="https://wa.me/447467062511" data-track="whatsapp" class="hover:text-white transition">WhatsApp Us</a></p>
            </div>
            <div>
                <h5 class="text-white font-bold mb-4 text-lg">Main Services</h5>
                <ul class="space-y-2">
                    ${servicesHtml}
                </ul>
            </div>
            <div>
                <h5 class="text-white font-bold mb-4 text-lg">Areas We Cover</h5>
                <ul class="space-y-2">
                    ${locationsHtml}
                </ul>
            </div>
        </div>

        <div class="border-t border-gray-800 pt-8 mt-4 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; <script>document.write(new Date().getFullYear())</script> Trusted Roof Repairs Colne. All rights reserved.</p>
            <div class="flex gap-4">
                <a href="/contact.html" class="hover:text-white transition">Contact</a>
                <a href="/faq.html" class="hover:text-white transition">FAQs</a>
            </div>
        </div>
    </div>
</footer>
`;
}

function renderBasePage({
  title,
  description,
  canonicalPath,
  heading,
  heroText,
  contentHtml,
  schema = null,
  ogType = 'website'
}) {
  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const breadcrumbSchema = buildBreadcrumbSchema(canonicalPath, heading);
  const schemaScripts = [organizationSchema, websiteSchema, localBusinessSchema, breadcrumbSchema, schema].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
    <link rel="canonical" href="${canonicalUrl}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:site_name" content="Trusted Roof Repairs">
    <meta property="og:image" content="${COMPANY.ogImage}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#1e3a8a">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaScripts })}</script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;600;700&display=swap');
        body {
            font-family: 'Lexend', sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
        }
    </style>
</head>
<body class="antialiased flex flex-col min-h-screen">
    <div id="site-header"></div>
    <main class="flex-grow">
        <section class="relative bg-cover bg-center bg-no-repeat px-4 py-16 md:py-24 text-center border-b-8 border-blue-600" style="background-image: linear-gradient(rgba(15, 23, 42, 0.82), rgba(15, 23, 42, 0.82)), url('/images/background.png');">
            <div class="max-w-4xl mx-auto relative z-10">
                <p class="text-blue-200 font-bold uppercase tracking-wider mb-4">Trusted Roof Repairs</p>
                <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">${escapeHtml(heading)}</h1>
                <p class="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">${heroText}</p>
            </div>
        </section>
        ${contentHtml}
    </main>
    <div id="site-footer"></div>
    <script src="/menu-loader.js"></script>
    <script src="/analytics-config.js"></script>
    <script src="/analytics.js"></script>
</body>
</html>
`;
}

function renderBlogIndex(postList) {
  const cards = postList
    .map(
      (post) => `<article class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
        <p class="text-sm font-bold text-blue-600 mb-3">${formatDate(post.date)} · ${escapeHtml(post.category)}</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">${escapeHtml(post.title)}</h2>
        <p class="text-gray-700 mb-6">${escapeHtml(post.description)}</p>
        <a href="/blog/${post.slug}.html" class="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-900 transition">Read article <i class="fa-solid fa-arrow-right"></i></a>
      </article>`
    )
    .join('\n');

  const contentHtml = `<section class="py-16 px-4 bg-blue-50 border-b border-blue-100">
      <div class="max-w-5xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Helpful Roofing Advice for Local Homeowners</h2>
          <p class="text-gray-700 text-lg leading-relaxed">These guides are designed around the repair jobs we handle daily in Colne and nearby towns. They target real search questions customers ask before they call.</p>
      </div>
  </section>
  <section class="py-16 px-4 bg-white">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          ${cards}
      </div>
  </section>
  <section class="bg-blue-600 text-white py-16 px-4 text-center">
      <div class="max-w-3xl mx-auto">
          <h3 class="text-3xl md:text-4xl font-bold mb-4">Need advice on a roof issue right now?</h3>
          <p class="text-xl mb-10 text-blue-100">Call or WhatsApp photos for quick, friendly guidance.</p>
          <div class="flex flex-col sm:flex-row justify-center gap-4 max-w-2xl mx-auto">
              <a href="tel:${COMPANY.phoneE164}" data-track="call" class="bg-white text-blue-900 text-xl font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2">
                  <i class="fa-solid fa-phone"></i> Call ${COMPANY.phoneDisplay}
              </a>
              <a href="https://wa.me/447467062511" data-track="whatsapp" class="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2 border-2 border-green-400">
                  <i class="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Us
              </a>
          </div>
      </div>
  </section>`;

  return renderBasePage({
    title: 'Roofing Advice Blog | Trusted Roof Repairs Colne',
    description:
      'Local roof repair guides covering gutter cleaning, slipped tiles, small leaks, and chimney flashing repairs in Colne and nearby areas.',
    canonicalPath: '/blog/',
    heading: 'Roof Repair Advice Blog',
    heroText:
      'Practical guides from a local roofer focused on the small jobs that protect homes from bigger repair bills.',
    contentHtml,
    schema: {
      '@type': 'Blog',
      name: 'Trusted Roof Repairs Blog',
      url: `${baseUrl}/blog/`
    }
  });
}

function renderBlogPost(post) {
  const keywordList = (post.keywords || []).map((keyword) => `<li>${escapeHtml(keyword)}</li>`).join('');
  const articleBody = `<section class="py-16 px-4 bg-white">
      <article class="max-w-4xl mx-auto">
          <p class="text-sm font-bold text-blue-600 mb-3">${formatDate(post.date)} · ${escapeHtml(post.category)}</p>
          <p class="text-gray-700 text-lg mb-8">${escapeHtml(post.description)}</p>
          <div class="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700">
              ${renderPostBody(post)}
          </div>
      </article>
  </section>
  <section class="py-12 px-4 bg-blue-50 border-y border-blue-100">
      <div class="max-w-4xl mx-auto">
          <h2 class="text-2xl font-bold text-blue-900 mb-4">Search terms this page targets</h2>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">${keywordList}</ul>
      </div>
  </section>
  <section class="bg-blue-600 text-white py-16 px-4 text-center">
      <div class="max-w-3xl mx-auto">
          <h3 class="text-3xl md:text-4xl font-bold mb-4">Want this sorted by a local roofer?</h3>
          <p class="text-xl mb-10 text-blue-100">Call today and mention this guide for a faster diagnosis.</p>
          <div class="flex flex-col sm:flex-row justify-center gap-4 max-w-2xl mx-auto">
              <a href="tel:${COMPANY.phoneE164}" data-track="call" class="bg-white text-blue-900 text-xl font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2">
                  <i class="fa-solid fa-phone"></i> Call ${COMPANY.phoneDisplay}
              </a>
              <a href="https://wa.me/447467062511" data-track="whatsapp" class="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2 border-2 border-green-400">
                  <i class="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Us
              </a>
          </div>
      </div>
  </section>`;

  return renderBasePage({
    title: `${post.title} | Trusted Roof Repairs`,
    description: post.description,
    canonicalPath: `/blog/${post.slug}.html`,
    heading: post.title,
    heroText: 'Local, practical roofing advice from jobs we complete every week in and around Colne.',
    contentHtml: articleBody,
    ogType: 'article',
    schema: {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Organization', name: COMPANY.name },
      publisher: { '@type': 'Organization', name: COMPANY.name },
      mainEntityOfPage: `${baseUrl}/blog/${post.slug}.html`
    }
  });
}

function renderPostBody(post) {
  if (post.slug === 'gutter-cleaning-colne-guide') {
    return `<h2>Why gutter blockages escalate quickly</h2>
<p>Overflowing gutters force rainwater down walls, into brick joints, and around window heads. In Colne, repeated wet weather can turn a small overflow into internal damp and peeling paint in one season.</p>
<h2>Signs you should book a gutter clean now</h2>
<ul>
<li>Water is spilling over the front edge during rain.</li>
<li>You can see moss, grass, or plant growth in the gutter run.</li>
<li>Damp patches are appearing on upper walls or near ceilings.</li>
<li>Downpipes are slow to drain after heavy showers.</li>
</ul>
<h2>How often should gutters be cleaned?</h2>
<p>Most homes need gutter clearing once or twice per year. Tree-heavy streets often need checks every autumn and spring.</p>
<h2>Next step</h2>
<p>Book a local inspection before the next period of heavy rain. A fast clean now is cheaper than internal damp repairs later.</p>`;
  }

  if (post.slug === 'slipped-broken-roof-tiles-warning-signs') {
    return `<h2>What causes tiles to slip or crack?</h2>
<p>Common triggers include wind lift, nail fatigue, frost expansion, and accidental foot traffic from previous trades.</p>
<h2>7 warning signs homeowners miss</h2>
<ul>
<li>Tile fragments in the garden.</li>
<li>A visible line break in roof courses.</li>
<li>Dark damp marks in loft corners.</li>
<li>Water stains around chimney breasts.</li>
<li>Rattling sounds during strong wind.</li>
<li>Sunlight visible through the felt layer in loft spaces.</li>
<li>Moss concentration around one roof section.</li>
</ul>
<h2>Why speed matters</h2>
<p>One slipped tile can expose underfelt and battens. If water gets in repeatedly, timber and insulation damage follows.</p>
<h2>Next step</h2>
<p>Ask for a photo-based roof check so you can see exactly which area needs repair before agreeing any work.</p>`;
  }

  if (post.slug === 'small-roof-leak-repair-before-winter') {
    return `<h2>Pre-winter leak prevention checklist</h2>
<ul>
<li>Check loft spaces for fresh stains after rainfall.</li>
<li>Clear all gutters and test downpipe flow.</li>
<li>Inspect flashing around chimneys and abutments.</li>
<li>Replace any broken or lifted tiles before frost cycles.</li>
<li>Seal minor penetrations early to avoid winter expansion damage.</li>
</ul>
<h2>Why winter makes small leaks worse</h2>
<p>Freeze-thaw cycles widen tiny gaps in mortar, lead joints, and tile overlaps. What starts as a minor drip can become a persistent ingress point.</p>
<h2>When to call for urgent help</h2>
<p>Any active dripping, spreading stain, or loft insulation dampness should be treated as urgent, especially before sustained bad weather.</p>
<h2>Next step</h2>
<p>Get a local roof health check now, not after water reaches internal ceilings.</p>`;
  }

  return `<h2>Why chimney flashing fails</h2>
<p>Lead flashing sits at the highest stress point where roof slopes meet masonry. Movement, old mortar joints, and weathering can break seals over time.</p>
<h2>Common chimney leak symptoms</h2>
<ul>
<li>Damp patches around chimney breast plaster.</li>
<li>Staining in loft areas close to the stack.</li>
<li>Water ingress during wind-driven rain from one direction.</li>
<li>Cracked mortar around flashing chase lines.</li>
</ul>
<h2>Typical repair options</h2>
<ul>
<li>Re-dressing or replacing failed lead flashing.</li>
<li>Repointing mortar chase lines securely.</li>
<li>Replacing damaged soakers on slate or tile roofs.</li>
<li>Resetting loose chimney pots and capping as needed.</li>
</ul>
<h2>Next step</h2>
<p>A targeted chimney inspection with photos helps confirm whether a small repair is enough or if deeper masonry work is needed.</p>`;
}

function renderLocationIndex(locationList) {
  const cards = locationList
    .map(
      (location) => `<article class="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Roof Repairs in ${escapeHtml(location.name)}</h2>
        <p class="text-gray-700 mb-6">${escapeHtml(location.intro)}</p>
        <a href="/locations/${location.slug}.html" class="inline-flex items-center gap-2 text-blue-700 font-bold hover:text-blue-900 transition">View local service page <i class="fa-solid fa-arrow-right"></i></a>
      </article>`
    )
    .join('\n');

  const contentHtml = `<section class="py-16 px-4 bg-blue-50 border-b border-blue-100">
      <div class="max-w-5xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Local Roofing Support Across East Lancashire</h2>
          <p class="text-gray-700 text-lg leading-relaxed">Each area page below is optimized for local search intent, so customers can find trusted roof repair help near them.</p>
      </div>
  </section>
  <section class="py-16 px-4 bg-white">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          ${cards}
      </div>
  </section>`;

  return renderBasePage({
    title: 'Roof Repair Areas We Cover | Trusted Roof Repairs',
    description:
      'Explore local roof repair pages for Colne, Nelson, Barrowford, Brierfield, Foulridge, and Trawden. Small roofing jobs handled quickly.',
    canonicalPath: '/locations/',
    heading: 'Roof Repairs In Your Area',
    heroText: 'We focus on nearby towns so we can respond faster and keep repair costs sensible.',
    contentHtml,
    schema: {
      '@type': 'ItemList',
      name: 'Roof repair locations',
      itemListElement: locations.map((location, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: location.name,
        url: `${baseUrl}/locations/${location.slug}.html`
      }))
    }
  });
}

function renderLocationPage(location) {
  const nearbyAreas = location.areas.map((area) => `<li>${escapeHtml(area)}</li>`).join('');
  const services = serviceLinks
    .map(
      (service) => `<li class="flex items-start gap-3"><i class="fa-solid fa-check text-blue-500 mt-1"></i><span><a href="${service.href}" class="font-bold text-blue-800 hover:text-blue-900">${service.label}</a> tailored for ${escapeHtml(location.name)} properties.</span></li>`
    )
    .join('');

  const contentHtml = `<section class="py-16 px-4 bg-white border-b border-gray-100">
      <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
              <h2 class="text-3xl font-bold text-gray-900 mb-4">Reliable small roof jobs in ${escapeHtml(location.name)}</h2>
              <p class="text-gray-700 text-lg leading-relaxed mb-6">${escapeHtml(location.intro)} We concentrate on practical repairs that protect your property quickly without pushing unnecessary major works.</p>
              <h3 class="text-2xl font-bold text-blue-900 mb-3">Local areas we regularly attend</h3>
              <ul class="list-disc list-inside text-gray-700 space-y-2 mb-6">${nearbyAreas}</ul>
              <p class="text-gray-700">Postcode focus: <strong>${escapeHtml(location.postcode)}</strong></p>
          </div>
          <div class="bg-blue-50 border border-blue-100 rounded-2xl p-8">
              <h3 class="text-2xl font-bold text-blue-900 mb-4">Most requested services in ${escapeHtml(location.name)}</h3>
              <ul class="space-y-4 text-gray-700">${services}</ul>
          </div>
      </div>
  </section>
  <section class="py-16 px-4 bg-gray-900 text-white">
      <div class="max-w-4xl mx-auto">
          <h2 class="text-3xl font-bold mb-6 text-blue-200">Why homeowners in ${escapeHtml(location.name)} call us</h2>
          <ul class="space-y-4 text-lg text-gray-200">
              <li class="flex items-start gap-3"><i class="fa-solid fa-circle-check text-green-400 mt-1"></i><span>Fast communication by phone and WhatsApp.</span></li>
              <li class="flex items-start gap-3"><i class="fa-solid fa-circle-check text-green-400 mt-1"></i><span>Honest pricing for small repair jobs.</span></li>
              <li class="flex items-start gap-3"><i class="fa-solid fa-circle-check text-green-400 mt-1"></i><span>Local knowledge of recurring roof issues in East Lancashire weather.</span></li>
          </ul>
      </div>
  </section>
  <section class="bg-blue-600 text-white py-16 px-4 text-center">
      <div class="max-w-3xl mx-auto">
          <h3 class="text-3xl md:text-4xl font-bold mb-4">Need roof repair in ${escapeHtml(location.name)}?</h3>
          <p class="text-xl mb-10 text-blue-100">Call now for a fast local response and a no-pressure quote.</p>
          <div class="flex flex-col sm:flex-row justify-center gap-4 max-w-2xl mx-auto">
              <a href="tel:${COMPANY.phoneE164}" data-track="call" class="bg-white text-blue-900 text-xl font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2">
                  <i class="fa-solid fa-phone"></i> Call ${COMPANY.phoneDisplay}
              </a>
              <a href="https://wa.me/447467062511" data-track="whatsapp" class="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2 border-2 border-green-400">
                  <i class="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Us
              </a>
          </div>
      </div>
  </section>`;

  return renderBasePage({
    title: `Roof Repairs ${location.name} | Trusted Roof Repairs`,
    description: `${location.intro} Covering ${location.postcode} with fast small roof, tile, leak and gutter repair support.`,
    canonicalPath: `/locations/${location.slug}.html`,
    heading: `Roof Repairs in ${location.name}`,
    heroText: `Small roof jobs in ${location.name} handled quickly and professionally by a local team.`,
    contentHtml,
    schema: {
      '@type': 'Service',
      serviceType: `Roof Repairs in ${location.name}`,
      areaServed: {
        '@type': 'City',
        name: location.name
      },
      provider: {
        '@id': `${baseUrl}/#business`
      },
      url: `${baseUrl}/locations/${location.slug}.html`
    }
  });
}

function renderChimneyServicePage() {
  const contentHtml = `<section class="bg-blue-50 py-16 px-4 border-b border-blue-100">
      <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Chimney Repairs for Small but Costly Problems</h2>
          <p class="text-gray-700 text-lg md:text-xl leading-relaxed">Loose mortar, cracked flashing, and damaged chimney pots can all lead to hidden roof leaks. We focus on targeted repairs that stabilize your chimney without unnecessary larger works.</p>
      </div>
  </section>
  <section class="py-16 px-4 bg-white">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div class="overflow-hidden rounded-2xl shadow-lg border border-gray-100">
              <img src="/images/photo-stone-chimney-lead-flashing-roof.jpg" alt="Chimney flashing repair in Colne" loading="lazy" decoding="async" class="w-full h-full object-cover aspect-video md:aspect-square hover:scale-105 transition-transform duration-700">
          </div>
          <div>
              <h3 class="text-3xl font-bold text-gray-900 mb-4">What we repair</h3>
              <ul class="space-y-4 text-gray-700 text-lg mb-8">
                  <li class="flex items-start gap-3"><i class="fa-solid fa-check text-blue-500 mt-1"></i><span><strong class="text-gray-900">Lead flashing faults:</strong> leaking or lifted flashing around the stack base.</span></li>
                  <li class="flex items-start gap-3"><i class="fa-solid fa-check text-blue-500 mt-1"></i><span><strong class="text-gray-900">Mortar joint failure:</strong> cracked pointing and open joints on exposed stacks.</span></li>
                  <li class="flex items-start gap-3"><i class="fa-solid fa-check text-blue-500 mt-1"></i><span><strong class="text-gray-900">Loose chimney pots:</strong> reset and secured to reduce weather risk.</span></li>
              </ul>
              <p class="text-gray-700 text-lg">Every repair starts with clear photos and straightforward advice so you can approve only the work you actually need.</p>
          </div>
      </div>
  </section>
  <section class="bg-blue-600 text-white py-16 px-4 text-center">
      <div class="max-w-3xl mx-auto">
          <h3 class="text-3xl md:text-4xl font-bold mb-4">Need chimney repair advice today?</h3>
          <p class="text-xl mb-10 text-blue-100">Call or WhatsApp photos and we will guide you on the next step.</p>
          <div class="flex flex-col sm:flex-row justify-center gap-4 max-w-2xl mx-auto">
              <a href="tel:${COMPANY.phoneE164}" data-track="call" class="bg-white text-blue-900 text-xl font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2">
                  <i class="fa-solid fa-phone"></i> Call ${COMPANY.phoneDisplay}
              </a>
              <a href="https://wa.me/447467062511" data-track="whatsapp" class="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-3 w-full sm:w-1/2 border-2 border-green-400">
                  <i class="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Us
              </a>
          </div>
      </div>
  </section>`;

  return renderBasePage({
    title: 'Chimney Repairs in Colne | Trusted Roof Repairs',
    description:
      'Targeted chimney and flashing repairs in Colne, Nelson and nearby areas. Stop chimney-related roof leaks quickly with clear, honest quotes.',
    canonicalPath: '/chimney-repairs.html',
    heading: 'Chimney & Flashing Repairs',
    heroText:
      'Small chimney defects can cause repeat leaks. We diagnose and repair them quickly before water damage spreads.',
    contentHtml,
    schema: {
      '@type': 'Service',
      serviceType: 'Chimney and flashing repairs',
      areaServed: locations.map((location) => location.name),
      provider: { '@id': `${baseUrl}/#business` },
      url: `${baseUrl}/chimney-repairs.html`
    }
  });
}

function normalizeExistingPages() {
  const files = walkHtmlFiles(rootDir)
    .filter((filePath) => !filePath.includes(`${path.sep}partials${path.sep}`))
    .filter((filePath) => !filePath.includes(`${path.sep}blog${path.sep}`))
    .filter((filePath) => !filePath.includes(`${path.sep}locations${path.sep}`))
    .filter((filePath) => path.basename(filePath) !== 'menu.html')
    .filter((filePath) => path.basename(filePath) !== 'chimney-repairs.html');

  files.forEach((filePath) => {
    let html = fs.readFileSync(filePath, 'utf8');

    const relativePath = toPosixPath(path.relative(rootDir, filePath));
    const isThankYouPage = relativePath === 'thank-you.html';
    const canonicalPath = canonicalPathFromFile(relativePath);
    const pageTitle = extractTitle(html) || titleFromPath(canonicalPath);

    html = normalizeOldDomainAndPhone(html);
    html = normalizeDocumentLanguage(html);

    const htmlCloseIndex = html.toLowerCase().indexOf('</html>');
    if (htmlCloseIndex !== -1) {
      html = `${html.slice(0, htmlCloseIndex + 7)}\n`;
    }

    html = html.replace(/\s*<div class="bg-blue-900[\s\S]*?<div id="menu-placeholder"><\/div>\s*/m, '\n\n    <div id="site-header"></div>\n\n');
    html = html.replace(/\s*<div id="menu-placeholder"><\/div>\s*/m, '\n\n    <div id="site-header"></div>\n\n');

    html = html.replace(/\s*<footer class="bg-gray-950[\s\S]*?<\/footer>\s*/m, '\n\n    <div id="site-footer"></div>\n\n');

    if (!html.includes('id="site-header"') && html.includes('<main')) {
      html = html.replace('<main', '    <div id="site-header"></div>\n\n    <main');
    }

    if (!html.includes('id="site-footer"') && html.includes('</main>')) {
      html = html.replace('</main>', '</main>\n\n    <div id="site-footer"></div>');
    }

    html = html.replace(/\s*<script src="menu-loader\.js"><\/script>\s*/g, '\n');
    html = html.replace(/\s*<script src="\/menu-loader\.js"><\/script>\s*/g, '\n');
    html = html.replace(/\s*<script src="analytics-config\.js"><\/script>\s*/g, '\n');
    html = html.replace(/\s*<script src="\/analytics-config\.js"><\/script>\s*/g, '\n');
    html = html.replace(/\s*<script src="analytics\.js"><\/script>\s*/g, '\n');
    html = html.replace(/\s*<script src="\/analytics\.js"><\/script>\s*/g, '\n');

    if (!html.includes('rel="canonical"') && html.includes('</head>')) {
      html = html.replace('</head>', `    <link rel="canonical" href="${baseUrl}${canonicalPath}\">\n</head>`);
    }

    html = ensureMetaTag(
      html,
      'robots',
      isThankYouPage
        ? 'noindex,follow'
        : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
    );
    html = ensureOgImage(html, COMPANY.ogImage);
    html = ensureThemeColor(html, '#1e3a8a');
    html = ensurePreconnects(html);

    if (relativePath === 'index.html' && !/<h1\b/i.test(html) && html.includes('<main')) {
      html = html.replace('<main class="flex-grow">', '<main class="flex-grow">\n        <h1 class="sr-only">Roof Repairs in Colne and Nearby Areas</h1>');
    }

    html = ensureBreadcrumbSchema(html, canonicalPath, pageTitle);
    html = ensureImageAttrs(html);
    if (!isThankYouPage) {
      html = ensureSeoHubSection(html);
    }

    if (html.includes('</body>')) {
      html = html.replace(
        '</body>',
        '    <script src="/menu-loader.js"></script>\n    <script src="/analytics-config.js"></script>\n    <script src="/analytics.js"></script>\n</body>'
      );
    }

    fs.writeFileSync(filePath, html, 'utf8');
  });
}

function ensureSeoHubSection(html) {
  if (html.includes('data-seo-hub="true"')) return html;
  if (!html.includes('</main>')) return html;

  const section = `\n\n        <section data-seo-hub="true" class="py-14 px-4 bg-blue-50 border-y border-blue-100">\n            <div class="max-w-6xl mx-auto">\n                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">\n                    <div class="bg-white rounded-2xl p-6 border border-blue-100">\n                        <h3 class="text-xl font-bold text-blue-900 mb-3">Core Services</h3>\n                        <ul class="space-y-2 text-gray-700">\n                            <li><a href="/gutters.html" class="hover:text-blue-700 transition">Gutter Cleaning & Repairs</a></li>\n                            <li><a href="/broken-tiles.html" class="hover:text-blue-700 transition">Slipped & Broken Tile Repairs</a></li>\n                            <li><a href="/roof-leaks.html" class="hover:text-blue-700 transition">Small Roof Leak Repairs</a></li>\n                            <li><a href="/chimney-repairs.html" class="hover:text-blue-700 transition">Chimney & Flashing Repairs</a></li>\n                        </ul>\n                    </div>\n                    <div class="bg-white rounded-2xl p-6 border border-blue-100">\n                        <h3 class="text-xl font-bold text-blue-900 mb-3">Service Areas</h3>\n                        <ul class="space-y-2 text-gray-700">\n                            <li><a href="/locations/colne.html" class="hover:text-blue-700 transition">Roof Repairs Colne</a></li>\n                            <li><a href="/locations/nelson.html" class="hover:text-blue-700 transition">Roof Repairs Nelson</a></li>\n                            <li><a href="/locations/barrowford.html" class="hover:text-blue-700 transition">Roof Repairs Barrowford</a></li>\n                            <li><a href="/locations/trawden.html" class="hover:text-blue-700 transition">Roof Repairs Trawden</a></li>\n                        </ul>\n                    </div>\n                    <div class="bg-white rounded-2xl p-6 border border-blue-100">\n                        <h3 class="text-xl font-bold text-blue-900 mb-3">Advice & Guides</h3>\n                        <ul class="space-y-2 text-gray-700">\n                            <li><a href="/blog/gutter-cleaning-colne-guide.html" class="hover:text-blue-700 transition">Gutter Cleaning Guide</a></li>\n                            <li><a href="/blog/slipped-broken-roof-tiles-warning-signs.html" class="hover:text-blue-700 transition">Broken Tile Warning Signs</a></li>\n                            <li><a href="/blog/small-roof-leak-repair-before-winter.html" class="hover:text-blue-700 transition">Pre-Winter Leak Checklist</a></li>\n                            <li><a href="/blog/" class="hover:text-blue-700 transition">View all roofing blog posts</a></li>\n                        </ul>\n                    </div>\n                </div>\n            </div>\n        </section>`;

  return html.replace('</main>', `${section}\n    </main>`);
}

function normalizeDocumentLanguage(html) {
  if (/<html[^>]*\slang=/i.test(html)) {
    return html.replace(/<html([^>]*?)\slang="[^"]*"([^>]*)>/i, '<html$1 lang="en-GB"$2>');
  }
  return html.replace(/<html([^>]*)>/i, '<html$1 lang="en-GB">');
}

function normalizeOldDomainAndPhone(html) {
  let updated = html;
  COMPANY.oldDomains.forEach((domain) => {
    updated = updated.split(domain).join(baseUrl);
  });

  updated = updated
    .replace(/tel:07123456789/g, `tel:${COMPANY.phoneE164}`)
    .replace(/tel:\+?447123456789/g, `tel:${COMPANY.phoneE164}`)
    .replace(/"telephone"\s*:\s*"07123456789"/g, `"telephone": "${COMPANY.phoneE164}"`)
    .replace(/"telephone"\s*:\s*"07467062511"/g, `"telephone": "${COMPANY.phoneE164}"`)
    .replace(/<a href="tel:[^"]*">07467 062511<\/a>/g, `<a href="tel:${COMPANY.phoneE164}">${COMPANY.phoneDisplay}</a>`);

  return updated;
}

function ensureMetaTag(html, name, content) {
  const regex = new RegExp(`<meta\\s+name="${escapeRegExp(name)}"[^>]*>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, `<meta name="${name}" content="${content}">`);
  }

  return html.replace('</head>', `    <meta name="${name}" content="${content}">\n</head>`);
}

function ensureOgImage(html, imageUrl) {
  const regex = /<meta\s+property="og:image"[^>]*>/i;
  if (regex.test(html)) {
    return html.replace(regex, `<meta property="og:image" content="${imageUrl}">`);
  }

  return html.replace('</head>', `    <meta property="og:image" content="${imageUrl}">\n</head>`);
}

function ensureThemeColor(html, color) {
  const regex = /<meta\s+name="theme-color"[^>]*>/i;
  if (regex.test(html)) {
    return html.replace(regex, `<meta name="theme-color" content="${color}">`);
  }

  return html.replace('</head>', `    <meta name="theme-color" content="${color}">\n</head>`);
}

function ensurePreconnects(html) {
  const add = [];
  if (!/href="https:\/\/fonts\.googleapis\.com"/i.test(html)) {
    add.push('    <link rel="preconnect" href="https://fonts.googleapis.com">');
  }
  if (!/href="https:\/\/fonts\.gstatic\.com"/i.test(html)) {
    add.push('    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>');
  }

  if (!add.length) return html;
  return html.replace('</head>', `${add.join('\n')}\n</head>`);
}

function ensureImageAttrs(html) {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    let nextTag = tag;

    if (!/\balt=/.test(nextTag)) {
      nextTag = nextTag.replace('<img', '<img alt="Roof repair image"');
    }
    if (!/\bloading=/.test(nextTag)) {
      nextTag = nextTag.replace('<img', '<img loading="lazy"');
    }
    if (!/\bdecoding=/.test(nextTag)) {
      nextTag = nextTag.replace('<img', '<img decoding="async"');
    }

    return nextTag;
  });
}

function ensureBreadcrumbSchema(html, canonicalPath, pageTitle) {
  if (canonicalPath === '/') return html;
  if (/"@type"\s*:\s*"BreadcrumbList"/i.test(html)) return html;

  const crumb = buildBreadcrumbSchema(canonicalPath, pageTitle);
  if (!crumb) return html;

  return html.replace(
    '</head>',
    `    <script type="application/ld+json">${JSON.stringify(crumb)}</script>\n</head>`
  );
}

function buildBreadcrumbSchema(canonicalPath, pageTitle) {
  if (canonicalPath === '/') return null;

  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${baseUrl}/`
    }
  ];

  if (canonicalPath.startsWith('/blog/')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog/` });
    if (canonicalPath !== '/blog/') {
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: cleanTitle(pageTitle),
        item: `${baseUrl}${canonicalPath}`
      });
    }
  } else if (canonicalPath.startsWith('/locations/')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Locations', item: `${baseUrl}/locations/` });
    if (canonicalPath !== '/locations/') {
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: cleanTitle(pageTitle),
        item: `${baseUrl}${canonicalPath}`
      });
    }
  } else {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: cleanTitle(pageTitle),
      item: `${baseUrl}${canonicalPath}`
    });
  }

  if (items.length < 2) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
  };
}

function cleanTitle(text) {
  return String(text || '')
    .replace(/\s*\|\s*Trusted Roof Repairs.*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  return (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
}

function titleFromPath(canonicalPath) {
  if (canonicalPath === '/') return 'Home';
  const last = canonicalPath.split('/').filter(Boolean).pop() || '';
  return last
    .replace(/\.html$/i, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function writeSitemap() {
  const htmlFiles = walkHtmlFiles(rootDir)
    .filter((filePath) => !filePath.includes(`${path.sep}partials${path.sep}`))
    .filter((filePath) => path.basename(filePath) !== 'menu.html')
    .filter((filePath) => path.basename(filePath) !== 'thank-you.html');

  const urls = htmlFiles
    .map((filePath) => toPosixPath(path.relative(rootDir, filePath)))
    .map((relativePath) => ({
      loc: `${baseUrl}${canonicalPathFromFile(relativePath)}`,
      priority: priorityForPath(relativePath)
    }))
    .sort((a, b) => a.loc.localeCompare(b.loc));

  const entries = urls
    .map(
      (url) => `  <url>\n    <loc>${url.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${url.priority}</priority>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  writeFile('sitemap.xml', xml);
}

function writeRobots() {
  const content = `User-agent: *\nAllow: /\nDisallow: /partials/\nDisallow: /site-data/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
  writeFile('robots.txt', content);
}

function walkHtmlFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtmlFiles(fullPath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function canonicalPathFromFile(relativePath) {
  if (relativePath === 'index.html') return '/';
  if (relativePath.endsWith('/index.html')) {
    return `/${relativePath.slice(0, -'index.html'.length)}`;
  }

  return `/${relativePath}`;
}

function priorityForPath(relativePath) {
  if (relativePath === 'index.html') return '1.0';
  if (relativePath.startsWith('locations/')) return '0.86';
  if (relativePath.startsWith('blog/')) return '0.82';
  if (
    relativePath.includes('services') ||
    relativePath.includes('gutters') ||
    relativePath.includes('roof-leaks') ||
    relativePath.includes('broken-tiles') ||
    relativePath.includes('chimney')
  ) {
    return '0.9';
  }

  return '0.75';
}

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function ensureDir(relativeDirPath) {
  fs.mkdirSync(path.join(rootDir, relativeDirPath), { recursive: true });
}

function readJson(relativeFilePath) {
  return JSON.parse(fs.readFileSync(path.join(rootDir, relativeFilePath), 'utf8'));
}

function writeFile(relativeFilePath, content) {
  fs.writeFileSync(path.join(rootDir, relativeFilePath), content, 'utf8');
}

function toPosixPath(filePath) {
  return filePath.split(path.sep).join('/');
}

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
