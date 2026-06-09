/* ============================================================
   DailyPulse – main.js  (Fully Responsive)
   ============================================================ */

/* ── DATETIME ── */
function updateDateTime() {
  const now  = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  const el   = document.getElementById('datetime');
  if (el) el.textContent = now.toLocaleDateString('en-GB', opts);
}
updateDateTime();
setInterval(updateDateTime, 60_000);

/* ── SCROLL FADE-IN ── */
const fadeEls  = document.querySelectorAll('.fade-up');
const ioOptions = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, ioOptions);
fadeEls.forEach(el => observer.observe(el));

/* ── LOAD STAGGER ── */
window.addEventListener('load', () => {
  document.querySelectorAll('.fade-up').forEach((el, i) => {
    el.style.transitionDelay = `${i * 60}ms`;
  });
});

/* ── CATEGORY BAND ── */
document.querySelectorAll('.cat-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.cat-link').forEach(l => {
      l.classList.remove('active');
    });

    link.classList.add('active');
    // No preventDefault() so links work normally
  });
});

/* ── DESKTOP NAV ACTIVE ── */
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelectorAll('nav a').forEach(x => {
      x.classList.remove('active');
    });

    a.classList.add('active');
    // No preventDefault() so navigation works
  });
});
/* ── DESKTOP NAV ACTIVE ── */
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('nav a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
  });
});

/* ── HAMBURGER / MOBILE NAV DRAWER ── */
const hamburger  = document.getElementById('hamburger');
const navDrawer  = document.getElementById('navDrawer');
const navOverlay = document.getElementById('navOverlay');

function openDrawer() {
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  navDrawer.classList.add('open');
  navOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  navDrawer.classList.remove('open');
  navOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeDrawer() : openDrawer();
  });
}
if (navOverlay) {
  navOverlay.addEventListener('click', closeDrawer);
}

/* Mobile drawer nav links — close on click */
document.querySelectorAll('.nav-drawer-inner a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelectorAll('.nav-drawer-inner a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
    closeDrawer();
  });
});

/* ── MOBILE SEARCH TOGGLE ── */
const searchToggle     = document.getElementById('searchToggle');
const mobileSearch     = document.getElementById('mobileSearch');
const mobileSearchClose = document.getElementById('mobileSearchClose');
const mobileSearchInput = document.getElementById('mobileSearchInput');

if (searchToggle) {
  searchToggle.addEventListener('click', () => {
    mobileSearch.classList.toggle('open');
    if (mobileSearch.classList.contains('open')) {
      mobileSearchInput.focus();
    }
  });
}
if (mobileSearchClose) {
  mobileSearchClose.addEventListener('click', () => {
    mobileSearch.classList.remove('open');
  });
}
if (mobileSearchInput) {
  mobileSearchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = mobileSearchInput.value.trim();
      if (q) {
        alert(`Searching for: "${q}"\n(In a real app this would navigate to search results.)`);
        mobileSearchInput.value = '';
        mobileSearch.classList.remove('open');
      }
    }
    if (e.key === 'Escape') mobileSearch.classList.remove('open');
  });
}

/* ── DESKTOP SEARCH ── */
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = searchInput.value.trim();
      if (q) {
        alert(`Searching for: "${q}"\n(In a real app this would navigate to search results.)`);
        searchInput.value = '';
      }
    }
  });
}

/* ── NEWSLETTER ── */
const subscribeBtn = document.getElementById('subscribeBtn');
const emailInput   = document.getElementById('emailInput');

if (subscribeBtn && emailInput) {
  subscribeBtn.addEventListener('click', () => {
    const val = emailInput.value.trim();
    if (val.includes('@') && val.includes('.')) {
      emailInput.value          = "✓ You're subscribed!";
      emailInput.style.color    = '#4caf50';
      emailInput.style.borderColor = '#4caf50';
      emailInput.disabled       = true;
      subscribeBtn.textContent  = 'Subscribed ✓';
      subscribeBtn.style.background = '#2a7a2a';
    } else {
      emailInput.style.borderColor = '#BB1919';
      emailInput.placeholder       = 'Please enter a valid email';
      emailInput.value             = '';
      emailInput.focus();
    }
  });
}

