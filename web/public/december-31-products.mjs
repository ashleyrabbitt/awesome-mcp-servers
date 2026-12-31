const profiles = [
  {
    "id": "mlflow-tracking",
    "name": "MLflow Tracking",
    "publisher": "MLflow",
    "mark": "ML",
    "url": "https://mlflow.org/docs/latest/ml/tracking/",
    "category": "Development",
    "description": "Record parameters, metrics and artifacts from machine-learning runs so you can compare experiments later.",
    "best_for": "Teams tracking changes between training runs.",
    "firstTry": "Log two runs on the same dataset with one parameter changed. Save each confusion matrix as an artifact.",
    "checkpoint": "Open both runs and trace the metric difference back to the parameter and the affected class.",
    "limitations": "Comparisons depend on recording the same evaluation split and metric definition."
  },
  {
    "id": "sentence-transformers",
    "name": "Sentence Transformers",
    "publisher": "Sentence Transformers",
    "mark": "ST",
    "url": "https://www.sbert.net/",
    "category": "Development",
    "description": "Build semantic search and reranking workflows with pretrained embedding and cross-encoder models.",
    "best_for": "Developers testing retrieval on small document collections.",
    "firstTry": "Embed ten fictional FAQs and search using a paraphrase that shares few words with the expected answer.",
    "checkpoint": "Check where the expected FAQ ranks, then repeat with an exact product code.",
    "limitations": "Model and language choice affect ranking. Verify the license of the specific model you use."
  },
  {
    "id": "cleanlab",
    "name": "cleanlab",
    "publisher": "Cleanlab",
    "mark": "Cl",
    "url": "https://docs.cleanlab.ai/stable/",
    "category": "Development",
    "description": "Identify potential label errors in training data and prioritize examples for human review.",
    "best_for": "Dataset owners deciding where to spend a limited annotation budget.",
    "firstTry": "Use held-out predictions for a labeled sample. Inspect the five examples most likely to have label issues.",
    "checkpoint": "For each flag, record whether a reviewer found a labeling error, an ambiguous case or a model mistake.",
    "limitations": "A flagged record warrants inspection. Automatically changing its label can introduce new errors."
  },
  {
    "id": "dvc",
    "name": "Data Version Control (DVC)",
    "publisher": "DVC",
    "mark": "DV",
    "url": "https://doc.dvc.org/start",
    "category": "Development",
    "description": "Version datasets and model artifacts alongside code so experiments can refer back to the files they used.",
    "best_for": "Teams sharing datasets that are too large to store directly in Git.",
    "firstTry": "Track a small CSV with DVC, commit its metadata, change one row, and record a second version.",
    "checkpoint": "Restore the first revision and check that the changed row has its original value.",
    "limitations": "Reproducing a revision requires access to the stored data as well as the Git metadata."
  }
];
export const december31Products = profiles.map(tool => ({
  ...tool, type: 'Workflow tools', roles: ['Developers', 'Product managers'], color: 'sage',
  level: 'Guided setup', tag: tool.category, permissions: 'Use a local test dataset or a workspace where you have permission to upload the records.',
  hosting: 'Local setup available', pricing_model: 'Unknown', pricing: 'Check the publisher for current hosting and service costs.',
  sourceUrl: tool.url, status: 'Documentation reviewed', tested: false, date: '2026-12-31', directory_updated_at: '2026-12-31'
}));
