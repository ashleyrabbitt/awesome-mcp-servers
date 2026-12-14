// Access and first-use scenarios reviewed against each publisher on November 30.
const reviewed = {
  date:'2026-11-30', directory_updated_at:'2026-11-30', pricing_checked_at:'2026-11-30',
  tested:false, status:'Documentation reviewed', level:'Guided setup', color:'sage'
};
export const builderTools = [
  {
    id:'weaviate-hybrid-search', name:'Weaviate Hybrid Search', publisher:'Weaviate', mark:'We', category:'Knowledge',
    date:'2026-12-14', directory_updated_at:'2026-12-14', pricing_checked_at:'2026-12-14',
    description:'Combine exact keyword matches with vector similarity to search a collection of documents.',
    best_for:'Product teams serving both exact identifiers and natural-language questions.',
    firstTry:'Index three fictional catalog entries. Search once with a part number and once with a description of the part.',
    checkpoint:'Compare the first result from keyword, vector and hybrid search against the expected item ID.',
    permissions:'Use a local instance or a cloud account and index material you have permission to use.',
    limitations:'Ranking depends on the records, embeddings and weighting. A small test measures these queries only.',
    url:'https://docs.weaviate.io/weaviate/concepts/search/hybrid-search', pricing_model:'Freemium',
    pricing:'Free and paid cloud plans are available. Estimate storage and query costs for the collection you expect to run.',
    pricing_source:'https://weaviate.io/pricing', hosting:'Local or hosted'
  },
  {
    id:'qdrant-hybrid-search', name:'Qdrant Hybrid Queries', publisher:'Qdrant', mark:'Qd', category:'Knowledge',
    date:'2026-12-14', directory_updated_at:'2026-12-14', pricing_checked_at:'2026-12-14',
    description:'Retrieve candidate documents in multiple ways and combine their rankings in Qdrant.',
    best_for:'Developers comparing search quality on exact terms, paraphrases and ambiguous queries.',
    firstTry:'Use the same three FAQ records for dense and sparse retrieval. Record both lists before combining them.',
    checkpoint:'Verify that the correct policy ranks first after fusion. Keep any query where combining lists hurts the result.',
    permissions:'Use a local collection or a cloud project and select an embedding method for the records.',
    limitations:'The database returns candidate documents. Check whether they actually support the answer your application gives.',
    url:'https://qdrant.tech/documentation/search/hybrid-queries/', pricing_model:'Freemium',
    pricing:'Local operation uses your own compute. Cloud plans depend on the resources allocated to the cluster.',
    pricing_source:'https://qdrant.tech/pricing/', hosting:'Local or hosted'
  },
  {
    id:'modal-sandboxes', name:'Modal Sandboxes', publisher:'Modal', mark:'Mo', category:'Development',
    description:'Create an isolated environment on demand for a coding task, run commands and inspect the results.',
    best_for:'Developers who need a fresh, disposable environment for each agent task.',
    firstTry:'In a sandbox, read a four-row sample CSV and return its row count. Start a fresh sandbox and check which files persist.',
    checkpoint:'Check the count, the exit status, how long the sandbox stayed alive and the billable resources.',
    permissions:'A Modal account and credentials are needed for the hosted service. Use a small synthetic file.',
    limitations:'A working script in a sandbox still needs its own correctness checks, resource limits and shutdown behavior.',
    url:'https://modal.com/docs/guide/sandboxes', pricing_model:'Paid', pricing:'Charges depend on resources and runtime. Check current credits and plan limits before a long job.', pricing_source:'https://modal.com/pricing', hosting:'Hosted'
  },
  {
    id:'assemblyai-speech-to-text',name:'AssemblyAI Speech-to-Text',publisher:'AssemblyAI',mark:'Aa',category:'Audio',
    description:'Transcribe recorded or streaming speech through an API. Select a model and any extra speech features for the task.',
    best_for:'Developers adding transcription to calls, recorded interviews or voice applications.',
    firstTry:'Record the fictional appointment correction in the startup guide. Submit one clip and compare the final date and time with the reference.',
    checkpoint:'Save the exact model, enabled options, corrected fields and elapsed time.',
    permissions:'Requires an API key and permission to send the audio to the provider.',
    limitations:'Model, language, audio quality and add-on choices affect results and cost.',
    url:'https://www.assemblyai.com/docs',pricing_model:'Paid',pricing:'Metered speech processing. Recorded and streaming models and optional features have different rates.',pricing_source:'https://www.assemblyai.com/pricing',hosting:'Hosted'
  },
  {
    id:'deepgram-speech-to-text',name:'Deepgram Speech-to-Text',publisher:'Deepgram',mark:'Dg',category:'Audio',
    description:'Send an audio file to Deepgram’s speech recognition API and retrieve a transcript with configurable options.',
    best_for:'Teams trying speech recognition on a repeatable set of recordings.',
    firstTry:'Submit the same appointment recording and settings used for your comparison service. Inspect the words around the speaker’s correction.',
    checkpoint:'Record the model and language. Score the original request and the corrected booking separately.',
    permissions:'A provider API key is required for the hosted endpoint. Use an audio file you may process.',
    limitations:'Success on one clean recording gives little evidence about background noise, accents or a multi-speaker call.',
    url:'https://developers.deepgram.com/docs/pre-recorded-audio',pricing_model:'Paid',pricing:'Pricing depends on model, streaming versus recorded audio and selected features.',pricing_source:'https://deepgram.com/pricing',hosting:'Hosted'
  },
  {
    id:'lancedb',name:'LanceDB',publisher:'LanceDB',mark:'Ld',category:'Knowledge',
    description:'Store and search embeddings alongside the original records. An embedded database lets a developer start a retrieval experiment locally.',
    best_for:'Builders testing search over documents or multimodal data who want a local starting point.',
    firstTry:'Index the three fictional FAQ records in the guide. Save the first result for each of the three questions before changing your search settings.',
    checkpoint:'Check the returned record ID against the answer key. Keep the embedding model fixed while comparing storage systems.',
    permissions:'The embedded edition needs local file access. A separately hosted embedding service has its own access terms.',
    limitations:'Cloud and self-managed configurations have different storage, operations and support costs.',
    url:'https://github.com/lancedb/lancedb',pricing_model:'Open source',pricing:'The embedded library is free to use. Budget for storage, embeddings and compute. Contact the company for enterprise terms.',pricing_source:'https://www.lancedb.com/contact',hosting:'Local or managed'
  },
  {
    id:'turbopuffer',name:'turbopuffer',publisher:'turbopuffer',mark:'tp',category:'Knowledge',
    description:'Search records with vector and full-text queries through a hosted search engine built on object storage.',
    best_for:'Developers comparing keyword and semantic retrieval for a search feature.',
    firstTry:'Load the guide’s FAQ records into one namespace. Compare the top result for a literal term with a paraphrased question.',
    checkpoint:'Record first and repeated query latency separately, plus the returned ID and the estimated usage cost.',
    permissions:'Requires an account, API credentials and permission to upload the indexed records.',
    limitations:'A three-record experiment tests correctness and setup. It cannot predict latency or cost at production scale.',
    url:'https://turbopuffer.com/docs',pricing_model:'Paid',pricing:'Review pricing for storage, queries, writes and any minimum commitment for your plan.',pricing_source:'https://turbopuffer.com/pricing',hosting:'Hosted'
  },
  {
    id:'arize-phoenix',name:'Arize Phoenix',publisher:'Arize AI',mark:'Px',category:'Development',
    description:'Inspect traces and run evaluations on AI applications so you can locate the step where a response lost supporting evidence.',
    best_for:'Developers debugging a multi-step retrieval or generation workflow.',
    firstTry:'Trace one correct FAQ answer and one that cites the wrong record. Compare the retrieval and answer-generation steps.',
    checkpoint:'Show a reviewer the exact step that introduced the error. Use test data when exporting traces.',
    permissions:'Self-host locally or configure hosted access. Trace payloads may contain the inputs and outputs of your application.',
    limitations:'A trace shows what the application recorded. A separate expected result is needed to judge whether the answer is correct.',
    url:'https://arize.com/docs/phoenix',pricing_model:'Free',pricing:'Phoenix can be self-hosted. Infrastructure and any external model calls have separate costs. The repository provides the license.',pricing_source:'https://github.com/Arize-ai/phoenix',hosting:'Local or hosted'
  }
].map(tool=>({...reviewed,...tool,type:'Workflow tools',roles:['Developers','Product managers'],sourceUrl:tool.url,tag:tool.category}));