/* ── ARTICLE DATA ── */
const articles = {
  'hero': {
    tag:  'World',
    title: 'G7 Leaders Agree on Historic Climate Funding Package at Summit',
    meta:  ['By Sarah Mitchell', '2 hours ago', '5 min read'],
    img:   'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900&h=500&fit=crop',
    body: `
      <p>World leaders gathered at the G7 summit have reached a landmark agreement to commit $500 billion toward green energy transition, in what experts are calling the most ambitious multilateral climate deal in a decade.</p>
      <p>The deal, brokered after three days of intense negotiations, will channel funds into renewable energy infrastructure across developing nations, with a focus on solar, wind, and hydrogen technologies. Signatories include the United States, Germany, France, Japan, Canada, Italy, and the United Kingdom.</p>
      <p>"This is the moment we chose ambition over inaction," said one senior diplomat. "The science is clear — this is the decade that will define the future of our planet."</p>
      <p>Climate campaigners welcomed the announcement but cautioned that implementation would be key, pointing to past pledges that failed to materialise. Independent analysts noted the $500 billion figure represents a significant step up from previous commitments, though they warned financing mechanisms still need to be clarified.</p>
      <p>Markets responded positively, with clean energy stocks rallying on the news. Leaders are expected to sign the formal agreement at a ceremony on Friday before departing the summit.</p>`
  },
  'ai-regulation': {
    tag:  'Technology',
    title: 'AI Regulation Bill Passes Senate Committee Vote',
    meta:  ['By James Colton', '1 hour ago', '4 min read'],
    img:   'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&h=500&fit=crop',
    body: `
      <p>The Senate Commerce Committee has passed a sweeping artificial intelligence regulation bill in a rare bipartisan vote, advancing the legislation to a full Senate floor debate expected later this month.</p>
      <p>The Algorithmic Accountability and Safety Act would require companies deploying AI systems in high-risk domains — including healthcare, finance, and law enforcement — to register with a new federal oversight body and conduct mandatory audits.</p>
      <p>Tech companies have expressed mixed reactions. Some welcomed the clarity that regulation would bring, while others warned that overly prescriptive rules could stifle innovation and push development offshore.</p>
      <p>Civil liberties groups praised provisions banning the use of AI in certain surveillance contexts, though they argued the bill didn't go far enough on facial recognition technology.</p>`
  },
  'markets': {
    tag:  'Business',
    title: 'Markets Rally as Fed Signals Rate Pause Through Q3',
    meta:  ['By Linda Chen', '3 hours ago', '3 min read'],
    img:   'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&h=500&fit=crop',
    body: `
      <p>US equity markets surged to fresh highs on Thursday after Federal Reserve minutes signalled policymakers plan to hold interest rates steady through at least the third quarter of the year.</p>
      <p>The S&P 500 climbed 1.4%, the Nasdaq gained 1.9%, and the Dow Jones Industrial Average added over 400 points. Bond yields fell as investors priced out the possibility of a near-term rate hike.</p>
      <p>The Fed noted that while inflation remains slightly above the 2% target, recent labour market data and slowing consumer spending gave the committee room to hold steady and monitor conditions.</p>
      <p>Analysts said the move provided relief to tech stocks and rate-sensitive sectors that had been under pressure in recent weeks. European and Asian markets are expected to open higher on Friday.</p>`
  },
  'exoplanet': {
    tag:  'Science',
    title: 'New Exoplanet Shows Strongest Signs of Liquid Water Yet',
    meta:  ['By Dr. Yuki Tanaka', '4 hours ago', '6 min read'],
    img:   'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&h=500&fit=crop',
    body: `
      <p>Astronomers using the James Webb Space Telescope have detected what they describe as the most compelling evidence yet for liquid water on an exoplanet, reigniting hopes for the discovery of extraterrestrial life.</p>
      <p>The planet, designated K2-18c, orbits within the habitable zone of its host star and has an atmosphere showing chemical signatures consistent with a water-rich surface environment. Spectroscopic data revealed the presence of water vapour alongside dimethyl sulfide — a compound on Earth produced almost exclusively by living organisms.</p>
      <p>"We want to be careful not to over-interpret," said lead researcher Dr. Aiko Nakamura. "But these are the most exciting atmospheric readings we've seen from an exoplanet. The data demands closer study."</p>
      <p>The findings have been submitted to the journal Nature Astronomy and will undergo peer review. Follow-up observations are planned for later this year.</p>`
  },
  'pm-vote': {
    tag:  'Politics',
    title: 'Prime Minister Faces Confidence Vote After Budget Fallout',
    meta:  ['By Rebecca Walsh', '5 hours ago', '4 min read'],
    img:   'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900&h=500&fit=crop',
    body: `
      <p>The Prime Minister is facing a confidence vote after a bruising week in which economic data revealed a sharper-than-expected rise in unemployment, undermining the government's central election promise.</p>
      <p>Opposition parties from across the spectrum have united to table the motion, with a vote expected before the end of next week. Government whips were working through the night to secure backbench support.</p>
      <p>Polling published this morning showed the governing party trailing by 12 points — the largest deficit recorded in this Parliament. Senior cabinet ministers appeared on morning broadcast programmes to defend the government's economic record.</p>
      <p>Political analysts said the government was likely to survive the vote given its parliamentary majority, but warned the political damage could prove difficult to reverse ahead of the election cycle.</p>`
  },
  'antibiotic': {
    tag:  'Health',
    title: 'WHO Warns of Antibiotic Resistance Reaching Critical Levels',
    meta:  ['By Dr. Fatima Al-Hassan', '6 hours ago', '5 min read'],
    img:   'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&h=500&fit=crop',
    body: `
      <p>The World Health Organization has issued its most urgent warning yet over antibiotic resistance, declaring the phenomenon a "global health emergency" after new data showed resistant infections now kill more people annually than HIV and malaria combined.</p>
      <p>The report, compiled from data across 134 countries, found that bacterial infections resistant to last-resort antibiotics are spreading faster than new drugs are being developed. The pipeline of new antibiotics in clinical trials remains critically thin, with major pharmaceutical companies largely retreating from the market due to low profitability.</p>
      <p>WHO Director-General called on governments to treat the issue with the same urgency as a pandemic. Recommendations included tighter controls on agricultural antibiotic use, mandatory prescription requirements, and a global fund to incentivise new drug development.</p>
      <p>Individual actions recommended include completing antibiotic courses, never sharing prescriptions, and avoiding their use for viral infections such as colds and flu.</p>`
  },
  'ai-hospital': {
    tag:  'Technology',
    title: "Inside the World's First AI-Designed Hospital",
    meta:  ['By Mark Steele', '7 hours ago', '3 min read'],
    img:   'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&h=500&fit=crop',
    body: `
      <p>A revolutionary new medical facility has opened its doors — the world's first hospital whose layout, room configurations, and workflow systems were designed entirely by artificial intelligence.</p>
      <p>The AI analysed decades of patient movement data, staff feedback, and outcomes research to create a building that reduces average nurse walking distance by 30%, maximises natural light in patient rooms, and clusters services that are frequently used together.</p>
      <p>Clinicians who worked alongside the AI during the design phase say the system identified patterns that would have taken human architects years to spot — such as the correlation between window exposure and post-surgical recovery times.</p>`
  },
  'food-system': {
    tag:  'In Depth',
    title: 'The Hidden Cost of the Global Food System',
    meta:  ['By Emma Clarke', 'Yesterday', '12 min read'],
    img:   'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=900&h=500&fit=crop',
    body: `
      <p>A year-long investigation has exposed how the architecture of global food subsidies — worth an estimated $638 billion per year — systematically undermines both food security and environmental sustainability in ways that rarely make headlines.</p>
      <p>Our reporting across twelve countries found that the bulk of government agricultural support flows to large-scale producers of commodity crops: corn, soy, wheat, and sugar. These subsidies keep prices of ultra-processed food artificially low, while fruits, vegetables, and pulses receive a fraction of public support.</p>
      <p>The consequences are playing out on dinner tables and in hospitals worldwide. In wealthy nations, diet-related illness now costs healthcare systems more than the value of the subsidies themselves. In developing countries, cheap imported food is displacing local farmers and eroding food sovereignty.</p>
      <p>Multiple trade economists, agricultural experts, and public health researchers contributed to this investigation, which also reviewed thousands of pages of government documents obtained through freedom-of-information requests.</p>`
  },
  'women-tech': {
    tag:  'Analysis',
    title: 'Why Women in Tech Are Still Leaving at Alarming Rates',
    meta:  ['By Dr. Priya Sharma', '2 days ago', '8 min read'],
    img:   'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&h=500&fit=crop',
    body: `
      <p>Despite a decade of diversity pledges, mentorship programmes, and headline-grabbing commitments from technology's biggest names, women continue to exit the industry at rates significantly higher than men. New longitudinal data covering over 80,000 workers across 200 technology firms reveals the scale of the problem — and points to structural causes that surface-level initiatives cannot fix.</p>
      <p>The data shows women are not leaving because of family commitments, as is commonly assumed. They are leaving because of management practices. Specifically: performance review systems that undervalue collaborative work, promotion pipelines that reward visibility over impact, and workplace cultures that penalise directness in women while rewarding it in men.</p>
      <p>Companies with the lowest attrition rates share a common trait: formal sponsorship programmes at the executive level, pay transparency policies, and structured promotion criteria that remove individual manager discretion. These are policy interventions, not cultural programmes. And the data suggests they work.</p>`
  },
  'taiwan': {
    tag:  'Asia Pacific',
    title: 'Taiwan Strait Tensions Rise After Naval Exercises',
    meta:  ['By David Huang', '8 hours ago', '5 min read'],
    img:   'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=900&h=500&fit=crop',
    body: `
      <p>Tensions in the Taiwan Strait have escalated following a series of large-scale naval exercises conducted close to Taiwan's territorial waters, prompting diplomatic protests and a heightened state of alert from the island's defence forces.</p>
      <p>The exercises involved surface vessels, submarines, and carrier-based aircraft operating in coordinated formations over a 72-hour period. Analysts described the drills as the most extensive in three years.</p>
      <p>Washington condemned the manoeuvres as "destabilising" and announced it would send additional naval assets to the region as a show of support. Taiwan's government urged calm while reaffirming its commitment to self-defence.</p>`
  },
  'peace-talks': {
    tag:  'Middle East',
    title: 'Peace Talks Resume in Geneva With New Framework',
    meta:  ['By Aisha Nour', '9 hours ago', '4 min read'],
    img:   'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=900&h=500&fit=crop',
    body: `
      <p>Delegations from rival factions have returned to the negotiating table in Geneva under a new framework brokered by the United Nations, raising cautious hopes for a breakthrough after months of stalled talks.</p>
      <p>The revised framework introduces a phased confidence-building approach, with each side required to fulfil a series of verifiable commitments before advancing to discussions on the most contentious issues including territorial boundaries and the status of displaced civilians.</p>
      <p>UN mediators said the atmosphere was "constructive" but cautioned that significant obstacles remained. Observers noted that both delegations arrived with political mandates that left limited room for compromise on core issues.</p>`
  },
  'kenya-solar': {
    tag:  'Africa',
    title: "Solar Revolution Powers Rural Kenya's Economic Boom",
    meta:  ['By Amara Diallo', '10 hours ago', '6 min read'],
    img:   'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=900&h=500&fit=crop',
    body: `
      <p>In the remote villages of western Kenya, a quiet transformation is underway. Solar microgrids installed over the past three years have brought reliable electricity to communities that have never been connected to the national grid — and the economic ripple effects are now becoming visible.</p>
      <p>Small businesses report being able to extend operating hours, refrigerate goods, and access the internet for the first time. Mobile money transactions in electrified villages have increased by over 200%, according to data from a local fintech provider.</p>
      <p>The initiative, funded through a public-private partnership involving the Kenyan government and several European development banks, aims to reach two million additional households by 2028.</p>`
  },
  'amazon': {
    tag:  'Environment',
    title: 'Amazon Deforestation Hits Five-Year Low',
    meta:  ['By Carlos Mendes', '11 hours ago', '4 min read'],
    img:   'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=900&h=500&fit=crop',
    body: `
      <p>New satellite data released by Brazil's national space agency shows that deforestation in the Amazon has fallen to its lowest level in five years, marking a significant reversal after a period of sharp acceleration.</p>
      <p>The figures show a 42% decline in cleared forest area compared to the same period last year. Analysts attribute the improvement to a combination of stricter enforcement operations, increased satellite monitoring, and international pressure tied to trade agreements.</p>
      <p>Environmental groups welcomed the data but warned against complacency, noting that secondary forest degradation — which does not show up in headline deforestation figures — remains a significant concern.</p>`
  },
  'gene-therapy': {
    tag:  'Science',
    title: 'Gene Therapy Trial Reverses Type 1 Diabetes in 12 Patients',
    meta:  ['By Prof. Li Wei', '12 hours ago', '5 min read'],
    img:   'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=900&h=500&fit=crop',
    body: `
      <p>Researchers have reported what they describe as "extraordinary" results from a small clinical trial in which a novel gene therapy appeared to reverse Type 1 diabetes in all 12 participants, eliminating their need for insulin injections for a period of up to 18 months.</p>
      <p>The therapy works by reprogramming a small number of the patient's own liver cells to produce insulin in response to blood glucose levels — effectively mimicking the function of the pancreatic beta cells destroyed by the immune system in Type 1 diabetes.</p>
      <p>The trial's lead investigator cautioned that the results, while highly promising, need to be replicated in larger studies before any conclusions can be drawn about long-term efficacy and safety. A Phase 2 trial involving 120 patients is expected to begin next year.</p>`
  }
};

/* ── MODAL ── */
const overlay = document.getElementById('modalOverlay');

function openArticle(id) {
  const art = articles[id];
  if (!art) return;

  document.getElementById('modalTag').innerHTML    = `<span class="story-tag">${art.tag}</span>`;
  document.getElementById('modalTitle').textContent = art.title;
  document.getElementById('modalMeta').innerHTML   = art.meta.map(m => `<span>${m}</span>`).join('');
  document.getElementById('modalImg').src          = art.img;
  document.getElementById('modalBody').innerHTML   = art.body;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeDrawer();
    mobileSearch && mobileSearch.classList.remove('open');
  }
});

/* ── CARD CLICK RIPPLE ── */
document.querySelectorAll('.article-card, .hero-card, .featured-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.transition = 'opacity .12s';
    card.style.opacity    = '.75';
    setTimeout(() => { card.style.opacity = '1'; }, 120);
  });
});

/* ── BACK TO TOP ── */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── SWIPE TO CLOSE MODAL (touch) ── */
let touchStartY = 0;
const modalEl   = document.querySelector('.modal');
if (modalEl) {
  modalEl.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  modalEl.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientY - touchStartY;
    if (delta > 80 && modalEl.scrollTop === 0) closeModal();
  }, { passive: true });
}