// First-use exercises are editorial suggestions based on the linked documentation.
const profiles = [
  {
    id: 'fiftyone', name: 'FiftyOne', publisher: 'Voxel51', mark: '51', category: 'Development',
    url: 'https://docs.voxel51.com/',
    description: 'Explore image datasets alongside model predictions to see which objects a detector missed or labeled incorrectly.',
    best_for: 'Computer vision teams deciding which examples to relabel or collect.',
    firstTry: 'Load a labeled sample and a set of predictions. Filter for false positives in one class and inspect five images.',
    checkpoint: 'Save a view that separates a genuine model mistake from a questionable ground-truth label.',
    limitations: 'An evaluation needs compatible class names and a chosen matching threshold. A filtered view alone cannot establish overall accuracy.'
  },
  {
    id: 'bertopic', name: 'BERTopic', publisher: 'Maarten Grootendorst', mark: 'BT', category: 'Knowledge',
    url: 'https://maartengr.github.io/BERTopic/',
    description: 'Group similar documents and inspect representative words and examples for each topic.',
    best_for: 'Researchers making sense of a collection of open-ended feedback.',
    firstTry: 'Group a set of fictional course reviews. Read three representative reviews from one topic before naming it.',
    checkpoint: 'Show one review that fits your topic label and one outlier you would leave uncategorized.',
    limitations: 'Small or repetitive collections may form weak clusters. Topic names require interpretation.'
  },
  {
    id: 'label-studio', name: 'Label Studio', publisher: 'HumanSignal', mark: 'LS', category: 'Development',
    url: 'https://labelstud.io/guide/',
    description: 'Create annotation tasks for text, images, audio and other data using a configurable labeling interface.',
    best_for: 'Teams translating a labeling rule into examples that different reviewers can apply.',
    firstTry: 'Create a text classification task with six fictional support requests. Have two people distinguish an incident from a feature request.',
    checkpoint: 'Compare their labels on the same requests. Revise the instruction for one disagreement and label it again.',
    limitations: 'Consistent labels still depend on clear instructions and representative examples. Available collaboration features vary by edition.'
  },
  {
    id: 'argilla', name: 'Argilla', publisher: 'Argilla', mark: 'Ar', category: 'Development',
    url: 'https://docs.argilla.io/latest/',
    description: 'Build datasets for human feedback with fields, review questions, suggestions and responses.',
    best_for: 'AI teams collecting reviewer judgments about model output.',
    firstTry: 'Create a small dataset of fictional FAQ answers. Ask reviewers to label whether each answer is supported by its source.',
    checkpoint: 'Find a disagreement, inspect the exact passage and document how you would clarify the review question.',
    limitations: 'A reviewer vote records a judgment. Establish a resolution rule before using disputed records for training.'
  },
  {
    id: 'evidently', name: 'Evidently', publisher: 'Evidently AI', mark: 'Ev', category: 'Development',
    url: 'https://docs.evidentlyai.com/introduction',
    description: 'Evaluate datasets and model outputs and compare changes between a reference sample and a new batch.',
    best_for: 'Teams investigating why a model or its inputs behaved differently across two periods.',
    firstTry: 'Compare two fictional batches of support requests, one containing a higher share of short messages. Inspect the text-length distribution.',
    checkpoint: 'Record which metric changed and one check you would run before attributing the change to the model.',
    limitations: 'A distribution shift can reflect a change in the input mix. Demonstrating worse output needs a separate quality measure.'
  }
];
export const december23Products = profiles.map(tool => ({
  ...tool, type: 'Workflow tools', roles: ['Developers', 'Product managers'], color: 'sage',
  level: 'Guided setup', tag: tool.category, permissions: 'Use a local test dataset or a workspace where you have permission to upload the records.',
  hosting: 'Self-hosted setup available', pricing_model: 'Unknown', pricing: 'Check the publisher for current hosting and service costs.',
  sourceUrl: tool.url, status: 'Documentation reviewed', tested: false, date: '2026-12-23', directory_updated_at: '2026-12-23'
}));
