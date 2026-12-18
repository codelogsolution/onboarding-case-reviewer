import { useEffect, useState } from "react";
import {
  ShieldCheck,
  FileCheck,
  UserCheck,
  AlertTriangle,
  Play,
  RefreshCw,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  ClipboardList,
} from "lucide-react";
import { getCases, runReview } from "../services/apiClient";
import type {
  OnboardingCase,
  AutonomyMode,
  WorkflowState,
  AgentResult,
} from "../types";
import "../styles/dashboard.css";

function Dashboard() {
  const [cases, setCases] = useState<OnboardingCase[]>([]);
  const [selectedCase, setSelectedCase] = useState("");
  const [mode, setMode] = useState<AutonomyMode>("HUMAN_APPROVAL");
  const [review, setReview] = useState<WorkflowState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCases = async () => {
    try {
      const data = await getCases();
      setCases(data);
      if (data.length > 0 && !selectedCase) {
        setSelectedCase(data[0].id);
      }
      setError("");
    } catch {
      setError(
        "Unable to load cases. Check that the backend is running on port 5001.",
      );
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchCases = async () => {
      try {
        setLoading(true);
        const data = await getCases();

        if (isMounted) {
          setCases(data);
          if (data.length > 0) {
            setSelectedCase(data[0].id);
          }
        }
      } catch {
        if (isMounted) {
          setError("Failed to load onboarding cases.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void fetchCases();

    return () => {
      isMounted = false;
    };
  }, []);

  const currentCase = cases.find((item) => item.id === selectedCase);

  const handleReview = async () => {
    if (!selectedCase) return;
    setLoading(true);
    setReview(null);
    setError("");

    try {
      const result = await runReview(selectedCase, mode);
      setReview(result);
    } catch (err) {
      setError(
        "Review failed. Verify that POST /api/reviews/run is available.",
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const recommendationClass = (value?: string) =>
    value === "APPROVE"
      ? "approved"
      : value === "REJECT"
        ? "rejected"
        : "referred";

  const agentIcon = (name: string) => {
    if (name.toLowerCase().includes("document")) return <FileCheck />;
    if (name.toLowerCase().includes("identity")) return <UserCheck />;
    return <AlertTriangle />;
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck />
          </div>
          <div>
            <h2>
              Onboard<span>IQ</span>
            </h2>
            <p>Multi-Agent Case Reviewer</p>
          </div>
        </div>
        <div className="system-status">
          <span className="status-dot" /> System operational
        </div>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">BANKING OPERATIONS / CASE MANAGEMENT</p>
          <h1>Onboarding Review</h1>
          <p className="subtitle">
            Review synthetic customer cases using specialised AI agents.
          </p>
        </div>
        <button className="secondary-button" onClick={() => void loadCases()}>
          <RefreshCw size={16} /> Refresh cases
        </button>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <section className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon blue">
            <ClipboardList />
          </div>
          <div>
            <p>Total cases</p>
            <h2>{cases.length}</h2>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon green">
            <CheckCircle />
          </div>
          <div>
            <p>Agents configured</p>
            <h2>03</h2>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon orange">
            <Activity />
          </div>
          <div>
            <p>Review status</p>
            <h2>{loading ? "Running" : review ? "Completed" : "Ready"}</h2>
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel case-panel">
          <div className="panel-heading">
            <div>
              <h3>Customer case</h3>
              <p>Select a synthetic onboarding case</p>
            </div>
            <ClipboardList size={20} />
          </div>

          <label className="field-label">SELECT CASE</label>
          <select
            className="case-select"
            value={selectedCase}
            onChange={(event) => {
              setSelectedCase(event.target.value);
              setReview(null);
            }}
          >
            {cases.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} — {item.customerName}
              </option>
            ))}
          </select>

          {currentCase && (
            <div className="customer-details">
              <div className="customer-avatar">
                {currentCase.customerName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <h2>{currentCase.customerName}</h2>
              <p className="case-id">{currentCase.id}</p>
              <div className="detail-list">
                <div>
                  <span>Identity number</span>
                  <strong>{currentCase.identityNumber}</strong>
                </div>
                <div>
                  <span>Address</span>
                  <strong>{currentCase.address}</strong>
                </div>
                <div>
                  <span>Employment</span>
                  <strong>{currentCase.employment}</strong>
                </div>
                <div>
                  <span>Documents provided</span>
                  <strong>{currentCase.documents.length}</strong>
                </div>
                <div>
                  <span>Required documents</span>
                  <strong>{currentCase.requiredDocuments.length}</strong>
                </div>
              </div>

              <h4>Risk indicators</h4>
              {currentCase.riskIndicators.length === 0 ? (
                <p className="safe-indicator">
                  <CheckCircle size={15} /> No risk indicators reported
                </p>
              ) : (
                <div className="risk-tags">
                  {currentCase.riskIndicators.map((risk) => (
                    <span key={risk}>{risk}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mode-section">
            <h3>Autonomy mode</h3>
            <label
              className={`mode-option ${mode === "HUMAN_APPROVAL" ? "selected" : ""}`}
            >
              <input
                type="radio"
                name="mode"
                checked={mode === "HUMAN_APPROVAL"}
                onChange={() => setMode("HUMAN_APPROVAL")}
              />
              <span>
                <strong>Human approval required</strong>
                <small>
                  Human approval is required for every recommendation.
                </small>
              </span>
            </label>
            <label
              className={`mode-option ${mode === "EXCEPTION_ONLY" ? "selected" : ""}`}
            >
              <input
                type="radio"
                name="mode"
                checked={mode === "EXCEPTION_ONLY"}
                onChange={() => setMode("EXCEPTION_ONLY")}
              />
              <span>
                <strong>Human review only on exception</strong>
                <small>Route non-approval outcomes for human review.</small>
              </span>
            </label>
          </div>

          <button
            className="run-button"
            onClick={() => void handleReview()}
            disabled={loading || !currentCase}
          >
            {loading ? (
              <RefreshCw className="spin" size={18} />
            ) : (
              <Play size={18} />
            )}
            {loading ? "Running review..." : "Run onboarding review"}
          </button>
          <p className="demo-note">
            Synthetic data only · No real banking action is performed
          </p>
        </div>

        <div className="results-column">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Agent analysis</h3>
                <p>Specialised agent findings</p>
              </div>
              <Activity size={20} />
            </div>

            {!review ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <ShieldCheck size={30} />
                </div>
                <h3>Awaiting case review</h3>
                <p>Select a case and run the review to see agent findings.</p>
              </div>
            ) : (
              <div className="agent-list">
                {review.agentResults.map((agent: AgentResult, index) => (
                  <div
                    className="agent-item"
                    key={`${agent.agentName}-${index}`}
                  >
                    <div className="agent-icon">
                      {agentIcon(agent.agentName)}
                    </div>
                    <div className="agent-content">
                      <div className="agent-title">
                        <strong>{agent.agentName}</strong>
                        <span
                          className={`agent-status ${agent.status.toLowerCase()}`}
                        >
                          {agent.status}
                        </span>
                      </div>
                      {agent.findings.map((finding, i) => (
                        <p key={i}>{finding}</p>
                      ))}
                      {agent.score !== undefined && (
                        <small>Score: {agent.score}/100</small>
                      )}
                      {agent.riskLevel && (
                        <small>Risk level: {agent.riskLevel}</small>
                      )}
                      <small>
                        <Clock size={12} /> {agent.executionTime} ms
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Execution trace</h3>
                <p>Supervisor workflow activity</p>
              </div>
              <Activity size={20} />
            </div>
            {!review ? (
              <p className="muted-message">Workflow events will appear here.</p>
            ) : (
              <div className="trace-list">
                {review.trace.map((event, index) => (
                  <div className="trace-item" key={index}>
                    <span className="trace-number">{index + 1}</span>
                    <span>{event}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {review && (
            <div
              className={`panel final-panel ${recommendationClass(review.recommendation)}`}
            >
              <div className="panel-heading">
                <div>
                  <h3>Final recommendation</h3>
                  <p>Consolidated agent decision</p>
                </div>
                {review.recommendation === "APPROVE" ? (
                  <CheckCircle />
                ) : (
                  <XCircle />
                )}
              </div>
              <div className="recommendation-label">
                {review.recommendation || "PENDING"}
              </div>
              <p className="explanation">
                {review.explanation || "No explanation provided."}
              </p>
              <div className="review-flags">
                <span>
                  {review.requiresHumanApproval
                    ? "Human approval required"
                    : "Human approval not required"}
                </span>
                <span>
                  {review.requiresManualReview
                    ? "Manual review required"
                    : "No exception review required"}
                </span>
              </div>
              <p className="safety-note">
                This is an advisory recommendation only. No account approval or
                rejection is executed.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer>
        OnboardIQ · Technical screening prototype · Synthetic data only
      </footer>
    </main>
  );
}

export default Dashboard;
