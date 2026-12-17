export const agentIdeas = [
  {
    "id": "unanswered-questions",
    "title": "Catch the question your reply missed",
    "role": "Customer support",
    "input": "A customer message and your draft reply, with personal details removed.",
    "output": "A checklist of answered, partly answered and unanswered questions.",
    "prompt": "Read [customer message] and [draft reply]. Split each request into a separate row, including requests phrased as statements. Quote the part of my reply that answers each one. Mark any gaps and suggest one sentence I could add using only the facts supplied. Leave unknowns as questions for me. Do not send anything.",
    "checkpoint": "Check policies, delivery dates and any promises before replying.",
    "test": "Ask about delivery and returns, then give a draft that covers only shipping. Returns should appear as unanswered."
  },
  {
    "id": "setup-window",
    "title": "Find out if setup will finish before doors open",
    "role": "Event planners",
    "input": "Venue access times, doors opening time, crew size and setup steps with durations.",
    "output": "A setup schedule with the earliest possible finish and any time shortfall.",
    "prompt": "Use [access window], [doors open], [crew] and [tasks with durations, crew needs and dependencies]. Build the earliest possible setup schedule. Show who does what and when. Never double-book a person or start before access. If we run late, calculate the shortfall and suggest one change for me to discuss with the venue. Do not change any bookings.",
    "checkpoint": "Confirm load-in rules, travel between rooms and realistic task times with the crew.",
    "test": "Give one person 45 minutes to unload and then 30 minutes to decorate in a 60-minute window. Expect a 15-minute shortfall."
  },
  {
    "id": "rubric-gaps",
    "title": "Spot grading criteria students never saw",
    "role": "Teachers",
    "input": "The assignment students receive and the grading rubric. No student work is needed.",
    "output": "A list of hidden expectations and a suggested edit for each.",
    "prompt": "Match each criterion in [rubric] to an exact phrase in [assignment]. Mark each as clear, implied or missing. For anything implied or missing, draft the shortest clarification a student would need. Then check for required tasks that earn no points. Keep all scores unchanged.",
    "checkpoint": "Decide which requirements belong in the assignment and which criteria should change.",
    "test": "Put two sources in the rubric and omit sources from the assignment. The agent should flag the missing requirement."
  },
  {
    "id": "pack-size",
    "title": "Check what a shopper thinks comes in the box",
    "role": "Online sellers",
    "input": "An approved packing list and the title, options, captions and description for one product.",
    "output": "A list of quantity and accessory mismatches by product option.",
    "prompt": "Treat [packing list by option] as the reference. Compare it with [listing copy and captions]. For each option, list the item count and included accessories a shopper could reasonably expect. Quote contradictory or ambiguous wording and suggest a precise replacement. Mark anything you cannot verify. Leave the store unchanged.",
    "checkpoint": "Open a sample package or confirm its contents with the supplier before editing the listing.",
    "test": "Pair a title promising a set of four with a packing list of two. The report should quote both quantities."
  },
  {
    "id": "scope-changes",
    "title": "See what changed after a client approved the quote",
    "role": "Freelancers",
    "input": "An approved project scope and the latest request, with names and private details removed.",
    "output": "A change list and a short draft clarification for your client.",
    "prompt": "Compare [approved scope] with [new request]. Group the work into already included, added, removed and unclear. Quote the evidence for each change. Keep dates, quantities and revision rounds separate. Draft a friendly question about the biggest uncertainty. Do not quote a price, accept changes or contact the client.",
    "checkpoint": "Review every change against the original agreement and decide what to offer.",
    "test": "Change three page designs to five while keeping one revision round. Expect two additional designs and no change to revisions."
  },
  {
    "id": "recording-cuts",
    "title": "Protect off-the-record moments before editing",
    "role": "Podcast producers",
    "input": "An approved, timecoded transcript with sensitive passages replaced by markers and a list of exclusions.",
    "output": "A cut list with time ranges, reasons and any boundaries that need review.",
    "prompt": "Read [redacted transcript] and [exclusion notes]. Match each exclusion to its start and end time. Merge overlapping ranges and retain the reasons. If a boundary is missing, mark the affected section for manual review. Keep excluded words out of the output. Do not edit or publish any media.",
    "checkpoint": "Listen to both sides of each cut and confirm guest permissions before release.",
    "test": "Exclude 02:00–02:30 and 02:20–02:50. Expect a single 02:00–02:50 cut with both reasons."
  },
  {
    "id": "grant-attachments",
    "title": "Catch missing pieces in a grant application",
    "role": "Nonprofit teams",
    "input": "The funder’s submission checklist and a list of draft filenames, formats and page counts.",
    "output": "A file-by-file readiness check with missing items and open questions.",
    "prompt": "Match [submission requirements] to [file inventory]. Check file type, required names and page limits. Separate required from optional items. Cite each rule and mark anything the inventory cannot prove, including signatures, as unverified. Return the issues to resolve first. Do not upload files or submit the application.",
    "checkpoint": "Open every attachment, check signatures and compare the final files with the current portal requirements.",
    "test": "Include a four-page narrative under a three-page limit and omit an optional photo. Only the narrative should block submission."
  },
  {
    "id": "csv-import",
    "title": "Preview which records an import could overwrite",
    "role": "Operations teams",
    "input": "Two small sample tables with fictional IDs and the matching rule your system uses.",
    "output": "A preview of new rows, changed fields and records that need manual review.",
    "prompt": "Compare [current table] with [incoming table] using only [match key and update rules]. Preserve leading zeros. List new, changed and unchanged rows. Put blank keys, repeated keys and ambiguous matches in a separate review list. Show before and after values for changes. Reconcile the counts to the incoming row total. Do not write to any system.",
    "checkpoint": "Verify the matching rule and blank-field behavior in a test environment before importing.",
    "test": "Use text IDs 007 and 7, then repeat 007 in the incoming table. The two 007 rows should go to review and 7 should stay separate."
  },
  {
    "id": "volunteer-coverage",
    "title": "Find the half-hour nobody is covering",
    "role": "Volunteer coordinators",
    "input": "Shift times, staffing needs by station and a draft rota with volunteer aliases.",
    "output": "A list of exact gaps, double bookings and possible swaps.",
    "prompt": "Check [draft rota] against [minimum coverage by station] and [availability]. Split the day at every shift change. Count each volunteer only once at a time. Flag overlaps and understaffed periods by station. Suggest a swap only if every station stays covered and the volunteers are available. Do not assign or notify anyone.",
    "checkpoint": "Confirm training requirements, breaks and each volunteer’s agreement before changing the schedule.",
    "test": "End one check-in shift at noon and start the next at 12:30. Expect a 30-minute gap even if total volunteer hours look sufficient."
  },
  {
    "id": "portfolio-proof",
    "title": "Give each portfolio claim a piece of evidence",
    "role": "Job seekers",
    "input": "A draft case study and a numbered list of work samples you have permission to share.",
    "output": "A claim-by-claim evidence map and more precise wording for unsupported claims.",
    "prompt": "Read [case study] and [numbered work samples]. Identify claims about my contribution, impact and results. Link each to a sample number and quote the supporting detail. Distinguish team outcomes from individual work. Where evidence is weak, suggest narrower wording or a question to resolve. Do not invent figures, responsibilities or client names.",
    "checkpoint": "Check attribution, measurement periods and permission to display each example.",
    "test": "Provide a wireframe as the only evidence for a 20% sales increase. Expect the design work to be supported and the sales result to remain unverified."
  },
  {
    "id": "translation-details",
    "title": "Catch a lost date or price in a translation",
    "role": "Community organizers",
    "input": "The original notice, its translation and the intended language and region.",
    "output": "A side-by-side check of times, dates, amounts, addresses and contact links.",
    "prompt": "Compare [source notice] with [translated notice] for [language and region]. Pair each date, time, currency amount, unit, address and link with its counterpart. Flag omissions, changed values and ambiguous date formats. Preserve both versions exactly in the report. List questions for a fluent reviewer. Do not distribute the notice.",
    "checkpoint": "Ask a fluent local reader to verify meaning, tone and the correct date and time.",
    "test": "Change a 6 p.m. start to 06:00 and keep the same time zone. The agent should flag the 12-hour difference."
  },
  {
    "id": "recipe-batches",
    "title": "Scale a recipe to the pans you actually own",
    "role": "Home cooks",
    "input": "A recipe, its yield, the number of servings you want and your pan capacity.",
    "output": "A scaled ingredient list and a batch plan that fits your equipment.",
    "prompt": "Use [recipe and yield], [target servings] and [pan capacity per batch]. Show the scale factor, calculate each ingredient in its original unit and split the servings into batches that fit. Flag awkward fractions and anything the recipe says cannot be scaled directly. Keep cooking instructions unchanged and do not guess new temperatures or times.",
    "checkpoint": "Verify measurements and check the original recipe for batch-size limits and cooking guidance.",
    "test": "Scale 12 muffins to 30 with a 12-cup pan. Expect 2.5 times the ingredients and batches of 12, 12 and 6."
  }
];

export function ideaShelf(escape) {
  const cards = agentIdeas.map(idea => `
    <details class="idea-card" id="idea-${escape(idea.id)}">
      <summary><span class="eyebrow">${escape(idea.role)}</span><span class="idea-name">${escape(idea.title)}</span></summary>
      <p><b>Start with</b> ${escape(idea.input)}</p>
      <p><b>What you’ll get</b> ${escape(idea.output)}</p>
      <blockquote>${escape(idea.prompt)}</blockquote>
      <button type="button" class="button light" data-idea-copy>Copy prompt</button>
      <p><b>Your check</b> ${escape(idea.checkpoint)}</p>
      <p><b>Practice run</b> ${escape(idea.test)}</p>
    </details>`).join('');
  return `<section class="wrap section" id="ideas" aria-labelledby="ideas-title">
    <div class="section-heading"><div><span class="eyebrow">AGENT SUPERPOWERS</span><h2 id="ideas-title">12 jobs to give your agent</h2>
    <p>Pick a job, copy the prompt and replace the brackets with sample information. Try the practice run before using real work.</p></div></div>
    <div class="idea-grid">${cards}</div></section>`;
}
