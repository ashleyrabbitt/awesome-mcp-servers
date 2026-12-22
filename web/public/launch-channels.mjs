// Maker-side terms checked on 2026-12-22. Link to the live rules instead of storing the next available date.
export const channels = [
  {
    id: 'hunt', name: 'Product Hunt',
    url: 'https://www.producthunt.com/posts/new',
    source: 'https://help.producthunt.com/en/articles/17734646-8-launch-faq-and-myths',
    cost: 'Free with a personal account', access: 'conditional',
    audience: 'Early adopters who want to see a new product in action.',
    benefit: 'A launch page puts screenshots, a demo and questions for the maker in one place.',
    tradeoff: 'Allow a week for a new personal account to gain posting access, and verify your email.',
    action: 'Save a draft with a tagline, launch tag, logo and a screenshot of the finished result.'
  },
  {
    id: 'hn', name: 'Show HN',
    url: 'https://news.ycombinator.com/submit',
    source: 'https://news.ycombinator.com/showhn.html',
    cost: 'Free with a Hacker News account', access: 'free',
    audience: 'Technical readers willing to run a prototype or explore a working demo.',
    benefit: 'Developers can question a design decision and test the implementation themselves.',
    tradeoff: 'Waitlists and sales pages are ineligible, and the builder should be available to discuss the work.',
    action: 'Start the title with “Show HN”, link to a working example and explain one technical choice.'
  },
  {
    id: 'launchdir', name: 'LaunchDir',
    url: 'https://launchdir.com/dashboard/launches/new/',
    source: 'https://launchdir.com/pricing/',
    cost: 'Free with badge · $15 to choose a week', access: 'conditional',
    audience: 'Founders and early users browsing a weekly selection of new products.',
    benefit: 'Each Monday batch gets a week on the homepage and a lasting directory page with outbound click counts.',
    tradeoff: 'Ten free places open per week, and LaunchDir rechecks the badge on your linked page weekly.',
    action: 'Check the assigned Monday and confirm you can keep the badge visible before reserving a free place.'
  },
  {
    id: 'peerlist', name: 'Peerlist Launchpad',
    url: 'https://peerlist.io/launchpad',
    source: 'https://help.peerlist.io/individual/launchpad/how-to-launch-a-project-on-peerlist-launchpad',
    cost: 'No fee listed · verified profile required', access: 'conditional',
    audience: 'Designers and developers who want critique on a tool, template or portfolio project.',
    benefit: 'The project lives on your professional profile and can collect feedback throughout launch week.',
    tradeoff: 'You need a verified individual profile and a project marked 100% complete for the Monday launch.',
    action: 'Add the demo and cover image under Work, then schedule the project or launch it on Monday.'
  },
  {
    id: 'uneed', name: 'Uneed',
    url: 'https://www.uneed.best/submit-a-tool',
    source: 'https://www.uneed.best/how-it-works',
    cost: 'Free queue · $19.99 fast track · $39.99 date choice', access: 'conditional',
    audience: 'Makers looking for a daily product showcase with a community leaderboard.',
    benefit: 'Paid options offer an assigned date in roughly two weeks or a choice of available dates.',
    tradeoff: 'Free dates start at least 50 days out and require a launch-day score of 10 to stay listed.',
    action: 'Preview your listing and compare the assigned date with when you can support new users.'
  },
  {
    id: 'indie', name: 'Indie Hackers',
    url: 'https://www.indiehackers.com/products/new',
    source: 'https://www.indiehackers.com/products',
    cost: 'Free account · confirm listing terms after sign-in', access: 'check',
    audience: 'Independent founders exchanging lessons about building and selling products.',
    benefit: 'A product profile gives readers context for the experiments and milestones you share later.',
    tradeoff: 'The submission form sits behind sign-in, and useful feedback depends on sharing specifics.',
    action: 'Add your product and write a short update about one experiment, its result and an open question.'
  },
  {
    id: 'betalist', name: 'BetaList',
    url: 'https://betalist.com/submissions/new',
    source: 'https://betalist.com/help',
    cost: 'Paid · plan prices shown at the end of the form', access: 'paid',
    audience: 'People who want to join a new startup’s waitlist, try a beta or explore a recent release.',
    benefit: 'You can recruit early testers while the product is still in private beta.',
    tradeoff: 'The site requires your own domain and editorial approval, with a refund if your submission is declined.',
    action: 'Show what testers will get on your landing page and review the plan price before paying.'
  },
  {
    id: 'saashub', name: 'SaaSHub',
    url: 'https://www.saashub.com/services/submit',
    source: 'https://www.saashub.com/featured',
    cost: 'Free submission · optional $99/month promotion', access: 'conditional',
    audience: 'Software buyers comparing established products with possible replacements.',
    benefit: 'Relevant categories and named competitors help buyers find your product while comparing options.',
    tradeoff: 'Review requires a released product, an English website and a domain outside free hosting subdomains.',
    action: 'List close competitors and verify with a product-domain email to improve review priority.'
  },
  {
    id: 'fazier', name: 'Fazier',
    url: 'https://fazier.com/submit',
    source: 'https://fazier.com/submit',
    cost: 'Free with badge · Lite advertised at $29', access: 'conditional',
    audience: 'People scanning daily launches for new apps and online services.',
    benefit: 'Lite allows immediate or scheduled publishing without a reciprocal link.',
    tradeoff: 'Basic requires a homepage or footer backlink, allows 30 days for review and has selective homepage placement.',
    action: 'Confirm badge placement with your site owner or check the current Lite offer before scheduling.'
  },
  {
    id: 'devhunt', name: 'DevHunt',
    url: 'https://devhunt.org/account/tools/new',
    source: 'https://devhunt.org/faq',
    cost: 'Free listing · $49 for a weekly launch', access: 'free',
    audience: 'Developers evaluating libraries, APIs, infrastructure and coding tools.',
    benefit: 'A permanent product page gives developers a reference, and a paid launch includes newsletter placement.',
    tradeoff: 'The weekly voting competition requires the paid launch even if your tool already has a listing.',
    action: 'Sign in with a logo, screenshots and a short description of the first task a developer can run.'
  },
  {
    id: 'reddit', name: 'Reddit',
    url: 'https://support.reddithelp.com/hc/en-us/articles/360060422572-How-do-I-post-and-comment-on-Reddit',
    source: 'https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam',
    cost: 'Free community posts where permitted', access: 'free',
    audience: 'People already discussing the specific problem your product solves.',
    benefit: 'A detailed example can surface objections in the language your prospective customers use.',
    tradeoff: 'Each community sets its own promotion rules, and repetitive or unsolicited posting can trigger removal.',
    action: 'Read the rules, disclose your connection and share a useful example wherever the moderators allow it.'
  },
  {
    id: 'next', name: 'Launching Next',
    url: 'https://www.launchingnext.com/submit/',
    source: 'https://www.launchingnext.com/submit/',
    cost: 'Free review · $99 for one-business-day consideration', access: 'conditional',
    audience: 'Startup watchers exploring side projects, bootstrapped companies and funded teams.',
    benefit: 'One form presents a short headline, a longer product story and searchable tags for review.',
    tradeoff: 'The paid option speeds consideration while editors retain the publication decision.',
    action: 'Write a five-to-eight-word headline, choose five to ten tags and keep the description under 2,500 characters.'
  }
]

