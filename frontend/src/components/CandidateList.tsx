import React from 'react';
import { Candidate } from '../types/candidate';

interface CandidateListProps {
  candidates: Candidate[];
  onViewDetail: (candidateId: number) => void;
  onEditCandidate: (candidateId: number) => void;
}

function CandidateList({
  candidates,
  onViewDetail,
  onEditCandidate,
}: CandidateListProps) {
  return (
    <div className="candidate-list">
      {candidates.map((candidate) => (
        <article key={candidate.id} className="candidate-list-item">
          <div>
            <h2>
              {candidate.firstName} {candidate.lastName}
            </h2>
            <p>{candidate.email}</p>
            {candidate.phone ? <p>{candidate.phone}</p> : null}
          </div>
          <div className="candidate-list-actions">
            <button type="button" className="secondary-button" onClick={() => onViewDetail(candidate.id)}>
              View details
            </button>
            <button type="button" onClick={() => onEditCandidate(candidate.id)}>
              Edit candidate
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default CandidateList;
