import { getCandidates, getPositions } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AutoRefresher } from '@/components/app/AutoRefresher';
import ResultsCharts from '@/components/app/ResultsCharts';

export default async function ResultsPage() {
  const candidates = await getCandidates();
  const positions = await getPositions();
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Live Election Results
        </h1>
        <p className="text-muted-foreground">
          Vote counts are updated automatically in real-time. Total votes cast so far: {totalVotes}
        </p>
      </div>

      <ResultsCharts candidates={candidates} positions={positions} />

      <Card>
        <CardHeader>
          <CardTitle>Detailed Results</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
           <div className="max-h-96 overflow-auto">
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
                              <TableCell className="text-right font-semibold">{c.votes}</TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
