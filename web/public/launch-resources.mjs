import {channels,launchTools} from './launch-channels.mjs';
// Public discovery profiles. Each source is the publisher's own site or guidance.
// No launch date, ranking, endorsement or usage figures are implied by inclusion.
const records = [
  ['product-hunt','Product Hunt','Marketing','https://www.producthunt.com/',
    'https://www.producthunt.com/launch',
    'Explore new tech products through launch pages, demos and conversations with the people who built them.',
    'Open two launches for the same task and compare the first screenshots and the questions readers asked.'],
  ['show-hn','Show HN','Development','https://news.ycombinator.com/show',
    'https://news.ycombinator.com/showhn.html',
    'Hacker News hosts a showcase for hands-on projects where readers can try a build and discuss its technical choices.',
    'Try a project from a clean browser and see whether you can reproduce the result its maker described.'],
  ['launchdir','LaunchDir','Marketing','https://launchdir.com/',
    'https://launchdir.com/pricing/',
    'Browse weekly product releases, read community feedback and revisit older launches in a dated archive.',
    'Open a past week, find a product in your category and check how its page explains the first task.'],
  ['peerlist','Peerlist Launchpad','Development','https://peerlist.io/launchpad',
    'https://help.peerlist.io/individual/launchpad/how-to-launch-a-project-on-peerlist-launchpad',
    'Peerlist connects a project launch to the designer or developer’s work profile and gathers feedback from other builders.',
    'Review a recent launch and follow the maker’s profile to see how they present their contribution.'],
  ['uneed','Uneed','Marketing','https://www.uneed.best/',
    'https://www.uneed.best/how-it-works',
    'Discover software on a daily launch board or prepare a product listing for an upcoming release date.',
    'Preview a listing for a public page you own and check the imported headline and link before saving.'],
  ['indie-hackers','Indie Hackers','Business','https://www.indiehackers.com/products',
    'https://www.indiehackers.com/starting-up',
    'Independent founders share products and accounts of how they found customers, priced offers and developed their businesses.',
    'Find a product for your audience and identify one growth experiment you could test on a smaller scale.'],
  ['betalist','BetaList','Marketing','https://betalist.com/',
    'https://betalist.com/help',
    'Find early-stage startups and opportunities to request access to products that are opening to testers.',
    'Pick a beta listing and check whether the landing page explains who qualifies, what to try and when access begins.'],
  ['saashub','SaaSHub','Research','https://www.saashub.com/',
    'https://www.saashub.com/',
    'Look up competing software by category and build a shortlist of replacements for an existing service.',
    'Choose two alternatives to a tool you use and verify export support and pricing on each publisher’s site.'],
  ['fazier','Fazier','Marketing','https://fazier.com/',
    'https://fazier.com/submit',
    'Browse a daily selection of products or compare submission options for getting a new app in front of early users.',
    'Check the review window and link requirements for a basic submission before choosing a release date.'],
  ['devhunt','DevHunt','Development','https://devhunt.org/',
    'https://devhunt.org/faq',
    'Explore developer utilities, APIs and infrastructure products in a specialist directory with weekly launches.',
    'Find a tool for your stack and follow its quickstart to see what credentials and runtime it needs.'],
  ['reddit','Reddit','Social Media','https://www.reddit.com/',
    'https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam',
    'Topic-based communities offer firsthand discussions of workarounds, product limitations and questions people still need answered.',
    'Read three recent threads about one problem and note the workarounds without collecting usernames or contacting posters.'],
  ['launching-next','Launching Next','Marketing','https://www.launchingnext.com/',
    'https://www.launchingnext.com/submit/',
    'Explore startup ideas and submit a short headline, description and topic tags for editorial consideration.',
    'Draft a headline of five to eight words and ask a colleague to describe the product from that line alone.'],
  ['carrd','Carrd','Design','https://carrd.com/',
    'https://carrd.com/pro',
    'Build a responsive one-page website to introduce a product, show an example and direct visitors to a signup form.',
    'Preview a single offer on a phone and check whether the demo and signup button are easy to find.'],
  ['kit','Kit','Marketing','https://kit.com/',
    'https://kit.com/pricing',
    'Creators can collect signups on a landing page, organize subscribers and build a sequence of welcome emails.',
    'Use a test address you control to follow the path from a sample signup page to the first welcome message.'],
  ['plausible','Plausible Analytics','Research','https://plausible.io/',
    'https://plausible.io/',
    'Review website traffic by referral source and track actions such as visits to a signup confirmation page.',
    'Compare referral traffic over the same date range and check which source led to more completed signups.'],
  ['mailerlite','MailerLite','Marketing','https://www.mailerlite.com/',
    'https://www.mailerlite.com/pricing',
    'Create newsletters, signup forms and automated email follow-ups for subscribers who join a product mailing list.',
    'Preview a welcome email on desktop and mobile and test its demo link with your own address.'],
  ['directoryhunter','DirectoryHunter','Research','https://directoryhunter.com/',
    'https://directoryhunter.com/',
    'DirectoryHunter catalogs specialist directories and launch platforms. Its website did not respond during our December 22 check. Try Best Launch Directories while access is uncertain.',
    'Shortlist two directories for your niche and confirm the current fee and link policy on each submission page.']
];

const audiences = {
  Development:['Developers','Product managers'],
  Marketing:['Marketers','Entrepreneurs'],
  Business:['Entrepreneurs','Product managers'],
  Research:['Product managers','Marketers'],
  Design:['Designers','Entrepreneurs'],
  'Social Media':['Marketers','Creators']
};

const keys={'product-hunt':'hunt','show-hn':'hn','indie-hackers':'indie','launching-next':'next'};
function planDetails(id){
  if(id==='directoryhunter')return {availability:'unverified',status:'Website reachability unconfirmed'};
  const entry=[...channels,...launchTools].find(c=>c.id===(keys[id]||id));
  if(!entry||entry.access==='check')return {};
  const free=['show-hn','peerlist','product-hunt','reddit'].includes(id);
  const paid=['plausible','betalist'].includes(id);
  return {pricing:entry.cost,pricing_source:entry.source||entry.url,pricing_checked_at:'2026-12-22',
    pricing_model:paid?'Paid':free?'Free':'Freemium',...(id==='plausible'?{trial_available:true}:{})};
}

export const launchResources=records.map(([id,name,category,url,sourceUrl,description,firstTry],i)=>({
  id,name,publisher:({'show-hn':'Hacker News',peerlist:'Peerlist',plausible:'Plausible'})[id]||name,
  category,type:'Workflow tools',url,sourceUrl,description,firstTry,roles:[...audiences[category]],
  tag:'Launch resources',mark:name.slice(0,2),color:['sage','lavender','peach','butter'][i%4],
  level:'Guided setup',hosting:'Web',
  permissions:'Review account access and publication settings. Use sample data and check for charges before submitting or sharing.',
  status:'Publisher information reviewed',tested:false,date:'2026-12-22',
  pricing_model:'Unknown',...planDetails(id),directory_added_at:'2026-12-22',directory_updated_at:'2026-12-22'
}));
