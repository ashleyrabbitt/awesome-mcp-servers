import {escapeHTML} from "./catalog.mjs";

const programs = [
  {
    "group": "capital",
    "name": "Y Combinator",
    "status": "Winter 2027 · late applications",
    "terms": "$500,000 at acceptance. $125,000 buys 7%. A separate $375,000 uncapped most-favored-nation SAFE can add ownership when it converts.",
    "fit": "Early-stage teams able to work in San Francisco from January through March. The November 2 on-time deadline passed. YC still reviews late applications without a promised decision date.",
    "action": "Apply to YC",
    "url": "https://www.ycombinator.com/apply",
    "sourceLabel": "Standard deal",
    "source": "https://www.ycombinator.com/deal"
  },
  {
    "group": "capital",
    "name": "a16z speedrun",
    "status": "Next residency review",
    "terms": "Up to $1M. The first $500,000 buys 10% via a SAFE. Up to $500,000 more depends on a qualifying round of at least $2M within 18 months.",
    "fit": "For teams already building and able to attend 12 weeks in San Francisco. The SR008 window closed November 1. Later submissions go to the next residency.",
    "action": "Apply for a future residency",
    "url": "https://speedrun.a16z.com/apply",
    "sourceLabel": "Funding and dates",
    "source": "https://speedrun.a16z.com/faq"
  },
  {
    "group": "capital",
    "name": "South Park Commons Founder Fellowship",
    "status": "Watch spring 2027",
    "terms": "$400,000 for 7% via a SAFE, plus $600,000 committed for the next external funding round.",
    "fit": "For founders exploring a new company. Fall applications closed. The fellowship has its own cycle, separate from general community membership.",
    "action": "Check fellowship intake",
    "url": "https://www.southparkcommons.com/apply?pathway=funding",
    "sourceLabel": "Fellowship terms",
    "source": "https://www.southparkcommons.com/founder-fellowship"
  },
  {
    "group": "capital",
    "name": "Neo Residency",
    "status": "Winter 2027 · confirm intake",
    "terms": "$750,000 on an uncapped SAFE for startups. Neo also has rights to participate in the next equity round up to 5% total ownership.",
    "fit": "For early teams building in San Francisco. The Winter 2027 listing describes the residency without a confirmed cutoff. Student grants have different terms.",
    "action": "Check the residency",
    "url": "https://neo.com/residency",
    "sourceLabel": "Program portal",
    "source": "https://portal.neo.com/residency"
  },
  {
    "group": "capital",
    "name": "Entrepreneurs First (EF)",
    "status": "Rolling · US funding route",
    "terms": "Up to $250,000. EF invests $125,000 for 8%. The optional second $125,000 is an uncapped MFN SAFE tied to San Francisco relocation and Delaware C-corporation formation.",
    "fit": "For individuals going full time. The US route includes three months in San Francisco. EF also offers a separate $10,000 exploration fellowship.",
    "action": "Choose a US application path",
    "url": "https://www.joinef.com/faqs/us/"
  },
  {
    "group": "capital",
    "name": "Project Europe",
    "status": "Rolling · eligibility restricted",
    "terms": "€200,000 for 6.66%. The fund backs technical founders from the idea stage.",
    "fit": "Applicants must be 25 or younger and starting the company from Europe. A European customer or a plan to expand there does not meet the location condition by itself.",
    "action": "Check fit and apply",
    "url": "https://www.projecteurope.co/"
  },
  {
    "group": "capital",
    "name": "EWOR",
    "status": "Rolling · two fellowships",
    "terms": "Traction invests €500,000 at acceptance. That includes €110,000 at a €1.5M post-money cap and €390,000 on an uncapped MFN instrument. Ideation offers up to €300,000 at EWOR’s option and charges 3% equity tuition if it invests.",
    "fit": "Traction suits teams with early users, revenue or pilots. The program is virtual-first with in-person opportunities. Ask which gatherings your track requires.",
    "action": "Apply to EWOR",
    "url": "https://www.ewor.com/",
    "sourceLabel": "Compare fellowship terms",
    "source": "https://www.ewor.com/faq"
  },
  {
    "group": "capital",
    "name": "Antler Nordics",
    "status": "Rolling · Nordic locations",
    "terms": "If Antler invests, €200,000 comes first. That includes €100,000 for 8.5% and €100,000 on an uncapped MFN convertible. Up to €300,000 more can follow a qualifying professional round within nine months.",
    "fit": "For founders building through a Nordic residency. Antler publishes different terms by geography. Use the terms for the location you would attend.",
    "action": "Explore Nordic intake",
    "url": "https://www.antler.co/nordics",
    "sourceLabel": "See locations and start dates",
    "source": "https://www.antler.co/cohort-start-dates"
  },
  {
    "group": "capital",
    "name": "Seedcamp",
    "status": "Investor pitch · no fixed cohort",
    "terms": "Typical first check of $350,000–$1.25M. The fund negotiates the investment. There is no standard ownership percentage on its FAQ.",
    "fit": "Best suited to a company based in Europe or Israel, or one with a distinctive European connection. Prepare a fundraising pitch for a first-check investor.",
    "action": "Contact Seedcamp",
    "url": "https://seedcamp.com/contact/",
    "sourceLabel": "Investment criteria",
    "source": "https://seedcamp.com/faqs/"
  },
  {
    "group": "capital",
    "name": "Techstars",
    "status": "Select a cohort",
    "terms": "The standard offer is $220,000. It includes a $20,000 convertible equity agreement for 5% common equity plus $200,000 on an uncapped MFN SAFE. Asia-Pacific programs use a smaller SAFE and total $120,000.",
    "fit": "Choose a program by sector, location, schedule and mentor access. Deadlines are program-specific. The listed New York spring 2027 deadline was November 18.",
    "action": "Find an accelerator",
    "url": "https://www.techstars.com/accelerators",
    "sourceLabel": "Standard terms and exceptions",
    "source": "https://www.techstars.com/investment-terms"
  },
  {
    "group": "capital",
    "name": "Bethnal Green Ventures",
    "status": "Spring 2027 · UK impact",
    "terms": "£80,000 for 7% for the spring 2027 tech-for-good program. The £60,000 figure applied to the autumn 2026 cohort.",
    "fit": "For early ventures with measurable social or environmental impact. Requires UK incorporation or a plan to incorporate there, UK work rights and participation in a London hybrid program.",
    "action": "Spring program and criteria",
    "url": "https://www.bethnalgreenventures.com/apply",
    "sourceLabel": "Current investment offer",
    "source": "https://www.bethnalgreenventures.com/our-offer"
  },
  {
    "group": "support",
    "name": "Google for Startups Accelerator: United States",
    "status": "Cohort window unconfirmed",
    "terms": "Equity-free ten-week hybrid accelerator with technical mentorship. Google Cloud credits require a separate eligibility review.",
    "fit": "US technology companies with traction, ideally seed to Series A. Bring a technical lead and a concrete engineering problem. Check the program page for the next intake.",
    "action": "Check US accelerator",
    "url": "https://startup.google.com/programs/accelerator/united-states/"
  },
  {
    "group": "support",
    "name": "Florida Atlantic University · The Runway",
    "status": "Application listed open",
    "terms": "Customer discovery, team mentoring, pitch practice and introductions in Boca Raton. The program describes its benefits as resources and services.",
    "fit": "Consider this for a scalable AI product. Community applicants must have at least 51% of founders and executives living in Florida and able to attend in person.",
    "action": "See program and application",
    "url": "https://www.fau.edu/hometown/therunway/venture-program/",
    "sourceLabel": "Eligibility rules (PDF)",
    "source": "https://www.fau.edu/therunway/documents/fau-eii-venture-program-eligibility-and-rules-regulations-jan-2026.pdf"
  },
  {
    "group": "support",
    "name": "Florida SBDC at FAU",
    "status": "Request consulting",
    "terms": "No-cost business consulting for entrepreneurs and small businesses in Palm Beach and Broward counties.",
    "fit": "A local starting point for clarifying a first market, preparing a financing conversation or testing an offer. Bring one decision and the figures that bear on it.",
    "action": "Request local advising",
    "url": "https://floridasbdc.org/find/fau/",
    "sourceLabel": "Consulting services",
    "source": "https://floridasbdc.org/services/consulting/"
  },
  {
    "group": "support",
    "name": "NVIDIA Inception",
    "status": "Rolling membership",
    "terms": "Free membership without an equity requirement. Benefits include technical resources, training and access to eligible partner offers.",
    "fit": "Incorporated startups under ten years old need a working website and at least one employed developer. Consulting and outsourced-development firms are excluded.",
    "action": "Review and apply",
    "url": "https://www.nvidia.com/en-us/startups/",
    "sourceLabel": "Eligibility FAQ",
    "source": "https://perspectives.nvidia.com/nvidia-inception/faq/inception-eligibility-before-revenue-funding-or-deployment"
  },
  {
    "group": "credits",
    "name": "AWS Activate Founders",
    "status": "Direct self-funded route",
    "terms": "AWS credits start at $1,000. Selected self-funded startups may qualify for up to $5,000. The separate Portfolio tier requires an Activate Provider organization ID.",
    "fit": "Pre-Series B, founded in the last ten years, with an AWS paid-tier account and qualifying prior-credit history. Price the intended AWS workload before applying.",
    "action": "Choose an Activate tier",
    "url": "https://aws.amazon.com/startups/credits/"
  },
  {
    "group": "credits",
    "name": "Google for Startups Cloud Program",
    "status": "Start tier · pre-funded",
    "terms": "$2,000 in eligible Google Cloud credits on the Start tier. Larger funded tiers require different evidence.",
    "fit": "The Start tier is aimed at startups founded in the past two years with a working MVP, a business model and plans to seek venture funding. Prior credits and business type also matter.",
    "action": "Explore the cloud program",
    "url": "https://cloud.google.com/startup",
    "sourceLabel": "Eligibility FAQ",
    "source": "https://cloud.google.com/startup/faq"
  },
  {
    "group": "credits",
    "name": "Microsoft for Startups",
    "status": "Direct or investor-referred",
    "terms": "Azure credits and product support. Microsoft documents a $200 starter-credit path without an investor code. Larger benefits depend on verification, usage or investor referral.",
    "fit": "For privately held, for-profit startups that own a software product or service and meet funding and prior-credit limits. Agencies and consultancies are excluded.",
    "action": "Review paths and apply",
    "url": "https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application"
  },
  {
    "group": "credits",
    "name": "Supabase through AWS Activate",
    "status": "VC-backed offer",
    "terms": "$300 in Supabase credits for eligible startups.",
    "fit": "Requires VC backing, less than $5M in total funding, an active AWS account and no previous redemption of this offer. Check the funding rule before using the form.",
    "action": "Check the Supabase offer",
    "url": "https://supabase.com/go/aws-activate-offer"
  },
  {
    "group": "credits",
    "name": "Vercel for Startups",
    "status": "Partner verification",
    "terms": "Vercel hosting benefits are distributed through participating startup partners. The application requests proof of the offer from the partner dashboard.",
    "fit": "Useful for a team already shipping on Vercel. Locate the actual offer from your investor or accelerator and check which account and charges qualify.",
    "action": "Review the credit application",
    "url": "https://vercel.com/startups/credits",
    "sourceLabel": "Startup partners",
    "source": "https://vercel.com/startups/partners"
  },
  {
    "group": "partners",
    "name": "Anthropic · Claude Partner Network",
    "status": "Organization application",
    "terms": "Training, technical support and joint market-development opportunities for organizations helping customers adopt Claude. Membership is free.",
    "fit": "A practical route for an implementation or training business. Prepare a customer workflow, the results you can document and the part your team delivered.",
    "action": "Explore partner tracks",
    "url": "https://claude.com/partners",
    "sourceLabel": "Program announcement",
    "source": "https://www.anthropic.com/news/claude-partner-network"
  },
  {
    "group": "partners",
    "name": "OpenAI Partner Network",
    "status": "Organization application",
    "terms": "A partner route for organizations building, selling or delivering solutions with OpenAI. Acceptance, referrals and commercial outcomes depend on the relationship.",
    "fit": "For teams with a repeatable customer implementation or product integration. Select the track matching the business and prepare a short case example.",
    "action": "Review partner tracks and apply",
    "url": "https://openai.com/business/partners/"
  }
];

