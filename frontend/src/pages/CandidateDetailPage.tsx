import React from 'react';
import { Candidate } from '../types/candidate';

interface CandidateDetailPageProps {
  candidate: Candidate;
  onBack: () => void;
  onEdit: () => void;
  successMessage?: string | null;
}

function CandidateDetailPage({
  candidate,
  onBack,
  onEdit,
  successMessage = null,
}: CandidateDetailPageProps) {
  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Candidate profile</p>
          <h1>Candidate detail</h1>
          <p className="page-copy">
            Review the candidate information currently stored in the ATS.
          </p>
        </div>
        <div className="page-header-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            Back to dashboard
          </button>
          <button type="button" onClick={onEdit}>
            Edit candidate
          </button>
        </div>
      </div>

      {successMessage ? (
        <div className="form-message form-message-success" role="status">
          {successMessage}
        </div>
      ) : null}

      <dl className="candidate-detail-grid">
        <div>
          <dt>Full name</dt>
          <dd>
            {candidate.firstName} {candidate.lastName}
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{candidate.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{candidate.phone || 'Not provided'}</dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>{candidate.address || 'Not provided'}</dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>{candidate.education || 'Not provided'}</dd>
        </div>
        <div>
          <dt>Experience</dt>
          <dd>{candidate.experience || 'Not provided'}</dd>
        </div>
      </dl>
    </section>
  );
}

export default CandidateDetailPage;
