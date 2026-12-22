// These three guides cover the decision before a maker chooses a channel.
export const strategyGuides = [
  {
    id:'startup-launch-sites', group:'Start', name:'Where to launch a startup',
    title:'Where to launch a startup in the first two weeks',
    description:'Choose places where you can meet your first users, space out your announcements and use what you learn from one group to help the next.',
    steps:[
      ['Choose a question for the first week.', 'If you need testers, start with a waitlist or a small group of founders. If you need to know whether the product works outside your team, find people who can run a demo. If you need buyers, find a place where people compare alternatives to what they use today.'],
      ['Pick a first audience and a second one.', 'A developer can test a library on Show HN and take a polished example to Product Hunt. A designer can test a prototype on Peerlist and submit the finished product to a weekly directory. A software team can pair an Indie Hackers story with a listing on SaaSHub.'],
      ['Set one finish line.', 'Choose one action a visitor can complete in a sitting. Show that result in the first screenshot. Test the link without a saved login and leave a visible way to get help. Give each launch a person who can answer questions and a fallback if the demo fails.']
    ],
    example:'Suppose your app turns supplier quotes into a price comparison. Give three shop owners two fictional quotes with different shipping costs. Watch whether they find the cheaper delivered price. Use their first question as the caption on the next demo.',
    measure:'For each source, track visits, completed comparisons and people who compare a second pair within seven days. A source with 8 completions from 40 visits can teach you more than one with 3 from 300.',
    action:['Prepare for launch','/where-to-launch/checklist'], sources:['analytics','promoting'],
    plan:[
      ['Before the first Monday', 'Write the pitch in one sentence. Record a minute of the real product, capture three screenshots and prepare a short account of why you built it. Test the signup confirmation. Check free queues early and reserve only dates you can support.'],
      ['Days 1 and 2 · Try one weekly launch', 'If a slot is confirmed, publish on Peerlist, LaunchDir or AI Superpower. If you are waiting, invite a handful of volunteers directly. Watch one person use the sample before changing the page. Keep the original version so you can compare results.'],
      ['Days 3 through 5 · Ask for a critique', 'Share a decision and its consequences on Indie Hackers. For technical products, consider a separate Show HN when the work is ready to try. The maker should write the post and replies personally. Leave time to investigate reports.'],
      ['Days 6 and 7 · Remove a sticking point', 'Follow up with people who requested help within two days. Compare where visitors left the demo with the questions they asked. Fix one obstacle, run the test again and update the screenshots if the steps changed.'],
      ['Days 8 through 12 · Reach a different audience', 'Use a confirmed daily slot on Uneed or Fazier, or schedule a Product Hunt launch when the demo is stable. Skip unconfirmed slots. Let interested users know what they can try and invite feedback without requesting votes.'],
      ['Days 13 and 14 · Decide what to repeat', 'Publish a useful comparison for one search a buyer would actually make. Update your directory profiles. Record the early results for each source, then check again once every group has had the same seven days to return.']
    ],
    faqs:[
      ['Can I launch with just a landing page?', 'Invite people to a waitlist with a clear start date. BetaList accepts early projects for paid review. Save Show HN and most full product launches for a working release.'],
      ['How many sites should I use?', 'Start with two that answer different questions. Add a third when you can still respond personally. A solo founder should leave room for a bug fix between public announcements.'],
      ['What if the free slot is weeks away?', 'Keep the confirmed date as a second chance to demonstrate an improvement. Continue user testing now. A directory reservation need not decide when customers can try your product.'],
      ['Is a paid date worth it?', 'Decide what the date lets you do. If you have staff available for live onboarding only that week, compare the cost of scheduling with the value of a few more completed trials. Start free when timing is flexible.'],
      ['What if the first launch is quiet?', 'Check the public link, the traffic count and the first task separately. Invite three likely users to try it. Fix what they uncover and save a formal relaunch for a meaningful improvement that meets the platform’s rules.']
    ],
    resources:[['Plan a relaunch','/where-to-launch/relaunch'],['Measure the first week','/where-to-launch/measurement'],['Build a waitlist','/where-to-launch/waitlist']]
  },
  {
    id:'free-startup-directories', group:'Start', name:'Free startup directories',
    title:'Free startup directories and what each one requires',
    description:'Find a launch you can run with a zero-dollar budget. Check badges, review times, eligibility and optional upgrades before picking a date.',
    steps:[
      ['Decide what you can offer.', 'Could you verify a profile, add a badge to the homepage or wait several weeks? Write down any deal breakers. If you cannot edit your site, start with a community that welcomes your kind of project or a directory that reviews a normal submission.'],
      ['Separate a listing from a launch.', 'A listing can stay in a directory after the initial traffic fades. A launch may put the product in a daily or weekly feed. A free submission may only put you in line for review. Check exactly which of these you are getting before you announce a date.'],
      ['Prepare a version you control.', 'Save the public URL, product name, short pitch, logo, screenshot, intended user, price and contact details. Tailor the opening example to each audience. Keep the edit link private and record what you agreed to display in exchange for a free listing.']
    ],
    example:'An independent developer has a working browser extension and cannot change the company website. They prepare a demo for Peerlist, check Product Hunt access and submit a released tool for SaaSHub review. They skip any option that requires an unapproved badge.',
    measure:'Log hours as well as fees. Two hours spent preparing a listing that brings five completed trials costs 24 minutes of your time per trial. Record zero trials as a separate result.',
    action:['Prepare a directory listing','/where-to-launch/directories'], sources:['hunt','hn','next'],
    plan:[
      ['When you need feedback today', 'A technical maker can share substantial, usable work on Show HN. For an ordinary startup, look for a relevant discussion or permitted feedback thread. Read it first and answer the question on the page. A free account never guarantees a featured position.'],
      ['When you can verify your profile', 'Complete the project page on Peerlist. Start Product Hunt account checks before launch week. On SaaSHub, prepare the live website and a business email along with names of real alternatives. Each site has its own review or access rules.'],
      ['When the date is flexible', 'Check the estimated wait on Uneed and the badge terms on LaunchDir and Fazier. Ask whether you can keep a badge visible through a redesign. If you accept a free slot, add a reminder to check the listing after publication.'],
      ['When a paid offer appears', 'Look for the billing interval, what is guaranteed, refund terms and the cost of doing nothing. A faster review can still end in rejection. For a $30 placement with a target of $5 per completed trial, you need at least six additional trials to meet that target.'],
      ['After publication', 'Check the category, destination, screenshot and contact link while signed out. Record the release time. Review after a week, then again after a month to see whether the listing still sends people. Drop sites that bring irrelevant visits.']
    ],
    faqs:[
      ['Which options can I try without adding a badge?', 'Check Product Hunt, Peerlist, SaaSHub and AI Superpower against your product. Developers can also consider Show HN or a basic DevHunt listing. Profile, release and editorial requirements still apply.'],
      ['Is BetaList free for a new startup?', 'BetaList currently asks for payment to submit. The amount appears in the form. Review the terms before paying, especially if your project still uses a hosted subdomain.'],
      ['How long will a free launch take?', 'A community discussion can start as soon as you are eligible. A directory might assign a date weeks away. For a specific event, use a confirmed slot or announce it through your own opt-in list.'],
      ['Do all listings include a permanent link?', 'Check an older profile, including how its outbound link works. Some sites limit how long a free page stays up, use a redirect or require a badge. Recheck the published link after your next site update.'],
      ['Can I outsource submissions?', 'Ask for the destination list first, approve the wording and retain account ownership. Skip mass orders promising rankings. A person still needs to handle verification, corrections and questions from real visitors.']
    ],
    resources:[['Check BetaList submission rules','https://betalist.com/help'],['Evaluate a directory backlink','/where-to-launch/directory-backlinks'],['See AI Superpower listing terms','/listing-policy']]
  },
  {
    id:'directory-backlinks', group:'Start', name:'Backlinks from launch directories',
    title:'Which directory backlinks are worth your time?',
    description:'Inspect a live listing, understand how its link is marked and find out whether visitors from the directory become users of your product.',
    steps:[
      ['Find an older product like yours.', 'Start in the category a buyer would use. Open a listing from a few months ago without signing in. Can you still find it by name? Does it explain a real use case? Does the website button still take you to the right product? Save the listing address for a later check.'],
      ['Read the link before valuing it.', 'A backlink is a link to your site from another site. Inspect the website button in your browser and look for its destination and rel attribute. An ordinary link is often called followed. A link marked nofollow, ugc or sponsored can still send visitors. No attribute guarantees search visibility.'],
      ['Choose a destination worth citing.', 'Send readers to the most useful allowed page. Try a working calculator, a documented comparison, a template or an original dataset with a method and date. If the platform requires a homepage link, give visitors a direct route to that resource from the homepage.']
    ],
    example:'A scheduling app publishes a free shift overlap checker with two sample calendars. A listing in a staffing directory sends 24 visitors and six complete the check. A general listing sends 90 visitors and one completion. Update the staffing example first and look at another month of data.',
    measure:'Record the source page, destination, link type, terms, visits and completed tasks. Keep search impressions and referral sessions separate. Changes in search traffic alone cannot tell you which link caused them.',
    action:['Track referral results','/where-to-launch/measurement'], sources:['links','analytics'],
    plan:[
      ['Look for a relevant audience', 'Compare a developer tool’s category on DevHunt with a general launch site. Compare a subscription product’s alternatives on SaaSHub with a daily feed. A small community of likely users can justify a listing even when a link carries no ranking benefit.'],
      ['Check the actual destination', 'Open the link in a private window. Confirm it lands on the intended secure page without errors, a surprise login or an expired discount. If it uses a redirect, record both the visible button address and the page that loads.'],
      ['Check how the relationship is described', 'Google recommends rel="sponsored" for paid placements and accepts nofollow for that purpose. The ugc value identifies user contributions. Inspect the published page because a publisher can change link handling or use different rules for different plans.'],
      ['Keep exchanges limited and transparent', 'Review any reciprocal badge, the page it must appear on and whether you can qualify the link. Skip forced keyword links, large exchanges and packages sold to manipulate search rankings. Buy advertising only when the audience and placement justify the fee.'],
      ['Give readers a reason to return', 'Publish a short description of how your test works and where it fails. Make the sample easy to repeat. Share an update with people who asked for it. Check the listing after a month and correct broken destinations when the product changes.']
    ],
    faqs:[
      ['Will a listing improve my search rank?', 'People may discover the product, recommend it and cite it elsewhere. Search engines may ignore a link. A directory cannot promise a ranking change or a timeline.'],
      ['Should I skip a nofollow link?', 'Judge the audience and the usefulness of the page. A buyer who opens a comparison and signs up has value regardless of the link attribute.'],
      ['Does a badge make a link more valuable?', 'A badge may be a condition of access. Read the ongoing requirements, decide whether it helps visitors and decline arrangements designed mainly to exchange ranking signals.'],
      ['What link terms do launch sites advertise?', 'DevHunt describes a nofollow link for a free page and a followed link for its paid launch. LaunchDir advertises a followed link with a badge or paid week. Uneed ties link status to the plan and launch score. Verify a published example and budget for real visitors.'],
      ['How many directories are enough?', 'Review a shortlist of relevant sites and test a few. Expand when the early listings bring qualified visitors and you have time to keep them current. There is no link quota.'],
      ['How do I verify results?', 'Use referral reports and, where permitted, a tagged campaign URL. Check the Links report in Search Console for discovered links to your property. Its sample is incomplete, so also keep your own record of published pages.'],
      ['What else can attract links?', 'Offer a reusable sample, publish a comparison someone can verify or answer a common question with original data. Ask a customer what they would send a colleague and improve that page first.']
    ],
    resources:[['Google on sponsored, ugc and nofollow links','https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links'],['Search Console Links report','https://support.google.com/webmasters/answer/9049606?hl=en'],['DevHunt link terms','https://devhunt.org/faq'],['Uneed listing rules','https://www.uneed.best/how-it-works'],['Compare free directories','/where-to-launch/free-startup-directories']]
  }
];