const categories = [
  ["capital", "Accelerators and investors", "Compare the first check, follow-on conditions and where founders need to be."],
  ["support", "Technical and local support", "Find a mentor, get customer feedback or bring an engineering problem to a specialist."],
  ["credits", "Cloud and developer credits", "Choose a provider that already appears in your budget. The offer can cover only eligible services."],
  ["partners", "Implementation partners", "For businesses that help customers adopt AI, these programs offer a way to develop a practice."]
];

function programCard(program) {
  const {name, status, terms, fit, action, url, sourceLabel, source} = program;
  const reference = source ? `<a href="${escapeHTML(source)}">${escapeHTML(sourceLabel)}</a>` : "";
  return `<article class="opportunity-card">
    <span class="opportunity-status">${escapeHTML(status)}</span>
    <h3>${escapeHTML(name)}</h3><p>${escapeHTML(terms)}</p>
    <p class="opportunity-fit">${escapeHTML(fit)}</p>
    <div class="opportunity-links"><a href="${escapeHTML(url)}">${escapeHTML(action)} ↗</a>${reference}</div>
  </article>`;
}

export function startupOpportunities() {
  const navigation = categories.map(([id, name]) => `<a href="#${id}">${name}</a>`).join("");
  const sections = categories.map(([id, name, intro]) => `
    <section class="opportunity-section" id="${id}" aria-labelledby="heading-${id}">
      <h2 id="heading-${id}">${name}</h2><p>${intro}</p>
      <div class="opportunity-grid">${programs.filter(p => p.group === id).map(programCard).join("")}</div>
    </section>`).join("");
  return `<div class="wrap startup-opportunities">
    <header class="opportunity-header"><p class="eyebrow">For AI founders and makers · Reviewed November 30, 2026</p>
    <h1>AI startup funding and opportunities</h1>
    <p class="intro">Compare 22 ways to fund a product, cover a cloud bill, find a mentor or build an AI services practice. Each listing links to the organization that sets the terms.</p>
    <nav aria-label="Jump to a program type">${navigation}</nav></header>
    ${sections}
    <aside class="opportunity-end"><h2>Choosing between two offers?</h2>
    <p>Work out how much cash arrives on acceptance, what ownership it buys and when the second check becomes available.</p>
    <a href="https://startupcoach.cc/guides/startup-accelerators.html">Work through the StartupCoach comparison ↗</a></aside>
    <section class="opportunity-jobs"><h2>Applying as an individual?</h2><p>Search by product, design, engineering or go-to-market role. Check each posting’s location and remote-work policy.</p>
    <div class="opportunity-links"><a href="/jobs">AI Superpower jobs</a><a href="https://openai.com/careers/search/">OpenAI careers ↗</a><a href="https://www.anthropic.com/careers/jobs">Anthropic careers ↗</a><a href="https://www.nvidia.com/en-us/about-nvidia/careers/">NVIDIA careers ↗</a></div></section>
  </div>`;
}
