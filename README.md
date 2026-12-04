# Manoj Kumar Chintaparti

Senior Backend Engineer in Hyderabad, India. My work spans Python services, Kafka-based systems, and applied machine learning. At Algoleap Technologies I tuned APIs and built a RAG agent for application support. At Ivycomptech I helped build gaming systems supporting more than 20,000 concurrent players.

[Portfolio](https://manoj543.github.io/) · [Résumé (PDF)](https://manoj543.github.io/assets/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/manoj-kumar-chintaparti-77bb6b12b)

## Selected work

| Project | What to inspect |
| --- | --- |
| [E-commerce policy assistant](https://github.com/manoj543/ecommerce-assistant) | Five sample policies indexed with MiniLM and Qdrant. Compare the matches for a damaged item, used shoes, and a question outside the corpus. [Recorded retrieval results](https://github.com/manoj543/ecommerce-assistant/blob/main/artifacts/search_examples.json) |
| [SuperKart sales prediction](https://github.com/manoj543/SuperKartAdvancedMachineLearningOps) | An XGBoost model and shared preprocessor for store-level product sales. The recorded held-out test R² is 0.926. [Evaluation artifact](https://github.com/manoj543/SuperKartAdvancedMachineLearningOps/blob/main/artifacts/metrics.json) |
| [Returns decision service](https://github.com/manoj543/returns-agent-service) | A LangGraph supervisor combines deterministic policy checks and customer-note triage before a reply agent drafts an answer. [Workflow implementation](https://github.com/manoj543/returns-agent-service/blob/main/returns_service/graph.py) |
| [News article clustering](https://github.com/manoj543/NewsArticleCategorizationwithTransformers) | Five k-means clusters built from sentence embeddings and compared with human labels across 2,127 articles. [Evaluation notebook](https://github.com/manoj543/NewsArticleCategorizationwithTransformers/blob/main/News_Article_Categorization_Notebook.ipynb) |
| [Machine failure prediction](https://github.com/manoj543/MachineFailurePredictionDemo) | A comparison of class weighting and decision-tree pruning, with recall as the priority for identifying failures. |
| [Relay incident workspace](https://github.com/manoj543/relay-incident-workspace) | React, TypeScript, and FastAPI for on-call handoffs, including optimistic updates and stale-write protection. |

## Run the portfolio locally

This is a static GitHub Pages site. From the repository root, run the following command and open [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000
```

The homepage, résumé, and retrieval examples work without an API key. Example questions, policy excerpts, and similarity scores on the homepage come from the e-commerce assistant’s recorded results. The [live portfolio assistant](https://manoj-ai-assistant.onrender.com/) serves its interface and API from the same origin. Its [FastAPI backend](https://github.com/manoj543/ai-assistant) lives in a separate repository.

Edit `index.html` for portfolio content and `style.css` for the layout. The résumé is at `assets/resume.pdf`. The legacy `/manoj-portfolio/` path redirects to the homepage, including query strings and section links for browsers with JavaScript.

DM Sans and Instrument Serif are self-hosted under the SIL Open Font License. Their licenses are included in `assets/fonts/`.
