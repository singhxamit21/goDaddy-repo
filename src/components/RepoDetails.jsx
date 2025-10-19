import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { githubApi } from "../api/github";
import useApi from "../hooks/useApi";
import ErrorModal from "./common/ErrorModal";
import Loading from "./common/Loading";
import {
  NO_DESP_AVAILABLE,
  REPO_NOT_FOUND,
  SOMETHING_WENT_WRONG,
} from "./common/constants";

export default function RepoDetails() {
  const { repoName } = useParams();
  const navigate = useNavigate();
  const [repo, setRepo] = useState(null);
  const [error, setError] = useState(null);

  const loading = useApi(
    githubApi.getRepoDetails,
    setRepo,
    (errMsg) => setError(errMsg || SOMETHING_WENT_WRONG),
    repoName
  );

  if (loading) return <Loading />;

  if (error)
    return (
      <ErrorModal
        show
        onHide={() => {
          setError(null);
          navigate("/");
        }}
        message={error}
      />
    );

  if (!repo)
    return (
      <p className="empty-text" style={{ textAlign: "center", marginTop: "3rem" }}>
        {REPO_NOT_FOUND}
      </p>
    );

  const stats = [
    { label: "Forks", value: repo.forks_count ?? 0 },
    { label: "Open Issues", value: repo.open_issues_count ?? 0 },
    { label: "Watchers", value: repo.watchers_count ?? 0 },
  ];

  return (
    <div className="details-container">
      <button
        className="floating-back-button"
        onClick={() => navigate("/")}
        title="Back to list"
        aria-label="Go back"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M10 12L6 8L10 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="details-card">
        <header className="details-header">
          <h1 className="details-title">{repo.full_name}</h1>
          <p className="details-description">
            {repo.description || NO_DESP_AVAILABLE}
          </p>
        </header>

        <section className="stats-grid">
          {stats.map(({ label, value }) => (
            <div key={label} className="stat-card">
              <div className="stat-label">{label}</div>
              <div className="stat-value">{value}</div>
            </div>
          ))}
        </section>

        <ul className="info-list">
          <li className="info-item">
            <span className="info-label">Repository Link:</span>
            <span className="info-value">
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                {repo.html_url}
              </a>
            </span>
          </li>
          <li className="info-item">
            <span className="info-label">Language:</span>
            <span className="info-value">
              {repo.language ? (
                <span className="language-badge">{repo.language}</span>
              ) : (
                "N/A"
              )}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
