# Multi-Agent Onboarding Case Reviewer

A full-stack TypeScript application that reviews synthetic banking onboarding cases using specialised agents and a supervisor-based workflow.

## Features

- View and select synthetic onboarding cases.
- Evaluate document completeness.
- Validate identity information.
- Evaluate predefined risk indicators.
- Generate APPROVE, REJECT, or REFER recommendations.
- View agent findings and workflow execution trace.
- Support two autonomy modes:
  - HUMAN_APPROVAL
  - EXCEPTION_ONLY
- Retry failed agent executions.
- Store onboarding data using SQLite.
- Run automated tests using Vitest.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Node.js, Express, TypeScript |
| Database | SQLite |
| Validation | Zod |
| Orchestration | Custom TypeScript Supervisor |
| Testing | Vitest |

## Architecture

React Dashboard
    |
    v
Express REST API
    |
    v
Supervisor / Orchestrator
    |
    +--> Document Completeness Agent
    |
    +--> Identity Consistency Agent
    |
    +--> Risk Indicator Agent
    |
    v
Recommendation Agent
    |
    v
Final Workflow Result

SQLite is used for persistence.

## Agent Responsibilities

### 1. Document Completeness Agent
Compares submitted documents with required documents and identifies missing documents.

### 2. Identity Consistency Agent
Validates identity information and checks basic address consistency.

### 3. Risk Indicator Agent
Evaluates predefined risk indicators and assigns a risk level.

### 4. Recommendation Agent
Combines structured agent findings and produces an explainable recommendation.

## Supervisor Workflow

1. Receives an onboarding case.
2. Initializes workflow state.
3. Executes specialised agents sequentially.
4. Collects typed agent results.
5. Retries failed agent execution once.
6. Passes findings to the Recommendation Agent.
7. Generates the final recommendation.
8. Records execution trace and workflow status.

## Autonomy Modes

**HUMAN_APPROVAL:** The workflow marks every recommendation as requiring human approval.

**EXCEPTION_ONLY:** Non-approval recommendations are flagged for manual review.

Note: This prototype sets workflow flags. It does not implement an actual human approval action or execute banking transactions.

## Getting Started

### Prerequisites
- Node.js
- npm

### Backend

Open a terminal:

    cd backend
    npm install
    PORT=5001 npm run dev

Backend API:

    http://localhost:5001

Health endpoint:

    http://localhost:5001/api/health

### Frontend

Open another terminal from the project root:

    cd frontend
    npm install
    npm run dev

Open the Vite URL shown in the terminal, normally:

    http://localhost:5173

### Run Tests

From the backend directory:

    npm test

The current automated tests cover:
- Approval of a valid onboarding case.
- Rejection of a high-risk onboarding case.
- Human approval mode.
- Retry after temporary agent failure.

### Build Frontend

From the frontend directory:

    npm run build

## Synthetic Data

The project uses synthetic customer onboarding records only. No real customer or banking information should be uploaded or used.

## Engineering Decisions

- TypeScript interfaces define contracts between agents.
- The supervisor controls execution order and workflow state.
- Agent outputs use structured data instead of unstructured text.
- Retry attempts are bounded to prevent infinite execution.
- Execution traces support auditability.
- Recommendations are separate from executable banking actions.
- SQLite is used for a lightweight local prototype.

## AI Implementation and Limitations

The current agents use deterministic, rule-based logic to demonstrate a multi-agent architecture. They are not powered by a live LLM.

The Recommendation Agent consolidates structured outputs from the specialist agents.

This approach makes the prototype predictable and testable. A production implementation could integrate an enterprise LLM with structured output validation and evaluation.

## Security Considerations

- Use synthetic data only.
- Do not commit API keys, passwords, or real customer data.
- Validate incoming API data.
- Keep recommendations separate from real financial actions.
- Production deployment would require authentication, role-based access control, encryption, secure document storage, and audit controls.

## Production Improvements

Potential future improvements include:
- Enterprise LLM integration.
- PostgreSQL for production persistence.
- Authentication and role-based access control.
- Secure document upload and extraction.
- Human approval interface and audit history.
- Monitoring, evaluation, and agent observability.
- More advanced workflow orchestration.

## Project Structure

    onboarding-case-reviewer/
    ├── backend/
    │   ├── src/
    │   │   ├── agents/
    │   │   ├── orchestrator/
    │   │   ├── routes/
    │   │   ├── services/
    │   │   ├── database/
    │   │   └── types/
    │   ├── tests/
    │   └── data/
    ├── frontend/
    │   └── src/
    │       ├── app/
    │       ├── pages/
    │       ├── services/
    │       ├── styles/
    │       └── types/
    ├── .env.example
    └── README.md

## AI Development Tools

AI-assisted development tools were used during implementation. The developer reviewed and adapted the generated code, tested the workflow, and made implementation decisions.

