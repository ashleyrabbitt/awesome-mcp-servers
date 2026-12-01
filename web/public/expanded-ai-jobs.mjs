// Direct employer postings reviewed November 30, 2026. The review date is not the posting date.
const listings = [
  {
    "id": "voloridgeinvestmentmanagement-4419326009",
    "title": "Quantitative Developer - New University Graduate",
    "company": "Voloridge Investment Management",
    "location": "Jupiter, Florida",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Write C++ and Python software alongside the investment research team. The new-graduate role combines data engineering with documenting how research software works.",
    "applicationUrl": "https://job-boards.greenhouse.io/voloridgeinvestmentmanagement/jobs/4419326009"
  },
  {
    "id": "voloridgeinvestmentmanagement-4224950009",
    "title": "Quantitative Research Fellowship 2027",
    "company": "Voloridge Investment Management",
    "location": "Jupiter, Florida",
    "workplace": "On-site",
    "category": "Research & data",
    "description": "Investigate a question in market data with Voloridge’s researchers. The 2027 fellowship calls for statistics, programming and machine learning on real datasets.",
    "applicationUrl": "https://job-boards.greenhouse.io/voloridgeinvestmentmanagement/jobs/4224950009",
    "locationNotes": "The fellowship requires on-site work in Jupiter.",
    "employmentType": "Fellowship"
  },
  {
    "id": "safariai-5019966007",
    "title": "GTM and Business Operations Lead (Miami candidates only)",
    "company": "Safari AI",
    "location": "Miami, Florida",
    "workplace": "See employer for work arrangement",
    "category": "Sales & leadership",
    "description": "Help a Miami computer-vision company run its go-to-market business. The work brings a finance or operations background into decisions about the sales organization.",
    "applicationUrl": "https://job-boards.greenhouse.io/safariai/jobs/5019966007"
  },
  {
    "id": "gleanwork-4746809005",
    "title": "Enterprise Account Executive, Miami",
    "company": "Glean",
    "location": "South Florida · Miami territory",
    "workplace": "Remote option",
    "category": "Sales & leadership",
    "description": "Develop enterprise accounts in South Florida for Glean’s workplace search and AI products. The territory matters even though the job is remote.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4746809005",
    "locationNotes": "Must live in the South Florida sales territory."
  },
  {
    "id": "togetherai-5270409007",
    "title": "Growth Marketing Intern (Summer 2027)",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Experiment with campaigns that help developers discover Together’s AI cloud. The summer internship sits with the demand generation and growth team.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5270409007",
    "employmentType": "Internship"
  },
  {
    "id": "togetherai-5271149007",
    "title": "Technical Writer Intern, Developer Experience (Summer 2027)",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Turn inference, fine-tuning and GPU cluster features into tutorials a developer can follow. Work with engineers to check that the instructions match the product.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5271149007",
    "employmentType": "Internship"
  },
  {
    "id": "scaleai-4735665005",
    "title": "Machine Learning Research Intern (Summer 2027)",
    "company": "Scale AI",
    "location": "New York, NY; San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Work alongside Scale researchers on machine learning as a summer intern. Read the research areas in the posting and identify which one matches your previous work.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4735665005",
    "employmentType": "Internship"
  },
  {
    "id": "databricks-6866538002",
    "title": "Data Science Intern (2027 Start)",
    "company": "Databricks",
    "location": "Mountain View, California; San Francisco, California",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Use Databricks’ own business and operations data to answer a product or customer question. The internship connects analysis to decisions about design, acquisition or retention.",
    "applicationUrl": "https://www.databricks.com/company/careers/university-recruiting---engineering/data-science-intern-2027-start-6866538002?gh_jid=6866538002",
    "employmentType": "Internship"
  },
  {
    "id": "anthropic-5183053008",
    "title": "Anthropic Fellows Program, The Anthropic Institute (Economics & Policy)",
    "company": "Anthropic",
    "location": "United States, United Kingdom or Canada",
    "workplace": "Remote option",
    "category": "Research & data",
    "description": "Explore an economics or public-policy research question at the Anthropic Institute. The program offers an entry point for researchers studying the effects of AI.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5183053008",
    "locationNotes": "The fellowship accepts remote participants in the U.S., UK and Canada.",
    "employmentType": "Fellowship"
  },
  {
    "id": "anthropic-5391062008",
    "title": "AI Outcomes Manager, Financial Services",
    "company": "Anthropic",
    "location": "Austin, TX | Remote-Friendly, United States; Chicago, IL; San Francisco, CA | Seattle, WA | New York City, NY | Washington, DC",
    "workplace": "Remote-friendly / office policy",
    "category": "Customer success",
    "description": "Help financial services customers put Claude into use. Translate a business priority into an adoption plan and evidence the customer can use to judge the outcome.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5391062008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-4017331008",
    "title": "Research Engineer, Knowledge Team",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | Seattle, WA | New York City, NY",
    "workplace": "Remote-friendly / office policy",
    "category": "Engineering",
    "description": "Investigate how Claude retrieves and uses knowledge from external sources. The team is redesigning how data is organized for a model to consume.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/4017331008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5198108008",
    "title": "Research Engineer, Machine Learning (RL Velocity)",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | New York City, NY",
    "workplace": "Remote-friendly / office policy",
    "category": "Engineering",
    "description": "Improve the infrastructure behind reinforcement-learning experiments so researchers can iterate and recover from failures more quickly.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5198108008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5468947008",
    "title": "Research Engineer / Scientist, Pre-training",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | Seattle, WA | New York City, NY",
    "workplace": "Remote-friendly / office policy",
    "category": "Research & data",
    "description": "Investigate and implement improvements to the pre-training stage of Claude development. The position spans experimentation and the systems needed to run it at scale.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5468947008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5490492008",
    "title": "Research Operations, External Artifacts",
    "company": "Anthropic",
    "location": "Remote-Friendly, United States",
    "workplace": "Remote-friendly / office policy",
    "category": "AI adoption & learning",
    "description": "Coordinate the research and review behind public system cards. Help a technical audience understand what a released model can do and how the team evaluated it.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5490492008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5390966008",
    "title": "Staff Software Engineer, GTM AI Engineering",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | Seattle, WA",
    "workplace": "Remote-friendly / office policy",
    "category": "Engineering",
    "description": "Build agents used by Anthropic’s own sales organization. The work follows internal business processes into the software that sellers use daily.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5390966008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5257650008",
    "title": "Staff+ Software Engineer, Inference Velocity",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | Seattle, WA | New York City, NY",
    "workplace": "Remote-friendly / office policy",
    "category": "Engineering",
    "description": "Improve the engineering systems behind Claude inference across multiple accelerator platforms. The challenge is making serving changes faster and more dependable.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5257650008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5454474008",
    "title": "Data Center Energy Lead",
    "company": "Anthropic",
    "location": "Remote-Friendly (Travel-Required) | San Francisco, CA | Seattle, WA | New York City, NY",
    "workplace": "Remote-friendly / office policy",
    "category": "Operations & infrastructure",
    "description": "Work with energy providers and infrastructure teams to secure electricity for AI computing facilities. The timetable for power delivery is a core constraint.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5454474008",
    "locationNotes": "Travel required. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5456453008",
    "title": "Staff+ Software Engineer, Memory & Search",
    "company": "Anthropic",
    "location": "New York City, Seattle, San Francisco or remote-friendly in the United States",
    "workplace": "Remote-friendly / office policy",
    "category": "Engineering",
    "description": "Build the memory and retrieval features that help Claude find relevant information across its products. The work touches systems and the experience a user sees.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5456453008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-4461450008",
    "title": "Account Executive, AI Native",
    "company": "Anthropic",
    "location": "New York City, NY; San Francisco, CA | New York City, NY",
    "workplace": "Hybrid",
    "category": "Sales & leadership",
    "description": "Help AI-native startups adopt Claude. Work through their product plans, technical needs and commercial terms as accounts grow.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/4461450008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5454800008",
    "title": "AI Outcomes Manager, Enterprise Tech",
    "company": "Anthropic",
    "location": "San Francisco, CA | New York City, NY",
    "workplace": "Hybrid",
    "category": "Customer success",
    "description": "Work closely with a small group of large technology customers on adopting Claude. Connect the customer’s intended outcome to its deployment decisions.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5454800008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "gleanwork-4755859005",
    "title": "Enterprise Solutions Engineer, East",
    "company": "Glean",
    "location": "Remote - US",
    "workplace": "Remote option",
    "category": "Sales & leadership",
    "description": "Build tailored demonstrations for enterprise buyers in the eastern United States. Partner with sales to explain how Glean would work inside a prospect’s organization.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4755859005",
    "locationNotes": "Must be based in the eastern United States."
  },
  {
    "id": "gleanwork-4651991005",
    "title": "Founding Forward Deployed Engineer",
    "company": "Glean",
    "location": "Remote - US",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Join Glean’s founding forward-deployed team to turn customer problems into new product capabilities. The role combines product discovery and shipping software.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4651991005"
  },
  {
    "id": "gleanwork-4717716005",
    "title": "Resident Solutions Architect",
    "company": "Glean",
    "location": "Remote - US",
    "workplace": "Remote option",
    "category": "Customer success",
    "description": "Serve as a long-term technical adviser to a small set of Glean customers. Help teams translate their enterprise architecture into a workable deployment.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4717716005"
  },
  {
    "id": "gleanwork-4735026005",
    "title": "Designated Technical Support Engineer - Central/East",
    "company": "Glean",
    "location": "Remote - US",
    "workplace": "Remote option",
    "category": "Customer success",
    "description": "Troubleshoot Glean deployments for assigned customers in the Central or Eastern territory. The role pairs technical investigation with clear customer communication.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4735026005"
  },
  {
    "id": "gleanwork-4755120005",
    "title": "Field Marketing Manager, Central",
    "company": "Glean",
    "location": "Remote - US",
    "workplace": "Remote option",
    "category": "Marketing & growth",
    "description": "Plan regional marketing programs for Glean’s Central territory. Work with sales on which local activities lead to meaningful engagement with enterprise buyers.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4755120005",
    "locationNotes": "The posting specifies Chicago, Texas, Nashville or a Central U.S. state."
  },
  {
    "id": "gleanwork-4746908005",
    "title": "AI Engineer - Data and Evals",
    "company": "Glean",
    "location": "San Francisco Bay Area",
    "workplace": "Hybrid",
    "category": "Research & data",
    "description": "Create datasets and evaluations that tell Glean’s engineers whether workplace AI features are improving. The job starts with defining what a good result looks like.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4746908005",
    "locationNotes": "Four office days per week in Mountain View or San Francisco."
  },
  {
    "id": "gleanwork-4746915005",
    "title": "AI Engineer - Quality and Post-Training",
    "company": "Glean",
    "location": "San Francisco Bay Area",
    "workplace": "Hybrid",
    "category": "Research & data",
    "description": "Use quality measurements and post-training techniques to improve Glean’s enterprise assistants. Investigate the gap between what a user needs and what an agent returns.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4746915005",
    "locationNotes": "Four office days per week in Mountain View or San Francisco."
  },
  {
    "id": "scaleai-4752554005",
    "title": "AI Policy Lead",
    "company": "Scale AI",
    "location": "New York, NY; San Francisco, CA; Washington, DC",
    "workplace": "See employer for work arrangement",
    "category": "Policy & strategy",
    "description": "Work on AI policy at Scale alongside its government relations team. Bring technical and policy audiences into the same discussion about how systems are evaluated and used.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4752554005"
  },
  {
    "id": "scaleai-4609736005",
    "title": "AI Product Manager (Coding/Multimodal)",
    "company": "Scale AI",
    "location": "San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "Product management",
    "description": "Shape data products for coding and multimodal AI. Work with technical teams to translate the needs of model developers into product requirements.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4609736005"
  },
  {
    "id": "scaleai-4750929005",
    "title": "Data Quality & Operations Lead, Gen AI",
    "company": "Scale AI",
    "location": "San Francisco, CA; New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Operations & infrastructure",
    "description": "Run quality operations for generative AI data, including capacity planning, reporting and a team of coding specialists.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4750929005"
  },
  {
    "id": "scaleai-4733702005",
    "title": "Engineering Manager, Customer Platform (GenAI)",
    "company": "Scale AI",
    "location": "New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Lead engineers building customer-facing features for Scale’s generative AI platform. The work spans product experiments, system design and delivery.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4733702005"
  },
  {
    "id": "scaleai-4741087005",
    "title": "Enterprise AI Development Strategist",
    "company": "Scale AI",
    "location": "New York, NY; San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "Sales & leadership",
    "description": "Identify and qualify enterprise AI opportunities. Work with prospective customers to understand their use cases before they enter a deeper technical engagement.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4741087005"
  },
  {
    "id": "scaleai-4720573005",
    "title": "Frontier Agents Engineer (Applied AI)",
    "company": "Scale AI",
    "location": "San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build applied agents and investigate how to make them reliable on real tasks. The role brings model developments and research techniques into working software.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4720573005"
  },
  {
    "id": "scaleai-4660340005",
    "title": "Machine Learning Fellow - Human Frontier Collective",
    "company": "Scale AI",
    "location": "Canada; United Kingdom; United States",
    "workplace": "Remote option",
    "category": "Research & data",
    "description": "Join Scale’s Human Frontier Collective as an independent contractor in machine learning. The fellowship is remote and requires work authorization where you live.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4660340005",
    "locationNotes": "Independent contractor engagement. Work authorization in the country of residence is required.",
    "employmentType": "Contract fellowship"
  },
  {
    "id": "scaleai-4728014005",
    "title": "Machine Learning Research Scientist, Evaluations",
    "company": "Scale AI",
    "location": "San Francisco, CA; Seattle, WA; New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Design ways to evaluate the capabilities of generative models. Work with research and engineering teams on the evidence needed to compare systems.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4728014005"
  },
  {
    "id": "scaleai-4534631005",
    "title": "ML Research Engineer, ML Systems",
    "company": "Scale AI",
    "location": "San Francisco, CA; Seattle, WA; New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build distributed training and inference infrastructure used by Scale’s machine learning researchers. The platform supports experiments that do not fit on a single machine.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4534631005"
  },
  {
    "id": "scaleai-4750028005",
    "title": "Staff Software Engineer, AI Developer Tooling",
    "company": "Scale AI",
    "location": "San Francisco, CA; New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build software for the developers creating AI systems at Scale. The role focuses on the tools those teams need to move from an experiment to usable infrastructure.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4750028005"
  },
  {
    "id": "scaleai-4282118005",
    "title": "Strategic Projects Lead, Generative AI",
    "company": "Scale AI",
    "location": "San Francisco, CA; New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Operations & infrastructure",
    "description": "Lead projects for Scale’s generative AI business. Manage delivery across teams while connecting client work to new business opportunities.",
    "applicationUrl": "https://job-boards.greenhouse.io/scaleai/jobs/4282118005"
  },
  {
    "id": "togetherai-5138540007",
    "title": "AI Infrastructure Systems Engineer",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build and operate the GPU fleet used for model training and inference. Turn recurring infrastructure work into systems engineers can run at scale.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5138540007"
  },
  {
    "id": "togetherai-5123203007",
    "title": "Customer Success Engineer (CSE), GPU Cluster",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Customer success",
    "description": "Be the named technical owner for a customer running a GPU cluster. Coordinate across infrastructure teams when performance or reliability falls short.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5123203007"
  },
  {
    "id": "togetherai-5302781007",
    "title": "Forward Deployed Engineer, Applied AI",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Work directly with customers deploying open models in their products. Own the technical work from application requirements to inference in production.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5302781007"
  },
  {
    "id": "togetherai-5274195007",
    "title": "Forward Deployed Engineer, Post-Training",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Help customers adapt open models through fine-tuning and reinforcement learning. Work alongside their teams on the post-training stage of deployment.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5274195007"
  },
  {
    "id": "togetherai-5300575007",
    "title": "Head of Sales Enablement",
    "company": "Together AI",
    "location": "San Francisco or New York",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Build the training that prepares sellers and solutions architects to explain Together’s products. Keep the material useful as new cloud capabilities launch.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5300575007"
  },
  {
    "id": "togetherai-5062829007",
    "title": "Lead Product Designer",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Design & UX",
    "description": "Design developer tools for teams building AI applications. Shape the interaction patterns and design practices behind a technical product.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5062829007"
  },
  {
    "id": "togetherai-4385540007",
    "title": "Machine Learning Engineer - Inference",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Improve how Together’s inference engine runs language models. Investigate performance bottlenecks that affect the speed and efficiency of serving predictions.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/4385540007"
  },
  {
    "id": "togetherai-4790243007",
    "title": "Platform Engineer, Model Shaping",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build services developers use to adapt open foundation models to their own tasks. The role sits on Together’s Model Shaping team.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/4790243007"
  },
  {
    "id": "togetherai-5239199007",
    "title": "Product Marketing Manager, Partners",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Work with partners on how Together’s AI cloud is positioned and brought to market. Translate technical capabilities into a story a joint customer can use.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5239199007"
  },
  {
    "id": "togetherai-5199554007",
    "title": "Research Engineer, Large-Scale Training",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Investigate large-scale training methods on the Model Shaping team. Connect experimental work with the systems that adapt models for downstream applications.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5199554007"
  },
  {
    "id": "togetherai-5210951007",
    "title": "Senior Product Manager, Inference",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Product management",
    "description": "Set priorities for Together’s inference product. Weigh the needs of developers serving coding agents, business applications and other production workloads.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5210951007"
  },
  {
    "id": "togetherai-4188119007",
    "title": "Systems Research Engineer, GPU Programming",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Develop and optimize GPU kernels for machine learning. Partner with model and algorithm teams to understand which computations most need improvement.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/4188119007"
  },
  {
    "id": "togetherai-5311304007",
    "title": "Technical Support Engineer (Inference)",
    "company": "Together AI",
    "location": "New York, NY",
    "workplace": "See employer for work arrangement",
    "category": "Customer success",
    "description": "Diagnose issues for developers using Together’s inference services. Translate a customer report into a reproducible technical problem and a usable resolution.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5311304007"
  },
  {
    "id": "gatherai-5280050007",
    "title": "Staff Hardware Systems Engineer",
    "company": "Gather AI",
    "location": "Pittsburgh, PA",
    "workplace": "On-site",
    "category": "Operations & infrastructure",
    "description": "Own requirements and hardware verification for warehouse inventory drones and forklift-mounted vision systems. Much of the work happens in a Pittsburgh lab.",
    "applicationUrl": "https://job-boards.greenhouse.io/gatherai/jobs/5280050007",
    "locationNotes": "Pittsburgh lab four to five days a week, with about 10% travel."
  },
  {
    "id": "arizeai-5792327004",
    "title": "AI Sales Engineer, US",
    "company": "Arize AI",
    "location": "Remote (United States)",
    "workplace": "Remote option",
    "category": "Sales & leadership",
    "description": "Help technical buyers evaluate Arize for AI observability. Work with account executives and engineering teams to connect demonstrations to real deployment questions.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/5792327004"
  },
  {
    "id": "arizeai-6030902004",
    "title": "AI Solutions Manager, East",
    "company": "Arize AI",
    "location": "Remote (New York)",
    "workplace": "Remote option",
    "category": "Customer success",
    "description": "Help eastern customers put AI evaluation and monitoring workflows to use. Work with their machine learning teams on specific adoption problems.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/6030902004",
    "locationNotes": "New York City metro area and Eastern time zone."
  },
  {
    "id": "arizeai-5396396004",
    "title": "Senior AI Product Engineer, Backend",
    "company": "Arize AI",
    "location": "Remote (United States)",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Develop the distributed backend services behind Arize’s observability platform. Go is a core language for the systems this team maintains.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/5396396004"
  },
  {
    "id": "arizeai-5396420004",
    "title": "Senior AI Product Engineer, Fullstack",
    "company": "Arize AI",
    "location": "Remote (United States)",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Build full-stack product features for teams observing AI applications in production. Connect what engineers need to inspect with the services that supply that information.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/5396420004"
  },
  {
    "id": "arizeai-5818115004",
    "title": "Senior AI Product Manager, Observability",
    "company": "Arize AI",
    "location": "United States (Remote)",
    "workplace": "Remote option",
    "category": "Product management",
    "description": "Own the path from collecting AI telemetry to helping engineers interpret it. Prioritize observability features across instrumentation, ingestion and investigation.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/5818115004"
  },
  {
    "id": "arizeai-6128123004",
    "title": "Education Engineer",
    "company": "Arize AI",
    "location": "Remote (San Francisco)",
    "workplace": "Remote option",
    "category": "AI adoption & learning",
    "description": "Teach engineers how to build and evaluate AI applications. This remote-first education role also requires access to in-person events in the San Francisco Bay Area.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/6128123004",
    "locationNotes": "San Francisco Bay Area residency required for events. Office attendance is optional."
  },
  {
    "id": "arizeai-5778086004",
    "title": "Senior Open Source Design Engineer",
    "company": "Arize AI",
    "location": "Remote (United States)",
    "workplace": "Remote option",
    "category": "Design & UX",
    "description": "Prototype and ship interfaces for AI evaluation and troubleshooting. The position combines interaction design and production engineering on open development tools.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/5778086004"
  },
  {
    "id": "arizeai-6231664004",
    "title": "Head of Growth Marketing",
    "company": "Arize AI",
    "location": "San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Lead enterprise demand generation, field programs and product-led acquisition for Arize. Match the channel to how AI engineering teams discover and adopt tools.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/6231664004"
  },
  {
    "id": "arizeai-6231745004",
    "title": "Principal of Technical Content & Editorial",
    "company": "Arize AI",
    "location": "San Francisco, CA",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Lead technical publishing for an audience of AI engineers. Decide which questions deserve an explanation and how to make the answer credible to practitioners.",
    "applicationUrl": "https://job-boards.greenhouse.io/arizeai/jobs/6231745004"
  },
  {
    "id": "safariai-5186521007",
    "title": "Backend Developer",
    "company": "Safari AI",
    "location": "North America/Remote",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Develop the streaming analytics platform behind Safari AI’s computer-vision product. Work on real-time data processing in Python or Rust.",
    "applicationUrl": "https://job-boards.greenhouse.io/safariai/jobs/5186521007"
  },
  {
    "id": "safariai-5024708007",
    "title": "Head of Partnerships",
    "company": "Safari AI",
    "location": "North America / Remote",
    "workplace": "Remote option",
    "category": "Sales & leadership",
    "description": "Build partnerships for a computer-vision platform that uses existing venue cameras. The products serve operators of places such as airports and stadiums.",
    "applicationUrl": "https://job-boards.greenhouse.io/safariai/jobs/5024708007"
  },
  {
    "id": "safariai-4677712007",
    "title": "Head of Client Success (East Cost candidates only)",
    "company": "Safari AI",
    "location": "East Coast U.S.",
    "workplace": "See employer for work arrangement",
    "category": "Customer success",
    "description": "Build a client-success function for organizations using Safari AI at physical sites. Customer visits and account expansion are part of the work.",
    "applicationUrl": "https://job-boards.greenhouse.io/safariai/jobs/4677712007",
    "locationNotes": "East Coast U.S. base, with travel to customers and conferences."
  },
  {
    "id": "assemblyai-4729671005",
    "title": "Senior Researcher",
    "company": "AssemblyAI",
    "location": "Remote",
    "workplace": "Remote option",
    "category": "Research & data",
    "description": "Train, fine-tune and analyze speech models with AssemblyAI’s research team. Improve both the models and the tooling used for large experiments.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4729671005"
  },
  {
    "id": "assemblyai-4752669005",
    "title": "Applied AI Engineer",
    "company": "AssemblyAI",
    "location": "San Francisco, New York, London",
    "workplace": "Hybrid",
    "category": "Sales & leadership",
    "description": "Own the technical side of customer evaluations for AssemblyAI’s voice products. Work with account executives and help buyers assess fit on their own use cases.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4752669005",
    "locationNotes": "Three office days a week in San Francisco, New York or London, plus approximately 10–25% travel."
  },
  {
    "id": "assemblyai-4743063005",
    "title": "Digital Native AI Account Executive",
    "company": "AssemblyAI",
    "location": "San Francisco",
    "workplace": "Hybrid",
    "category": "Sales & leadership",
    "description": "Develop accounts at AI-native startups building voice products. Connect a customer’s application and usage needs to the appropriate speech infrastructure.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4743063005",
    "locationNotes": "San Francisco or New York City. Expect three office days per week to start."
  },
  {
    "id": "assemblyai-4755192005",
    "title": "Forward Deployed Engineer, Partnerships",
    "company": "AssemblyAI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Integrate AssemblyAI speech models into partner platforms for voice agents and telephony. Work where a new model becomes available inside another developer’s tools.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4755192005"
  },
  {
    "id": "assemblyai-4747365005",
    "title": "Forward Deployed Engineer, Triage",
    "company": "AssemblyAI",
    "location": "New York City",
    "workplace": "See employer for work arrangement",
    "category": "Customer success",
    "description": "Investigate technical problems across AssemblyAI’s customer base. Improve the systems that route and resolve recurring issues.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4747365005"
  },
  {
    "id": "assemblyai-4751916005",
    "title": "Growth Marketing Manager, Paid Demand & ABM",
    "company": "AssemblyAI",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Run paid campaigns for named target accounts, including engineering and product buyers. Connect audience selection and field events to account growth.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4751916005"
  },
  {
    "id": "assemblyai-4751751005",
    "title": "Product Marketing Manager",
    "company": "AssemblyAI",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Plan product launches and positioning for speech AI. Build the messaging and supporting material that customers and sellers use to understand a release.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4751751005"
  },
  {
    "id": "assemblyai-4758154005",
    "title": "Senior Analytics Engineer, AI & Agents",
    "company": "AssemblyAI",
    "location": "New York City / San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Build agents that assist with analytics engineering and maintain the underlying data infrastructure. The position sits inside AssemblyAI’s own analytics team.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4758154005"
  },
  {
    "id": "assemblyai-4751180005",
    "title": "Business Development Representative",
    "company": "AssemblyAI",
    "location": "New York",
    "workplace": "See employer for work arrangement",
    "category": "Sales & leadership",
    "description": "Research accounts and start conversations with engineering and product buyers. Qualify interest in AssemblyAI’s voice infrastructure before handing it to sales.",
    "applicationUrl": "https://job-boards.greenhouse.io/assemblyai/jobs/4751180005"
  },
  {
    "id": "humeai-4775962008",
    "title": "AI Researcher",
    "company": "Hume AI",
    "location": "NYC, San Jose, or Remote",
    "workplace": "Remote option",
    "category": "Research & data",
    "description": "Research models for language, audio or video at Hume AI. The posting invites evidence from published research or contributions to relevant open projects.",
    "applicationUrl": "https://job-boards.greenhouse.io/humeai/jobs/4775962008"
  },
  {
    "id": "humeai-4003488008",
    "title": "Senior/Staff AI Research Engineer",
    "company": "Hume AI",
    "location": "NYC, San Jose, or Remote",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Build software for distributed audio-model research and evaluation. Help the research team train systems and measure how well they perform.",
    "applicationUrl": "https://job-boards.greenhouse.io/humeai/jobs/4003488008"
  },
  {
    "id": "humeai-4816209008",
    "title": "Senior Software Engineer - Backend & Machine Learning",
    "company": "Hume AI",
    "location": "New York, New York, United States",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Integrate machine learning models into backend services and developer toolkits. Work on infrastructure that makes Hume’s models accessible to others.",
    "applicationUrl": "https://job-boards.greenhouse.io/humeai/jobs/4816209008"
  },
  {
    "id": "nebius-4875906101",
    "title": "Forward Deployed Engineer, Physical AI Infrastructure",
    "company": "Nebius",
    "location": "Remote - United States",
    "workplace": "Remote option",
    "category": "Engineering",
    "description": "Work with customers building physical AI applications on Nebius infrastructure. Use field experience to help the core team decide what to improve.",
    "applicationUrl": "https://careers.nebius.com/job?gh_jid=4875906101"
  },
  {
    "id": "labelbox-5294769007",
    "title": "Forward Deployed Engineer, Enterprise Accounts",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Work inside enterprise accounts to identify where Labelbox can help and build solutions with technical and business leaders.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5294769007"
  },
  {
    "id": "labelbox-5101187007",
    "title": "Forward Deployed Engineer, RL Environments",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Design reproducible environments in which AI agents can train. Own how those environments are built, operated and reset between runs.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5101187007"
  },
  {
    "id": "labelbox-5101375007",
    "title": "Forward Deployed Research Scientist",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Bring machine learning research into customer projects at Labelbox. Investigate how data and evaluation choices affect a model’s usefulness.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5101375007"
  },
  {
    "id": "labelbox-5199053007",
    "title": "Staff ML Engineer, Agent Training & Environments",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build environments, graders and verifiers for training agents at scale. Define how a task begins, what tools the agent can use and how a result is scored.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5199053007"
  },
  {
    "id": "labelbox-5301037007",
    "title": "Director of Marketing",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "On-site",
    "category": "Marketing & growth",
    "description": "Lead marketing for Labelbox’s Horizon and Recursion products. Help prospective buyers understand which problem each product solves.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5301037007"
  },
  {
    "id": "labelbox-5278783007",
    "title": "Frontier Data Lead",
    "company": "Labelbox",
    "location": "San Francisco Bay Area",
    "workplace": "See employer for work arrangement",
    "category": "Operations & infrastructure",
    "description": "Run client data programs made up of multiple projects in the same domain. Own delivery and identify where a successful program can expand.",
    "applicationUrl": "https://job-boards.greenhouse.io/labelbox/jobs/5278783007"
  },
  {
    "id": "databricks-8546367002",
    "title": "AI Engineer – Forward Deployed Engineering (AI FDE)",
    "company": "Databricks",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build and deploy AI applications directly with Databricks customers through its professional services team. The work runs from a customer problem to production.",
    "applicationUrl": "https://www.databricks.com/company/careers/professional-services-operations/ai-engineer--forward-deployed-engineering-ai-fde-8546367002?gh_jid=8546367002"
  },
  {
    "id": "databricks-7803651002",
    "title": "AI Transformation Leader",
    "company": "Databricks",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "Policy & strategy",
    "description": "Advise business executives on AI transformation. Help functional leaders decide which changes to fund and where the Databricks platform fits.",
    "applicationUrl": "https://www.databricks.com/company/careers/go-to-market-/ai-transformation-leader-7803651002?gh_jid=7803651002"
  },
  {
    "id": "databricks-8933544002",
    "title": "Applied AI Architect",
    "company": "Databricks",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Lead technical planning for customers’ AI and machine learning workloads, from discovery through production. The employer lists travel of up to 30%.",
    "applicationUrl": "https://www.databricks.com/company/careers/field-engineering---fe-direct-regulated/applied-ai-architect-8933544002?gh_jid=8933544002"
  },
  {
    "id": "databricks-8792853002",
    "title": "Customer Enablement Architect (Capability Engineering & AI Adoption)",
    "company": "Databricks",
    "location": "Sydney, Australia",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Design programs that help customers across Australia and New Zealand build data and AI skills. Coordinate training with sales and engineering teams.",
    "applicationUrl": "https://www.databricks.com/company/careers/education--training/customer-enablement-architect-capability-engineering--ai-adoption-8792853002?gh_jid=8792853002"
  },
  {
    "id": "databricks-8859666002",
    "title": "Data+AI Workforce Transformation Practitioner — Customer Delivery",
    "company": "Databricks",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Assess a customer’s current workforce skills, map what must change and deliver an adoption program. Work with enterprises moving beyond an AI pilot.",
    "applicationUrl": "https://www.databricks.com/company/careers/education--training/dataai-workforce-transformation-practitioner--customer-delivery-8859666002?gh_jid=8859666002"
  },
  {
    "id": "databricks-7011263002",
    "title": "PhD GenAI Research Scientist Intern",
    "company": "Databricks",
    "location": "San Francisco, California",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Conduct generative AI research with Databricks’ Mosaic AI organization as a PhD intern. The group builds ways to adapt models and compose systems around enterprise data.",
    "applicationUrl": "https://www.databricks.com/company/careers/university-recruiting---engineering/phd-genai-research-scientist-intern-7011263002?gh_jid=7011263002",
    "employmentType": "Internship"
  },
  {
    "id": "databricks-8860653002",
    "title": "Principal Brand Content & AI Search Visibility",
    "company": "Databricks",
    "location": "San Francisco, California",
    "workplace": "See employer for work arrangement",
    "category": "Marketing & growth",
    "description": "Investigate how AI answers describe the Databricks brand. Use evidence of missing or inaccurate information to choose which content to produce.",
    "applicationUrl": "https://www.databricks.com/company/careers/marketing/principal-brand-content--ai-search-visibility-8860653002?gh_jid=8860653002"
  },
  {
    "id": "databricks-8823189002",
    "title": "Product Finance Director, AI Products & GPU Investment Strategy",
    "company": "Databricks",
    "location": "Mountain View, California; San Francisco, California; Seattle, Washington",
    "workplace": "See employer for work arrangement",
    "category": "Operations & infrastructure",
    "description": "Lead financial planning for AI products and GPU investment. Help product and finance teams evaluate the cost of computing capacity as the business grows.",
    "applicationUrl": "https://www.databricks.com/company/careers/finance/product-finance-director-ai-products--gpu-investment-strategy-8823189002?gh_jid=8823189002"
  },
  {
    "id": "databricks-8194599002",
    "title": "Senior Customer Enablement AI Programs Manager",
    "company": "Databricks",
    "location": "United States",
    "workplace": "See employer for work arrangement",
    "category": "AI adoption & learning",
    "description": "Set the roadmap for agents used in customer enablement. Connect the design of the tools with how customers and go-to-market teams actually adopt them.",
    "applicationUrl": "https://www.databricks.com/company/careers/education--training/senior-customer-enablement-ai-programs-manager-8194599002?gh_jid=8194599002"
  },
  {
    "id": "coherehealth-8203550003",
    "title": "Senior Applied Scientist",
    "company": "Cohere Health",
    "location": "Remote; United States",
    "workplace": "Remote option",
    "category": "Research & data",
    "description": "Develop and evaluate AI models for healthcare operations at Cohere Health. This U.S. remote scientist role includes occasional travel.",
    "applicationUrl": "https://job-boards.greenhouse.io/coherehealth/jobs/8203550003",
    "locationNotes": "U.S. remote, with about 5% travel."
  },
  {
    "id": "coherehealth-7741414003",
    "title": "Data Scientist",
    "company": "Cohere Health",
    "location": "Hyderabad, Telangana, India",
    "workplace": "See employer for work arrangement",
    "category": "Research & data",
    "description": "Analyze healthcare operations data and build AI-driven enterprise applications. Work with large datasets to identify product and process improvements.",
    "applicationUrl": "https://job-boards.greenhouse.io/coherehealth/jobs/7741414003"
  },
  {
    "id": "coherehealth-7763561003",
    "title": "Sr.AI Engineer",
    "company": "Cohere Health",
    "location": "Hyderabad, Telangana, India",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Build agents and retrieval systems for Cohere Health’s enterprise applications. The role includes model evaluation and deployment.",
    "applicationUrl": "https://job-boards.greenhouse.io/coherehealth/jobs/7763561003"
  },
  {
    "id": "anthropic-5454535008",
    "title": "Community Engagement Manager, Data Centers (Indiana & Kentucky)",
    "company": "Anthropic",
    "location": "Indiana or Kentucky",
    "workplace": "Remote-friendly / office policy",
    "category": "Operations & infrastructure",
    "description": "Work with communities around planned AI data centers in Indiana and Kentucky. The posting asks for a local base or relocation and regular travel across both states.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5454535008",
    "locationNotes": "Based in Indiana or Kentucky, or willing to relocate. Up to 50% travel within the two states. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "anthropic-5486780008",
    "title": "Applied AI Architect, Beneficial Deployment",
    "company": "Anthropic",
    "location": "Sydney, Australia",
    "workplace": "Hybrid",
    "category": "AI adoption & learning",
    "description": "Work with partner organizations on beneficial uses of AI in the Asia-Pacific region. Run technical workshops and help partners move prototypes into use.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5486780008",
    "locationNotes": "Sydney, with up to 30% travel to partners. Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "gleanwork-4749825005",
    "title": "Solutions Engineer, Canada",
    "company": "Glean",
    "location": "Remote - Canada",
    "workplace": "Remote option",
    "category": "Sales & leadership",
    "description": "Help Canadian enterprise buyers assess Glean. Connect technical requirements to demonstrations and proposed deployments with the sales team.",
    "applicationUrl": "https://job-boards.greenhouse.io/gleanwork/jobs/4749825005"
  },
  {
    "id": "anthropic-5465639008",
    "title": "AI Outcomes Manager, Strategic Tech (Spanish-speaking)",
    "company": "Anthropic",
    "location": "San Francisco, CA | Seattle, WA | New York City, NY | Washington, DC",
    "workplace": "Hybrid",
    "category": "Customer success",
    "description": "Help strategic technology customers adopt Claude, using Spanish in customer engagements. Work with technical and business teams on outcomes they can observe.",
    "applicationUrl": "https://job-boards.greenhouse.io/anthropic/jobs/5465639008",
    "locationNotes": "Anthropic generally asks staff to spend at least 25% of their time in an office. Confirm the arrangement for this role."
  },
  {
    "id": "togetherai-5305527007",
    "title": "Partner Solutions Architect",
    "company": "Together AI",
    "location": "San Francisco",
    "workplace": "See employer for work arrangement",
    "category": "Engineering",
    "description": "Design solutions with partners building on Together’s AI cloud. Work out how the joint offering will fit a customer’s existing infrastructure.",
    "applicationUrl": "https://job-boards.greenhouse.io/togetherai/jobs/5305527007"
  }
];

export const expandedJobs = listings.map(job => ({
  ...job, sourceUrl: job.applicationUrl, checkedAt: "2026-11-30", status: "Open when checked"
}));
