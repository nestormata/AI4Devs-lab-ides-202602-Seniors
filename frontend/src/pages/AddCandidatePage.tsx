import React from 'react';
import CandidateForm from '../components/CandidateForm';
import { Candidate } from '../types/candidate';

interface AddCandidatePageProps {
  onBack: () => void;
  onCandidateCreated: (candidate: Candidate) => void;
}

function AddCandidatePage({
  onBack,
  onCandidateCreated,
}: AddCandidatePageProps) {
  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Manual intake</p>
          <h1>Add candidate</h1>
          <p className="page-copy">
            Complete the required fields and optionally attach a CV in PDF or
            DOCX format.
          </p>
        </div>
        <button type="button" className="secondary-button" onClick={onBack}>
          Back to dashboard
        </button>
      </div>

      <CandidateForm onSuccess={onCandidateCreated} />
    </section>
  );
}

export default AddCandidatePage;