export const launchTools = [
  {
    id: 'carrd', name: 'Carrd', url: 'https://carrd.com/pro',
    cost: '3 free sites · Pro Lite $9/year · Standard $19/year',
    benefit: 'Build a one-page pitch for a single offer and test whether visitors take the next step.',
    tradeoff: 'Your own domain and built-in forms require Pro Standard or higher.',
    action: 'Show a sample weekly report and link a “Join the beta” button to an external signup form.'
  },
  {
    id: 'framer', name: 'Framer', url: 'https://www.framer.com/pricing',
    cost: 'Free on a Framer domain · Basic $10/month billed yearly',
    benefit: 'Design a launch site with separate pages for your demo, pricing and examples.',
    tradeoff: 'The free plan includes 5 GB of bandwidth and requires a Framer address.',
    action: 'Build a demo page, then check on a phone that the signup button follows the example output.'
  },
  {
    id: 'tally', name: 'Tally', url: 'https://tally.so/help/tally-pro',
    cost: 'Free under fair use · Pro $29/month or $290/year',
    benefit: 'Collect waitlist requests with unlimited forms and responses under the fair-use policy.',
    tradeoff: 'Removing Tally branding and using a custom form domain require a paid plan.',
    action: 'Ask “Which report takes you longest?” and show a follow-up only to people who choose “Other”.'
  },
  {
    id: 'kit', name: 'Kit', url: 'https://kit.com/pricing',
    cost: 'Free to 10,000 subscribers · Creator $390/year at 1,000',
    benefit: 'Use signup forms and tags to send a launch announcement to the right subscribers.',
    tradeoff: 'The free plan retains Kit branding and excludes automated email sequences.',
    action: 'Tag volunteers as “Beta testers” and preview a broadcast with one invitation to try the demo.'
  },
  {
    id: 'screen', name: 'Screen Studio', url: 'https://screen.studio/pricing',
    cost: '$9/month billed yearly or $29 month to month',
    benefit: 'Record a product walkthrough with automatic zoom and captions that make small controls readable.',
    tradeoff: 'The recorder requires macOS and a paid plan.',
    action: 'Record 30 seconds from opening a sample CSV to exporting a chart, then replay it with sound off.'
  },
  {
    id: 'canva', name: 'Canva', url: 'https://www.canva.com/pricing/',
    cost: 'Free for one person · Pro US$18/month',
    benefit: 'Create a consistent set of screenshots, cover images and social graphics from one design.',
    tradeoff: 'Free includes limited AI use and one brand kit with up to three colors.',
    action: 'Place a real product screenshot beside a short result, then check that both read clearly at thumbnail size.'
  },
  {
    id: 'plausible', name: 'Plausible', url: 'https://plausible.io/#pricing',
    cost: '30-day hosted trial · Starter from $9/month',
    benefit: 'Compare traffic sources by completed signups so a small channel can get credit for qualified visitors.',
    tradeoff: 'Starter covers one site and the entry price assumes up to 10,000 monthly pageviews.',
    action: 'Set a goal for the confirmation page and test it with a link tagged “utm_source=producthunt”.'
  },
  {
    id: 'mailerlite', name: 'MailerLite', url: 'https://www.mailerlite.com/pricing',
    cost: 'Free to 250 subscribers · Comfort from $12/month',
    benefit: 'Connect a signup form to a welcome email that gives a new tester their first task.',
    tradeoff: 'Free allows 2,500 emails a month and three active automations after the 14-day premium trial.',
    action: 'Join your own test group and verify that “Create your first report” arrives once with a working link.'
  }
]
