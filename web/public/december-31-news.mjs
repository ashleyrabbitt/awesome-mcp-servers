export const december31News = [
  {
    "id": "dropbox-launch-brief-review",
    "date": "2026-12-30",
    "datePublished": "2026-12-31",
    "dateModified": "2026-12-31",
    "topic": "Industry",
    "publisher": "Amazon Web Services",
    "art": "review",
    "title": "How Dropbox drafts launch materials from scattered product records",
    "description": "A Dropbox case study follows a launch from source documents to draft FAQs, release notes and support guidance.",
    "summary": "AWS describes how Dropbox uses Quick to assemble launch materials from records held across product, engineering and support systems. The workflow produces drafts for people to review. A missing release condition can spread across several customer-facing documents at once.",
    "takeaway": "One source table can keep the release notes and the support FAQ consistent when launch scope changes.",
    "action": "Give a writer three fictional records: an approved feature, a beta-only feature and a deferred feature. Ask for release notes and an FAQ. Verify that both documents restrict the beta and omit the deferred item.",
    "caveat": "This is a vendor-published customer example. Time savings depend on access, document quality and the amount of editorial review required.",
    "sourceTitle": "AWS Machine Learning Blog · December 30, 2026",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/dropbox-transforms-product-launch-process-with-aws-quick/",
    "next": [
      "/tool-trial",
      "Compare results on one task"
    ]
  },
  {
    "id": "hyperpod-inference-recommendations",
    "date": "2026-12-30",
    "datePublished": "2026-12-31",
    "dateModified": "2026-12-31",
    "topic": "Design & tech",
    "publisher": "Amazon Web Services",
    "art": "data",
    "title": "AWS brings inference configuration tests to HyperPod clusters",
    "description": "Teams can load-test candidate serving configurations on their own cluster with traffic representative of their application.",
    "summary": "AWS announced automated deployment and load testing for generative AI inference recommendations on SageMaker HyperPod. Model, hardware, serving software and traffic shape can all change which configuration meets a latency target.",
    "takeaway": "A configuration that works for short questions can behave differently when long requests arrive together.",
    "action": "Compare two configurations on a fixed mix of short and long prompts. Record throughput and tail latency at the same concurrency before changing a setting.",
    "caveat": "AWS describes a service capability. Cost and performance depend on the cluster and workload; no independent benchmark was run for this brief.",
    "sourceTitle": "AWS Machine Learning Blog · December 30, 2026",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/",
    "next": [
      "/tool-trial",
      "Compare results on one task"
    ]
  },
  {
    "id": "bedrock-model-retirement-rehearsal",
    "date": "2026-12-28",
    "datePublished": "2026-12-31",
    "dateModified": "2026-12-31",
    "topic": "Productivity",
    "publisher": "Amazon Web Services",
    "art": "data",
    "title": "AWS outlines how to rehearse a model retirement",
    "description": "A Bedrock lifecycle guide gives application owners a reason to inventory model dependencies before a replacement is urgent.",
    "summary": "AWS published guidance for teams managing foundation model end-of-life on Bedrock. A pinned model can support multiple applications and regions, so changing an identifier is only one part of a migration.",
    "takeaway": "A fallback is useful when a team knows where it is available and which business decisions it can support.",
    "action": "Pick one fictional workflow. List its model, region and owner, then compare the old and candidate model on five saved inputs. Assign a reviewer to the most consequential changed answer.",
    "caveat": "This article is migration guidance. Check the provider’s model-specific lifecycle notice for actual dates and regional availability.",
    "sourceTitle": "AWS Machine Learning Blog · December 28, 2026",
    "sourceUrl": "https://aws.amazon.com/blogs/machine-learning/design-for-fast-changing-models-managing-foundation-model-end-of-life-on-amazon-bedrock/",
    "next": [
      "/tool-trial",
      "Compare results on one task"
    ]
  }
];
