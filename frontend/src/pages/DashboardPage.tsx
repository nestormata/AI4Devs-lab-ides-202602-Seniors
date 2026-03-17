import React from 'react';
import CandidateList from '../components/CandidateList';
import { Candidate } from '../types/candidate';

interface DashboardPageProps {
  onAddCandidate: () => void;
  candidates: Candidate[];
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onViewDetail: (candidateId: number) => void;
  onEditCandidate: (candidateId: number) => void;
}

function DashboardPage({
  onAddCandidate,
  candidates,
  isLoading,
  errorMessage,
  onRetry,
  onViewDetail,
  onEditCandidate,
}: DashboardPageProps) {
  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">LTI ATS</p>
          <h1>Recruiter dashboard</h1>
          <p className="page-copy">
            Review existing candidates, inspect their details, and edit their
            information from a single dashboard.
          </p>
        </div>
        <button type="button" onClick={onAddCandidate}>
          Add candidate
        </button>
      </div>

      {isLoading ? <p className="page-copy">Loading candidates...</p> : null}

      {errorMessage ? (
        <div className="form-message form-message-error" role="alert">
          <p>{errorMessage}</p>
          <button type="button" className="secondary-button" onClick={onRetry}>
            Retry
          </button>
        </div>
      ) : null}

      {!isLoading && !errorMessage && candidates.length === 0 ? (
        <div className="empty-state">
          <h2>No candidates have been added yet.</h2>
          <p className="page-copy">
            Start by creating the first candidate record for the ATS.
          </p>
        </div>
      ) : null}

      {!isLoading && !errorMessage && candidates.length > 0 ? (
        <CandidateList
          candidates={candidates}
          onViewDetail={onViewDetail}
          onEditCandidate={onEditCandidate}
        />
      ) : null}
    </section>
  );
}

export default DashboardPage;
