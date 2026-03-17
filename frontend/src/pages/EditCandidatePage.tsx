import React from 'react';
import CandidateForm from '../components/CandidateForm';
import { Candidate } from '../types/candidate';

interface EditCandidatePageProps {
  candidate: Candidate;
  onBack: () => void;
  onSuccess: (candidate: Candidate) => void;
}

function EditCandidatePage({
  candidate,
  onBack,
  onSuccess,
}: EditCandidatePageProps) {
  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Candidate management</p>
          <h1>Edit candidate</h1>
          <p className="page-copy">
            Update the candidate information while preserving the same validation
            rules used during creation.
          </p>
        </div>
        <button type="button" className="secondary-button" onClick={onBack}>
          Back to detail
        </button>
      </div>

      <CandidateForm mode="edit" initialCandidate={candidate} onSuccess={onSuccess} />
    </section>
  );
}

export default EditCandidatePage;
