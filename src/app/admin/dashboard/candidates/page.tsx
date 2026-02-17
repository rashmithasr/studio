import { getCandidates, getPositions } from '@/lib/data';
import CandidateClientPage from './CandidateClientPage';

export default async function CandidatesPage() {
  const initialCandidates = await getCandidates();
  const positions = await getPositions();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Candidate Management
        </h1>
        <p className="text-muted-foreground">
          Add, edit, or remove candidates for the election.
        </p>
      </div>
      <CandidateClientPage
        initialCandidates={initialCandidates}
        positions={positions}
      />
    </div>
  );
}
