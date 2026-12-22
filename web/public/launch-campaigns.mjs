// Channel instructions and submission rules reviewed on December 22, 2026.
export const campaignPlans = {
  'waitlist': {
    plan: [
      ['Decide what a signup will teach you', 'Pick a decision you can make with early users. A designer who quotes revisions might need a better price calculator or a way to get approval. Ask how the last change was approved. If everyone struggles with signoff, you know which part to build first.'],
      ['Show a sample of the finished work', 'Use a simple page in Carrd or Framer, or start with a Kit landing page. Put a redacted change order beside the invitation. Label a mockup as a preview and explain which features work today. Give the form one clear action, such as “Invite me to test the next batch.”'],
      ['Connect each signup to an invitation', 'For an embedded form, try Tally. Record the signup source, date and the updates each person requested. Keep one record per address. Use a confirmation page to ask about the last job that ran over budget. Check that replies reach someone who can answer.'],
      ['Recruit where the work happens', 'Ask a few designers you know for a walkthrough of how they handle extra revisions. Share a cropped sample on LinkedIn, X or Bluesky and ask which field is missing. Try BetaList for an eligible early-stage startup. Consider Peerlist when there is a project for fellow builders to explore.'],
      ['Send updates people can influence', 'If people opted into progress notes, try one every week or two while you have useful news. Show one change, explain what prompted it and ask a question that will shape the next change. If access slips, explain the delay and give the date of your next update.'],
      ['Give early users the first turn', 'Invite a few people who recently faced the problem. Ask them to produce the sample change order, then try a real one privately. Learn where they needed help before adding more people. When you open access, replace every waitlist link with the working entry point.']
    ],
    faqs: [
      ['Can I skip a waitlist?', 'Yes. If a visitor can finish the task now and you can support them, offer direct access. A list helps when you need to control invitations or decide what to build.'],
      ['How many questions should I ask?', 'Start with an address. Add one optional qualifying question only if the answer affects who gets invited. Move deeper research to a conversation after signup.'],
      ['Which signups are worth pursuing?', 'Separate people with an upcoming task from people who are curious. For each source, count signups, accepted invitations and finished tasks. Five returning testers can reveal more about the product than a hundred unopened invitations.'],
      ['How can I tell whether my waitlist converts?', 'Divide confirmed signups by unique visitors over the same period. For example, 12 confirmations from 80 people is 15%. Compare similar sources and track how many people accept the invitation. A broad audience and a warm referral list rarely behave alike.'],
      ['Should people move up the line for referrals?', 'Test referrals only when sharing helps the product, such as inviting a teammate to a joint review. Explain any priority rules in advance. Let people share a link themselves and keep an ordinary signup route open.'],
      ['Can I submit a quick Carrd page to BetaList?', 'Use a quick page for direct testing. BetaList flags hosted landing page builders, including Carrd, and free hosting subdomains as common problems. Prepare a distinct product site with a working signup path and read its criteria before submitting.']
    ],
    resources: [
      ['Carrd form setup','https://carrd.co/docs/forms'],
      ['Framer form walkthrough','https://www.framer.com/academy/lessons/creating-your-first-form'],
      ['Embed a Tally form','https://tally.so/help/embed-your-form'],
      ['Kit landing pages','https://kit.com/features/landing-pages'],
      ['BetaList submission criteria','https://betalist.com/criteria'],
      ['Peerlist Launchpad rules','https://help.peerlist.io/individual/launchpad/guidelines-faqs']
    ]
  },
  'product-hunt': {
    plan: [
      ['Choose the day you can support', 'Start two to four weeks out. Verify your personal email, check that you can submit, and invite co-makers to set up their own profiles. Decide what you want to learn. For a release notes tool, a useful target is seeing whether a new visitor can turn three tickets into a draft.'],
      ['Prepare the fields before opening the editor', 'Keep the product name within 40 characters, the tagline within 60 and the description within 500. Pick one to three accurate launch tags. Specify your role, credit the makers and explain what a free user can actually finish. Open the direct product link in a signed-out browser.'],
      ['Make a gallery that works without narration', 'Product Hunt recommends a 240 × 240 logo and 1270 × 760 gallery images. Try four frames that show the draft, its source tickets, a correction and the approved result. Assemble captions in Canva or record a short walkthrough in Screen Studio on a Mac. Check legibility on a phone.'],
      ['Use the draft to rehearse', 'Add your maker comment in the editor so it appears at launch. Explain which problem prompted the build, a constraint you chose and what you still want to learn. Test any promotional code and its expiry. Schedule only after every required field, including a gallery image, is complete.'],
      ['Give visitors something specific to try', 'Send the launch link to people expecting news. Ask which sentence in the sample draft they would rewrite before releasing it. Respond personally, keep a list of questions, and share corrections as you make them. Never ask for votes, trade them, buy engagement or condition a reward on voting.'],
      ['Keep the useful part of launch day', 'Within two days, welcome people who requested follow-up and offer a shortcut back to the sample. Ask before quoting any public comment in marketing. Fix the first repeated obstacle, update the gallery and plan a second discovery route, such as a weekly directory listing.']
    ],
    faqs: [
      ['Do I have to pay a hunter?', 'No. Submission is free and you can introduce your own product. A personal account gives you control of the draft and timing. Paid promotion is separate.'],
      ['When will my scheduled page appear?', 'Product Hunt currently schedules launches from the next day through 30 days ahead. Scheduled launches start one minute after midnight Pacific time on the selected date. Plan team coverage through the end of that Pacific day.'],
      ['What happens if the homepage passes us over?', 'The launch still has a public URL. Readers can also browse the full list of launches for the day. Featuring is an editorial choice, and points reflect several signals. Track what visitors did after clicking through.'],
      ['Can I ask customers to vote?', 'Invite them to try a particular feature and tell you what was confusing. Product Hunt prohibits asking for votes, even in a private group or email.'],
      ['Does every launch need a movie?', 'A gallery image is required. Video and an interactive walkthrough are optional. Add one when motion explains something a still cannot show, such as several reviewers working together.'],
      ['Can the next version have its own launch?', 'A major update can qualify. Choose the existing product when submitting. A launch within two months of the previous one goes through an additional request process.']
    ],
    resources: [
      ['Product Hunt launch schedule','https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date'],
      ['Product Hunt gallery and submission fields','https://help.producthunt.com/en/articles/17834537-4-build-your-product-page'],
      ['Product Hunt promotion rules','https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid'],
      ['Product Hunt launch questions','https://help.producthunt.com/en/articles/17734646-8-launch-faq-and-myths'],
      ['Screen Studio for macOS','https://screen.studio/'],
      ['Canva design tools','https://www.canva.com/'],
      ['LaunchDir weekly listing options','https://launchdir.com/pricing/']
    ]
  },
  'reddit': {
    plan: [
      ['Search for the complaint in a user’s own language', 'For a tool that flags late invoices, look for discussions about chasing overdue payments, handling partial payments and deciding when to send reminders. Save a few recent conversations with substantive replies. Notice whether bookkeepers, clients or software founders are answering.'],
      ['Make a posting decision for each community', 'Record the current rule, the allowed format, any required flair and the next relevant discussion thread. Check restrictions on surveys, product mentions, AI content and links. If a rule is unclear, send one brief question to moderators and wait for clarification.'],
      ['Demonstrate that you understand the problem', 'Participate where you have useful experience. Explain how to distinguish a late invoice from one already disputed or partly paid. Leave a standalone answer even when your product has no role in the conversation. Avoid building a posting history purely to unlock promotion.'],
      ['Bring an example members can challenge', 'In a permitted showcase, disclose that you made the tool. Describe a fictional invoice where a reminder would have been wrong. Include the rule you used to catch it and ask which exceptions are missing. Add a link only if allowed and needed to understand the example.'],
      ['Respond to criticism with a test', 'When someone points out an exception, reproduce it with made-up records. If you can, report the result in the same discussion and label any edit. Avoid requesting customer invoices or turning replies into unsolicited sales conversations.'],
      ['Choose the next audience by the feedback', 'If bookkeepers raised accounting exceptions, revise the sample and ask willing testers to check it. If founders focused on pricing, explore that topic in a suitable founder community. Keep a public demo or directory page available independently of any thread.']
    ],
    faqs: [
      ['Which subreddit should I use?', 'Look at r/SideProject for maker examples and r/startups for founder discussions. Both have local rules. A specialist community may offer better feedback, and its moderators may allow only a designated thread or prohibit promotion altogether.'],
      ['Should I open a launch account?', 'Use an account that honestly represents you and disclose your connection. Check account requirements before participating. Never create another account to bypass moderation or support your own post.'],
      ['What if the post disappears?', 'Read the removal notice and current rules. If you believe there was a mistake, contact the moderators through modmail. Do not repost the material under another title or link while waiting.'],
      ['What can I learn from downvotes?', 'Read for actual objections. A low score alone cannot tell you whether the audience, format or product was the problem. Avoid mobilizing colleagues to change the vote.'],
      ['How often can I share an update?', 'Follow the community’s limits. Return when there is a useful result to report, such as a fix to a problem members identified. Repeated links across communities can be treated as spam.'],
      ['When would an ad make more sense?', 'Consider Reddit Ads when you need paid distribution and a direct sales message. Review the advertising policies, specify a budget and choose a measurable outcome before spending.']
    ],
    resources: [
      ['Reddit rules on spam','https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam'],
      ['Reddit rules on voting and ban evasion','https://support.reddithelp.com/hc/en-us/articles/360043066412-Disrupting-Communities'],
      ['Browse r/SideProject','https://www.reddit.com/r/SideProject/'],
      ['Browse r/startups','https://www.reddit.com/r/startups/'],
      ['Reddit for Business','https://www.business.reddit.com/']
    ]
  },
  'show-hn': {
    plan: [
      ['Find a decision worth discussing', 'Pick a project you developed personally and can explain in depth. An API, library, hardware prototype or unusual consumer app can work. Identify a choice another builder could test, such as trading a smaller download for a longer first run.'],
      ['Make the experiment easy to repeat', 'Choose a tiny public dataset and document the runtime, command, expected result and cleanup step. For a browser tool, let visitors reset a sandbox. If signup is unavoidable, explain the reason and offer a preview of the actual behavior.'],
      ['Prepare your own notes offline', 'Gather the design constraint, alternatives you tried, limits you encountered and what a reader can verify. Check the license, hosted pricing and any local requirements. Hacker News requires human writing. Write every submission and reply yourself without AI drafting, AI editing or automated posting.'],
      ['Submit the original work directly', 'Choose a time when you can stay for the discussion. Begin the title with “Show HN” and describe the project in plain language. Label a video or PDF appropriately. Use your first comment to explain your motivation, the technical tradeoff and where the implementation still struggles.'],
      ['Work through difficult questions in public', 'When someone reports a failure, compare versions and ask for the smallest safe input that reproduces it. Acknowledge a valid limitation. If you disagree, explain the evidence and what would change your conclusion. Keep confidential data out of public logs.'],
      ['Publish what you learned on your own site', 'Turn each reproducible issue into a test. Add the environment and fix to the release notes. Follow up on offers of help only where invited. A later project write-up or a separate Peerlist showcase can reach people who missed the original discussion.']
    ],
    faqs: [
      ['Does the project have to be polished or open source?', 'No. A work in progress can fit when there is real effort behind it and readers can explore it. For a paid service, provide a usable trial or sandbox and explain where payment starts.'],
      ['What if readers cannot install the product?', 'For hardware, the guidelines allow a demonstration video or detailed article. A sample chapter can work for a book. A fundraising page, newsletter, list or signup form alone does not qualify.'],
      ['Where did my submission go?', 'Look in the newest Show HN feed first. A small points threshold applies before a project appears in the main Show list. Leave the original submission in place.'],
      ['Should I tell friends to comment?', 'No. Hacker News prohibits soliciting submissions, comments or votes. Never organize a group response or ask people to boost visibility.'],
      ['Can I try again if the thread was quiet?', 'Do not delete and repost. Check whether the demo worked for someone without your setup. A substantial overhaul may justify another Show HN. Routine upgrades generally belong in release notes.']
    ],
    resources: [
      ['Show HN eligibility and presentation','https://news.ycombinator.com/showhn.html'],
      ['Hacker News writing and participation rules','https://news.ycombinator.com/newsguidelines.html'],
      ['Newest Show HN projects','https://news.ycombinator.com/shownew'],
      ['Submit to Hacker News','https://news.ycombinator.com/submit'],
      ['Peerlist Launchpad','https://peerlist.io/launchpad']
    ]
  },
  'relaunch': {
    plan: [
      ['Diagnose the first release', 'Draw the path from first visit to second use. Match support notes to the step where each person stopped. If traffic was scarce, test a clearer explanation with the right audience before committing to a rebuild. If people tried the product once, investigate what kept them from returning.'],
      ['Decide whether the change earns a fresh introduction', 'A new platform, a different job for the buyer, a substantial redesign or a pivot can change the audience. A new free tier may warrant a message to people who asked about cost. Check channel rules before treating a price change as a new product launch.'],
      ['Give existing users a safe first look', 'Invite people affected by the change to preview it. Ask one experienced customer to open an older project, repeat a familiar task and check what survives. Publish any required migration steps, changes in access and a route to support before wider promotion.'],
      ['Write a short account of what changed', 'For your own site, try this outline. “Teams told us [obstacle] delayed [task]. In [version], [role] can now [new action]. We checked it using [sample] and saw [result]. Try [specific step] and tell us where you still need help.” Use customer names and quotes only with permission.'],
      ['Replace outdated proof and choose a channel', 'Record a fresh demo and update directory links. Use Product Hunt for substantial releases, Uneed for an eligible repeat launch or Indie Hackers for a candid account of the work. Ask LaunchDir about an existing listing before submitting again. Reserve Show HN for a genuine overhaul people can explore.'],
      ['Compare equal periods', 'For each release, count visitors, registrations, completed tasks and people who returned within seven days. Compare similar sources and separate new users from returning customers. If signups rise but first tasks stall, inspect the handoff between the new promise and the first screen.']
    ],
    faqs: [
      ['How soon can I go back to Product Hunt?', 'For a substantial change within two months, submit a relaunch request explaining why another release is useful. After that window, use the regular submission flow and select the same product. Keep the original URL.'],
      ['What about Uneed?', 'Uneed requires at least 30 days between launches. Check its current relaunch terms and fee, update the product page, then use the Relaunch control on that page. A quiet first attempt alone is a weak reason to return.'],
      ['Should I rename the product?', 'Consider a new name if customers consistently misunderstand the old one or the product serves a fundamentally different need. Preserve old links and explain the connection so existing users can find their accounts.'],
      ['Can a pricing change be the whole story?', 'Tell affected customers what they can now access and what happens to their current plan. Product Hunt and Uneed generally expect a substantive product change for a relaunch.'],
      ['How do I keep up a release rhythm?', 'Review feedback monthly. Keep small corrections in a changelog, bundle related improvements into a release and announce it when you can demonstrate a new outcome.']
    ],
    resources: [
      ['Product Hunt relaunch requests','https://help.producthunt.com/en/articles/17734411-7-relaunch-your-product'],
      ['Uneed relaunch rules','https://help.uneed.best/launch-strategies/when-and-why-to-relaunch-your-product'],
      ['BetaList pre-launch and public launch eligibility','https://betalist.com/criteria'],
      ['Show HN guidance on upgrades','https://news.ycombinator.com/showhn.html'],
      ['Indie Hackers community','https://www.indiehackers.com/'],
      ['LaunchDir listing details','https://launchdir.com/pricing/']
    ]
  },
  'checklist': {
    plan: [
      ['Two to four weeks out, agree on a result', 'Write the audience, the task and the finished result in one sentence. Draft a tagline within 60 characters and a short story about what prompted the build. Pair three buyer benefits with evidence. Drop any claim you cannot support with a demonstration, measurement or approved quote.'],
      ['Time a first visit and test a failure', 'As a rehearsal target, try to finish signup in one minute and reach the first useful result within five. Test the actual mobile experience and any social login. Show trial terms and prices. Simulate an interrupted connection, check error reporting and agree on when to pause invitations if demand strains the service.'],
      ['Prepare a reusable media folder', 'Include the logo at several sizes, a favicon, four to six clear screenshots and a captioned 30–90 second recording. Store the product URL, support contact and accurate access terms beside them. Give the landing page one main action. If access is limited, offer a way to request an invitation.'],
      ['Rehearse the invitation and measurement', 'Tell willing testers when access opens. In MailerLite or your email platform, preview the message as a new subscriber and as someone who has already joined. In Plausible, create a goal for the finished task. Confirm that it records a real completion and stays unchanged when a visitor abandons the task.'],
      ['Space launches around support capacity', 'Check Monday availability for LaunchDir or Peerlist in advance. Give Product Hunt a day when the team can answer. Consider a separate Indie Hackers write-up or a hands-on Show HN if the project qualifies. Each community deserves a tailored contribution and time for replies.'],
      ['On the day, run a short support rotation', 'Set other work aside. Give one person the inbox and another the error log if possible. Record each issue, its owner and the next update time. Aim to acknowledge substantive questions within an hour during staffed periods. Stop scheduled promotion if a critical action breaks.'],
      ['Within two days, ask about the near miss', 'Ask new users expecting follow-up which step nearly made them leave. Fix a repeated obstacle and confirm the change with a tester. Seek permission before publishing praise. Update lasting listings such as SaaSHub, then publish a short account of the result after a full week of observation.']
    ],
    faqs: [
      ['What should I finish if time is short?', 'Prioritize a working path to one result, a clear explanation of price and access, a short demonstration and a monitored support channel. Delay promotion if visitors could lose work or face an incorrect charge.'],
      ['How many channels should I plan for?', 'Sketch three to six possible outlets over a week or two. Commit only to the ones you can support. A solo maker might begin with one community and one directory.'],
      ['Is a weekend launch a mistake?', 'Choose a day when potential users can test the product and someone can help them. A weekend can suit a hobby project. A tool used by an office team may get better feedback during work hours.'],
      ['What numbers should I check first?', 'Read visits, new accounts, first completed tasks and repeat use by source. Keep a separate count of feedback conversations. If traffic is low, test the invitation. If people arrive but abandon the sample, watch a first session.'],
      ['Should I write a press release?', 'Start with a brief personal note to a relevant writer who covers the problem. Include a working demo, permission to use any supplied media and a way to ask questions. Reserve a formal release for news that merits broader distribution.'],
      ['Do I need a discount?', 'Offer one only when it helps someone evaluate the product. An extended trial can suit a monthly task. State eligibility, expiry, renewal price and cancellation steps. Test the offer without making a real purchase.']
    ],
    resources: [
      ['Plausible conversion goals','https://plausible.io/docs/goal-conversions'],
      ['MailerLite automation setup','https://www.mailerlite.com/help/how-to-create-an-automation-workflow'],
      ['LaunchDir weekly schedule','https://launchdir.com/pricing/'],
      ['Peerlist launch timing','https://help.peerlist.io/individual/launchpad/introduction'],
      ['Product Hunt launch planning','https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date'],
      ['Submit a product to SaaSHub','https://www.saashub.com/services/submit']
    ]
  }
};
