import { useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { githubApi } from "../api/github";
import useApi from "../hooks/useApi";
import ErrorModal from "./common/ErrorModal";
import Loading from "./common/Loading";
import RepoItem from "./RepoItem";
import { NO_REPO_FOUND, SOMETHING_WENT_WRONG } from "./common/constants";

export default function RepoList() {
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(null);

  const loading = useApi(
    githubApi.getOrgRepos,
    setRepos,
    (errMsg) => setError(errMsg || SOMETHING_WENT_WRONG)
  );

  const repoCount = repos.length;

  if (loading) {
    return (
      <div className="content-card">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <>
        <div className="content-card" />
        <ErrorModal show onHide={() => setError(null)} message={error} />
      </>
    );
  }

  if (repoCount === 0) {
    return (
      <div className="content-card">
        <div className="empty-state">
          <svg
            className="empty-icon"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <p className="empty-text">{NO_REPO_FOUND}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="content-card">
        <header className="card-header">
          <h2 className="card-title">
            Repositories{" "}
            <span className="repo-count-badge">{repoCount} total</span>
          </h2>
          <div className="scroll-hint">Scroll to view more</div>
        </header>

        <Virtuoso
          style={{ height: 500 }}
          totalCount={repoCount}
          itemContent={(index) => <RepoItem repo={repos[index]} />}
        />
      </div>

      <ErrorModal
        show={!!error}
        onHide={() => setError(null)}
        message={error}
      />
    </>
  );
}
