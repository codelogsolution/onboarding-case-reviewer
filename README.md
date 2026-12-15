# Multi-Agent Onboarding Case Reviewer

A full-stack multi-agent application designed to review synthetic banking onboarding cases and generate consolidated recommendations using specialised agents and supervisor-based orchestration.

## Project Overview

The application coordinates multiple specialised agents to review customer onboarding information, identify inconsistencies, evaluate risk indicators, and generate an explainable recommendation.

The system supports two autonomy modes:
- **Human Approval Required:** Every recommendation requires human approval.
- **Human Review Only on Exception:** Normal cases proceed automatically, while exceptional cases are flagged for manual review.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI | Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | SQLite |
| Validation | Zod |
| Agent Orchestration | Custom TypeScript Supervisor |
| Testing | Vitest |

## Architecture

The application follows a modular architecture with clear frontend and backend separation.

### Specialised Agents

1. **Document Completeness Agent**
   - Checks required supporting documents.
   - Identifies missing or incomplete documents.

2. **Identity Consistency Agent**
   - Validates consistency of customer identity information.
   - Identifies mismatched customer details.

3. **Risk Indicator Agent**
   - Evaluates predefined risk indicators.
   - Identifies potential risk conditions.

4. **Recommendation Agent**
   - Consolidates findings from specialised agents.
   - Produces an explainable onboarding recommendation.

### Supervisor / Orchestrator

The supervisor coordinates the complete workflow:

1. Receives an onboarding case.
2. Initializes workflow state.
3. Executes specialised agents.
4. Collects structured agent outputs.
5. Handles failures and retries.
6. Passes findings to the recommendation agent.
7. Determines the final workflow status.

## Workflow

```text
Onboarding Case
      |
      v
Supervisor / Orchestrator
      |
      +---- Document Agent
      |
      +---- Identity Agent
      |
      +---- Risk Agent
      |
      v
Recommendation Agent
      |
      v
Final Recommendation
      |
      +---- Human Approval Required
      |
      +---- Review on Exception
```

## Project Structure

```text
onboarding-case-reviewer/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── types/
│       └── hooks/
├── backend/
│   ├── src/
│   │   ├── agents/
│   │   ├── orchestrator/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── database/
│   │   ├── types/
│   │   ├── middleware/
│   │   └── utils/
│   ├── tests/
│   └── data/
├── README.md
├── .env.example
└── .gitignore
```

## Setup Instructions

Installation and execution instructions will be updated after implementation.

## Synthetic Data

The application uses synthetic onboarding information exclusively. No real customer or banking information is used.

## Engineering Considerations

- Strong TypeScript contracts between agents.
- Explicit agent responsibilities.
- Centralised workflow state management.
- Controlled agent hand-offs.
- Defined termination conditions.
- Error handling and retry mechanisms.
- Execution traces and auditability.
- Separation of AI recommendations from executable actions.

## Assumptions

- Customer onboarding information is synthetic.
- Agent implementations may use deterministic mocked AI.
- Recommendations are generated from structured agent findings.
- Human approval is kept separate from automated recommendations.

## Security Considerations

- No real banking or customer information is stored.
- Environment variables are used for configuration.
- Input validation is applied to incoming requests.
- Recommendations do not independently authorise real banking operations.

## Productionisation

A production implementation could introduce:
- Enterprise LLM providers.
- Persistent PostgreSQL storage.
- Authentication and role-based access control.
- Secure document storage.
- Centralised monitoring and audit logging.
- Advanced agent evaluation and observability.
- Human-in-the-loop approval workflows.

## Future Improvements

- Integration with LangGraph for advanced workflow orchestration.
- Real LLM-powered agent implementations.
- Document extraction and verification.
- Improved risk evaluation.
- Human feedback-based agent evaluation.

## AI Development Tools

AI-assisted development tools may be used during implementation. Specific tools and their contributions will be disclosed in the final submission.

## Current Implementation Status

Under development.
