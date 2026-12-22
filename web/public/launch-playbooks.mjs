// Distribution plans complement the reproducible product exercises in launch-guides.mjs.
// Fees, review windows and listing conditions belong to each publisher's current submission form.
const hunt = ['Product Hunt launch guide','https://www.producthunt.com/launch'];
const hn = ['Show HN eligibility and posting rules','https://news.ycombinator.com/showhn.html'];
const peerlist = ['Peerlist Launchpad','https://peerlist.io/launchpad'];
const uneed = ['Preview a listing on Uneed','https://www.uneed.best/submit-a-tool'];
const saashub = ['Explore software alternatives on SaaSHub','https://www.saashub.com/'];
const indie = ['Browse founder stories on Indie Hackers','https://www.indiehackers.com/starting-up'];
const launchdir = ['LaunchDir scheduling and badge terms','https://launchdir.com/pricing/'];

export const playbooks = {
  'ai-tools': {
    plan: [
      ['A week before launch, recruit by task.',
       'Show a project lead the moment a meeting transcript becomes a list of assigned work. Ask whether they would use that list at their next standup. Record a real run on fictional notes, include your correction and invite interested viewers to a small test.'],
      ['Two days before, set a trial budget.',
       'Offer a preloaded example without a payment step. For a technical demo, consider a Hugging Face Space. Keep credentials out of public files. Cap live attempts per visitor and across the service. At an estimated $0.04 per attempt, 250 attempts would use $10 before retries or hosting. Show a labeled recorded run when the allowance runs out.'],
      ['Preview the listing with builders.',
       'Use Peerlist or Uneed to test whether the first sentence describes the work. Submit the workflow and a sample to AI Superpower. If you want a weekly placement on LaunchDir, check its next opening and badge terms early. A technical project that people can run themselves may also suit Show HN.'],
      ['On release day, make the output shareable.',
       'Bring the short recording and live example to Product Hunt. If you offer extra launch credits, show the limit and expiration beside the offer. Provide a copyable, sanitized sample result. Keep real user outputs private by default. Reserve time to answer questions about retention, accuracy and cost.'],
      ['After a week, compare against the current workaround.',
       'On your site, show how the same transcript fares in a general assistant and in your product. Count corrections, review time and incomplete handoffs. Include a case where the simpler option wins. Use the most helpful distinction in a SaaSHub profile or a relevant professional community.']
    ],
    faqs: [
      ['Should the headline name the model?', 'Start with the task and the person doing it. Put the model, version, test date, processing location if known and review steps beside the example so technical buyers can inspect the method.'],
      ['Is a product built on another model worth launching?', 'Try the same input in the underlying assistant. A saved approval step, a reliable export or a useful connection to the team’s existing system can justify a separate product. Show the difference on screen.'],
      ['Can I reuse an earlier generation to control costs?', 'Reuse the fixed public example if you label it as a saved result. Keep private inputs and outputs separate between users. Check provider usage alerts and enforce the hard cutoff inside your app.'],
      ['Which AI directories deserve another submission?', 'Check the listings in your exact category and open a few older profiles. Favor places where a buyer can still find a working example. Compare completed trials per source before buying exposure.']
    ],
    resources: [
      ['Hugging Face Spaces for demos','https://huggingface.co/docs/hub/spaces-overview'],
      ['OpenAI production and usage guidance','https://developers.openai.com/api/docs/guides/production-best-practices'],
      ['OpenAI rate limits','https://developers.openai.com/api/docs/guides/rate-limits'],
      peerlist,uneed,launchdir,hn,hunt,saashub
    ]
  },
  'mobile-apps': {
    plan: [
      ['Before store review, collect search language.',
       'Ask five beta testers what they would type to find the app again. For a pantry tracker, compare “what’s in my freezer” with “home inventory.” Use the clearest accurate phrase in the subtitle or short description. Make the first screenshots show a stocked pantry, a search and an updated count.'],
      ['Build a bridge from desktop to phone.',
       'Publish a simple page with official store links for the platforms you support, a captioned preview and a support address. Give desktop visitors a QR code pointing to the same page or an optional reminder email. Test both paths on a phone without your developer account.'],
      ['Once the store listing is public, start with one audience.',
       'Verify availability in the regions you plan to reach. Give a relevant cooking group the pantry exercise if its rules allow. Ask Peerlist builders to inspect the first-run screens. Schedule a directory listing only after checking that the install links work for ordinary visitors.'],
      ['Choose a staffed day for a larger release.',
       'Use Product Hunt when someone can answer questions and investigate failed installs. Put the supported operating systems and the store destination in plain sight. If you offer a launch trial, make its duration, renewal date and ongoing charge easy to find.'],
      ['After the first repeat session, ask for feedback.',
       'Give users time to complete a meaningful task, then use the platform’s native review flow without rewards or a screening question. Review install and return rates by store and app version. Describe the fix in release notes and revisit the community that reported the problem.']
    ],
    faqs: [
      ['What is app store optimization?', 'It is the work of helping the right people find and evaluate the app through the listing. Try changing the first screenshot while keeping the rest stable. Compare store-page visitors who install and later return.'],
      ['Do I need both iOS and Android at launch?', 'Choose the platform your initial testers use most. Track requests from people on the other platform separately. Expand when you can support updates, accessibility checks and bug reports on both.'],
      ['Should the first version offer a trial or a free tier?', 'A trial can show the full benefit of a weekly planning cycle. A small ongoing free tier can suit occasional use. Test whether a person can reach the promised result before the first paid decision.'],
      ['Which day should I choose?', 'Pick a day with support coverage in your audience’s time zone. Check holidays and major events, and allow for store review. Use the approval date to decide when to announce availability.'],
      ['How do I know if a directory helped?', 'Separate visits to your site, outbound store taps and installs reported by the store. Record attribution gaps. Compare the next week’s return rate where the data permits.']
    ],
    resources: [
      ['Apple product page guidelines','https://developer.apple.com/app-store/product-page/'],
      ['Set up the Google Play listing','https://support.google.com/googleplay/android-developer/answer/9859152?hl=en'],
      ['Apple ratings and reviews','https://developer.apple.com/app-store/ratings-and-reviews/'],
      ['Google Play in-app review guidelines','https://developer.android.com/guide/playcore/in-app-review'],
      peerlist,hunt,launchdir
    ]
  },
  'developer-tools': {
    plan: [
      ['Before the announcement, time a first run.',
       'Put a five-minute path near the top of the README. Give a new developer a small fixture and ask them to return the generated file or sandbox response. Link to configuration, errors, pricing, license terms, a changelog and the person maintaining the project.'],
      ['Run a small technical preview.',
       'Find a relevant language forum or a Discord channel that permits project feedback. Ask maintainers using different runtimes to run the same fixture. Record the version and failure point. Remove the most common obstacle before broadening distribution.'],
      ['Choose a day you can spend in the discussion.',
       'For Show HN, link to the runnable project and write your own explanation of a design decision. For an importer that deduplicates events, explain the tradeoff between stable IDs and matching by date. Include a failing case. Avoid soliciting votes or coordinating comments.'],
      ['Take the release to a second audience.',
       'Publish the quickstart with a DevHunt submission. Use Peerlist to show the developer experience or a directory listing for longer-term discovery. If there is a visual interface a wider audience can use, record one completed task for Product Hunt.'],
      ['Turn the hardest question into documentation.',
       'Reproduce one reported issue, credit the contributor with permission and publish the fix beside a regression test. Turn the lesson into a technical article, newsletter pitch or meetup talk. Link back to the exact release and updated quickstart.']
    ],
    faqs: [
      ['Do I have to open-source the project?', 'You can offer a hosted sandbox, a public client or a documented API. Explain what people can inspect, redistribute or self-host. If you publish code, include the license and clarify which hosted features cost extra.'],
      ['How will developers find the project after launch?', 'Keep package descriptions, installation examples, release notes and links to the issue tracker current. Publish a small integration in the documentation for the framework your audience uses. If you maintain a GitHub repository, pin the working example in its README.'],
      ['Should I publish a speed comparison?', 'Only when the test is repeatable. Name the baseline, input size, hardware, versions, number of runs and whether caches were warm. Include the slow cases so people can judge fit.'],
      ['What counts as adoption beyond GitHub stars?', 'Look for a completed example, a second successful run with different data or an external integration. For an offline library, ask volunteers for reports instead of adding unexpected telemetry.'],
      ['What if the project requires credentials?', 'Offer a local mock response or a limited sandbox with a clear expiry. Explain which part of the example is simulated and how the real service is billed. Keep shared secrets out of public examples.']
    ],
    resources: [
      ['GitHub README guidance','https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
      ['GitHub project licensing','https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository'],
      ['DevHunt developer tools','https://devhunt.org/'],hn,peerlist,hunt,launchdir
    ]
  },
  'saas': {
    plan: [
      ['Start with ten people in one buying situation.',
       'Invite people in your network or a professional group that welcomes research requests. Include the person who uses the tool, the person who pays and someone who approves access. Ask what product or spreadsheet they would replace and what must survive the switch.'],
      ['Make the first five minutes measurable.',
       'Give each team a template, a completed example and one action to repeat. For a proposal tool, track a draft opened, a quantity edited and a checked PDF exported. Record the point where someone needs a call. Address that obstacle before inviting the next group.'],
      ['Start the public week with a narrow case study.',
       'Use a customer quote only with permission, or show a clearly labeled fictional example. Share the lesson in an appropriate industry group on LinkedIn or Slack. Try Indie Hackers for founder feedback, a weekly directory for discovery or Show HN for a genuinely technical product people can use.'],
      ['Use the demo to support a broader release.',
       'On Product Hunt, show the complete handoff from estimator to reviewer. Link to a self-serve trial or sample account with visible limits. If you extend a trial, state who qualifies, when it ends and the price afterward. Check the confirmation email and access after signup.'],
      ['Write to consenting early users during the first week.',
       'Ask one question, such as “What did you need to know before you could invite a colleague?” Use the answers to improve the pricing page, permissions explanation or import guide. Keep support replies separate from marketing subscriptions.'],
      ['Keep a useful comparison available.',
       'Build a dated alternative page covering data import, export, permissions and the full cost for one example team. Name a case where the existing system is a better fit. Check SaaSHub and a review site such as G2 for the relevant category. Invite honest feedback from real users without filtering for positive views.']
    ],
    faqs: [
      ['When is a public release worth the support load?', 'Watch a fresh team reach the key outcome without coaching. Rehearse a failed payment and a support request. If either leaves the team stuck, keep the next group small.'],
      ['Is a launch discount necessary?', 'Use the objection to choose the offer. A buyer waiting for a second billing cycle may need a longer evaluation. A team struggling with setup may value a guided import more than a discount.'],
      ['Do launch visitors become paying customers?', 'Follow each source from signups to completed first tasks and paid accounts over the same trial window. If 20 teams start, eight export a proposal and two pay, activation is 40% and trial-to-paid conversion is 10%.'],
      ['Which review site should I try first?', 'Ask prospects where they built their shortlist. Search for the products they named, check the category and read recent reviews. Keep your pricing and contact information current on the one site your buyers actually use.']
    ],
    resources: [saashub,['G2 software reviews','https://www.g2.com/'],hunt,indie,launchdir,hn,['Stripe test payments','https://docs.stripe.com/testing']]
  },
  'chrome-extensions': {
    plan: [
      ['Prepare the store page and a live example together.',
       'Lead with one action on a real page you control. For a reading aid, show a difficult paragraph, the highlights and how to clear them. Include the store link, a short demonstration, support contact and privacy information on your website. Use the same feature names in the store description.'],
      ['Rehearse the first minute after installation.',
       'Send a tester to a sample page with a single instruction. Explain when access is needed, show the result and offer an undo. Try an unsupported page too. Watch for unexpected redirects, slow loading or a feature that appears active when it cannot run.'],
      ['Start with a small group after approval.',
       'Ask a writing or accessibility community that welcomes tools to try the example. On Peerlist, ask builders to critique the permission explanation. Use a directory listing to point to the demonstration and a clear install path. Record which phrases people use to describe the feature.'],
      ['Take the strongest example to a larger audience.',
       'Give Product Hunt visitors a short recording and a direct route to the Chrome Web Store. For a technically interesting local-processing design, consider Show HN. Explain what happens on the device, what reaches a server and where someone can inspect the behavior.'],
      ['Review exits before adding another browser.',
       'In the Chrome Web Store dashboard, compare installs, uninstalls and weekly retention across versions. Follow up on a sudden change with volunteer usability sessions. Publish a fix and update the listing with the clearer wording before investigating Edge or Firefox support.']
    ],
    faqs: [
      ['How do I make an access request understandable?', 'Describe the page, trigger and action. For example, “When you select Highlight, the extension reads the current article to find long sentences.” Add whether any text is stored or transmitted. Check every sentence against the actual implementation.'],
      ['Do I need a separate privacy policy?', 'The Chrome Web Store requires a current, accurate privacy policy for extensions that handle user data. Link it clearly and keep the listing, in-product notices and real behavior consistent. Recheck the policy when changing permissions.'],
      ['How can I collect early reviews?', 'Offer a neutral review link after someone has used the feature. Provide a separate support route. Avoid incentives, self-reviews and coordinated ratings.'],
      ['Which audience should I start with?', 'Try editors for a writing aid, developers for a debugging panel or people handling repetitive forms for a productivity extension. Pick a group that can describe the task and recognize an unwanted side effect.'],
      ['What should live outside the Chrome Web Store?', 'Keep a product page with a short demonstration, support instructions, privacy details and a direct store link. Include the permission explanation and a dated change log so existing users can check updates before installing.'],
      ['Can I use the same build in another browser?', 'Compare supported APIs and manifest fields. Retest permissions, updates and the uninstall path in each browser. Check its own store process before offering a download.']
    ],
    resources: [
      ['Chrome Web Store program policies','https://developer.chrome.com/docs/webstore/program-policies/policies'],
      ['Chrome ratings and install guidance','https://developer.chrome.com/docs/webstore/program-policies/spam-faq'],
      ['Chrome Web Store metrics','https://developer.chrome.com/docs/webstore/metrics'],
      ['Microsoft Edge porting guide','https://learn.microsoft.com/en-us/microsoft-edge/extensions/developer-guide/port-chrome-extension'],
      ['Mozilla cross-browser extension guide','https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Build_a_cross_browser_extension'],
      peerlist,hunt,hn
    ]
  },
  'side-projects': {
    plan: [
      ['Friday evening, publish the smallest useful version.',
       'Give people a sample they can try in the browser and a short recording for anyone on a phone. For a roster printer, include a fictional event and a preview of the printable page. Consider Cloudflare Pages for static files. Price database and server usage separately if you need persistent accounts.'],
      ['Saturday, ask three people to try it.',
       'Find people who already coordinate events. Ask them to use the sample, then describe what they would need to change before the next shift. If they ask for a larger roster, fix the page break before polishing the logo.'],
      ['At the next opening, show other makers how you built it.',
       'Try Peerlist for feedback on the interface or Indie Hackers for a short account of the original frustration, the weekend build, hosting costs and one surprising limitation. Save Show HN for substantial work that people can actually run.'],
      ['Spread discovery across the following weeks.',
       'Preview an Uneed listing and compare available dates. Check the free badge conditions on Fazier or LaunchDir before choosing a slot. Consider IndieTool or LiftOff if recent listings serve your audience. Pick one at a time and record the source of each useful response.'],
      ['Use the next weekend to decide what earns another release.',
       'Reply to the comments, follow up with testers who invited contact and update a short public changelog. Share the corrected sample with the person who found the problem. If several organizers return, test a clearly priced optional feature such as a reusable event template.']
    ],
    faqs: [
      ['What can I do with no launch budget?', 'Start with a project page, a recording made with your existing tools and one community that permits project sharing. Check required links, hosting limits and waiting periods before signing up for a free directory slot.'],
      ['Do I need a custom domain?', 'A stable hosted URL is enough for a first test. A domain you control becomes useful before you print materials or start collecting permanent listings, especially if you might change hosts.'],
      ['Is Product Hunt worthwhile for a weekend build?', 'Consider it when the demo works for a stranger and you have time for questions. For a rough prototype, a few people who do the job can give you more specific feedback.'],
      ['What if nobody tries it?', 'Check that the link opens signed out. If it gets no visits, try a more relevant audience. If visitors leave before printing, show the finished sample first. Change one thing and run the same exercise again.'],
      ['Should a small side project charge from day one?', 'If the product saves someone paid work, try one clearly priced offer with a sample first. For a hobby project with a low running cost, a free version can reveal what people return for. State what happens to their work if you stop hosting it.'],
      ['When should I pay for promotion?', 'Set a ceiling you can afford to lose and name a target, such as five repeat users. Compare the actual outlay with repeat use after a small test. Hold off while the first task still fails.']
    ],
    resources: [
      ['Cloudflare Pages plan limits','https://developers.cloudflare.com/pages/platform/limits/'],
      ['Railway hosting plans','https://docs.railway.com/pricing/plans'],
      ['IndieTool founder projects','https://www.indietool.io/'],
      ['LiftOff product launches','https://lift-off.sh/'],
      ['Fazier submission options','https://fazier.com/submit'],peerlist,indie,uneed,launchdir,hn,hunt
    ]
  }
};
