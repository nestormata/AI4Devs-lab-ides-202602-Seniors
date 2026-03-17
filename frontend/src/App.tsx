import React from 'react';
import './App.css';
import AddCandidatePage from './pages/AddCandidatePage';
import CandidateDetailPage from './pages/CandidateDetailPage';
import DashboardPage from './pages/DashboardPage';
import EditCandidatePage from './pages/EditCandidatePage';
import {
  getCandidateDetail,
  listCandidates,
} from './services/candidateService';
import { Candidate } from './types/candidate';

type AppView =
  | { name: 'dashboard' }
  | { name: 'addCandidate' }
  | { name: 'candidateDetail'; candidateId: number }
  | { name: 'editCandidate'; candidateId: number };

function App() {
  const [currentView, setCurrentView] = React.useState<AppView>({
    name: 'dashboard',
  });
  const [candidates, setCandidates] = React.useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = React.useState<Candidate | null>(
    null,
  );
  const [isDashboardLoading, setIsDashboardLoading] = React.useState(true);
  const [dashboardError, setDashboardError] = React.useState<string | null>(null);
  const [isCandidateLoading, setIsCandidateLoading] = React.useState(false);
  const [candidateError, setCandidateError] = React.useState<string | null>(null);
  const [candidateSuccessMessage, setCandidateSuccessMessage] = React.useState<
    string | null
  >(null);

  const loadCandidates = React.useCallback(async () => {
    setIsDashboardLoading(true);
    setDashboardError(null);

    try {
      const nextCandidates = await listCandidates();
      setCandidates(nextCandidates);
    } catch (error) {
      setDashboardError('Unable to load candidates.');
    } finally {
      setIsDashboardLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadCandidates();
  }, [loadCandidates]);

  const openCandidate = React.useCallback(async (candidateId: number) => {
    setIsCandidateLoading(true);
    setCandidateError(null);

    try {
      const candidate = await getCandidateDetail(candidateId);
      setSelectedCandidate(candidate);
      setCandidateSuccessMessage(null);
      setCurrentView({ name: 'candidateDetail', candidateId });
    } catch (error) {
      setCandidateError('Unable to load candidate detail.');
    } finally {
      setIsCandidateLoading(false);
    }
  }, []);

  const openCandidateForEdit = React.useCallback(async (candidateId: number) => {
    setIsCandidateLoading(true);
    setCandidateError(null);

    try {
      const candidate = await getCandidateDetail(candidateId);
      setSelectedCandidate(candidate);
      setCandidateSuccessMessage(null);
      setCurrentView({ name: 'editCandidate', candidateId });
    } catch (error) {
      setCandidateError('Unable to load candidate detail.');
    } finally {
      setIsCandidateLoading(false);
    }
  }, []);

  const handleCandidateUpdated = React.useCallback(
    (updatedCandidate: Candidate) => {
      setSelectedCandidate(updatedCandidate);
      setCandidates((currentCandidates) =>
        currentCandidates.map((candidate) =>
          candidate.id === updatedCandidate.id ? updatedCandidate : candidate,
        ),
      );
      setCandidateSuccessMessage('Candidate updated successfully.');
      setCurrentView({ name: 'candidateDetail', candidateId: updatedCandidate.id });
      void loadCandidates();
    },
    [loadCandidates],
  );

  return (
    <div className="App">
      <main className="app-shell">
        {currentView.name === 'dashboard' ? (
          <DashboardPage
            onAddCandidate={() => setCurrentView({ name: 'addCandidate' })}
            candidates={candidates}
            isLoading={isDashboardLoading}
            errorMessage={dashboardError}
            onRetry={() => {
              void loadCandidates();
            }}
            onViewDetail={(candidateId) => {
              void openCandidate(candidateId);
            }}
            onEditCandidate={(candidateId) => {
              void openCandidateForEdit(candidateId);
            }}
          />
        ) : null}

        {currentView.name === 'addCandidate' ? (
          <AddCandidatePage
            onBack={() => setCurrentView({ name: 'dashboard' })}
            onCandidateCreated={(candidate) => {
              setCandidates((currentCandidates) => [candidate, ...currentCandidates]);
              setCurrentView({ name: 'dashboard' });
              void loadCandidates();
            }}
          />
        ) : null}

        {currentView.name === 'candidateDetail' ? (
          selectedCandidate ? (
            <CandidateDetailPage
              candidate={selectedCandidate}
              onBack={() => setCurrentView({ name: 'dashboard' })}
              onEdit={() =>
                setCurrentView({
                  name: 'editCandidate',
                  candidateId: selectedCandidate.id,
                })
              }
              successMessage={candidateSuccessMessage}
            />
          ) : (
            <section className="page-card">
              <h1>Candidate detail</h1>
              <p className="page-copy">
                {isCandidateLoading
                  ? 'Loading candidate detail...'
                  : candidateError ?? 'Candidate detail is unavailable.'}
              </p>
              <button
                type="button"
                className="secondary-button"
                onClick={() => setCurrentView({ name: 'dashboard' })}
              >
                Back to dashboard
              </button>
            </section>
          )
        ) : null}

        {currentView.name === 'editCandidate' ? (
          selectedCandidate ? (
            <EditCandidatePage
              candidate={selectedCandidate}
              onBack={() =>
                setCurrentView({
                  name: 'candidateDetail',
                  candidateId: selectedCandidate.id,
                })
              }
              onSuccess={handleCandidateUpdated}
            />
          ) : (
            <section className="page-card">
              <h1>Edit candidate</h1>
              <p className="page-copy">
                {isCandidateLoading
                  ? 'Loading candidate detail...'
                  : candidateError ?? 'Candidate detail is unavailable.'}
              </p>
              <button
                type="button"
                className="secondary-button"
                onClick={() => setCurrentView({ name: 'dashboard' })}
              >
                Back to dashboard
              </button>
            </section>
          )
        ) : null}
      </main>
    </div>
  );
}

export default App;
