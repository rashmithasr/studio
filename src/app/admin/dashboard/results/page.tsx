import { getCandidates } from '@/lib/data';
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

export default async function ResultsPage() {
  const candidates = await getCandidates();

  return (
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Election Results
        </h1>
        <p className="text-muted-foreground">
          View the list of candidates participating in the election.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Candidate List</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
           <div className="max-h-96 overflow-auto">
              <Table>
                  <TableHeader className="sticky top-0 bg-card">
                      <TableRow>
                          <TableHead>Candidate</TableHead>
                          <TableHead>Position</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {candidates.sort((a,b) => a.name.localeCompare(b.name)).map(c => (
                          <TableRow key={c.id}>
                              <TableCell className="font-medium">{c.name}</TableCell>
                              <TableCell>{c.position}</TableCell>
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
