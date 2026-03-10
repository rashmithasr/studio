import { getCandidates, getPositions } from '@/lib/data';
import ResultsCharts from '@/components/app/ResultsCharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Award } from 'lucide-react';
import { AutoRefresher } from '@/components/app/AutoRefresher';

export default async function ResultsPage() {
  const candidates = await getCandidates();
  const positions = await getPositions();

  const getWinnersByPosition = () => {
    const winners: { [key: string]: string[] } = {};
    positions.forEach((pos) => {
      const candidatesForPosition = candidates
        .filter((c) => c.position === pos.title)
        .sort((a, b) => b.votes - a.votes);
      
      if (candidatesForPosition.length > 0) {
        const maxVotes = candidatesForPosition[0].votes;
        winners[pos.title] = candidatesForPosition
          .filter(c => c.votes === maxVotes && maxVotes > 0)
          .map(c => c.name);
      }
    });
    return winners;
  };

  const winners = getWinnersByPosition();

  return (
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Election Results
        </h1>
        <p className="text-muted-foreground">
          View real-time vote counts and results analysis.
        </p>
      </div>

      <ResultsCharts candidates={candidates} positions={positions} />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Winners by Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(winners).map(([position, names]) => (
                <div key={position}>
                  <h3 className="font-semibold">{position}</h3>
                  {names.length > 0 ? (
                     <div className="flex items-center gap-2 mt-1 text-primary">
                        <Award className="h-5 w-5"/>
                        <span className="font-medium">{names.join(' & ')} {names.length > 1 ? '(Tie)' : ''}</span>
                     </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No winner yet.</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Full Vote Tally</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="max-h-80 overflow-auto">
                <Table>
                    <TableHeader className="sticky top-0 bg-card">
                        <TableRow>
                            <TableHead>Candidate</TableHead>
                            <TableHead>Position</TableHead>
                            <TableHead className="text-right">Votes</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {candidates.sort((a,b) => b.votes - a.votes).map(c => (
                            <TableRow key={c.id}>
                                <TableCell className="font-medium">{c.name}</TableCell>
                                <TableCell>{c.position}</TableCell>
                                <TableCell className="text-right font-mono">{c.votes}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
