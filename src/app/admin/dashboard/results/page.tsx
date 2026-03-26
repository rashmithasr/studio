import { getCandidates, getPositions, getElectionSettings } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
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
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Crown } from 'lucide-react';
import type { Candidate } from '@/lib/types';

export default async function ResultsPage() {
  const [candidates, positions, settings] = await Promise.all([
    getCandidates(),
    getPositions(),
    getElectionSettings(),
  ]);
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  const now = new Date();
  const isFinished = now > settings.end_date;
  const cardTitle = isFinished ? "Final Election Winners" : "Current Election Leaders";
  const cardDescription = isFinished 
    ? "The final results of the election." 
    : "The candidates currently in the lead for each position. This page automatically refreshes.";

  const winnersByPosition: Record<string, Candidate[]> = {};
  const percentagesByPosition: Record<string, Record<string, number>> = {};

  for (const position of positions) {
    const candidatesForPosition = candidates.filter(
      (c) => c.position === position.title
    );
    
    const totalVotesForPosition = candidatesForPosition.reduce((sum, c) => sum + c.votes, 0);

    if (candidatesForPosition.length > 0) {
      percentagesByPosition[position.title] = {};
      candidatesForPosition.forEach(candidate => {
        const percentage = totalVotesForPosition > 0
          ? parseFloat(((candidate.votes / totalVotesForPosition) * 100).toFixed(1))
          : 0;
        percentagesByPosition[position.title][candidate.id] = percentage;
      });

      const maxVotes = Math.max(...candidatesForPosition.map((c) => c.votes));

      if (maxVotes > 0) {
        let winners = candidatesForPosition.filter(
          (c) => c.votes === maxVotes
        );
        
        if (winners.length > 1) {
            winners.sort((a, b) => {
                const timeA = a.lastVoteAt ? new Date(a.lastVoteAt).getTime() : 0;
                const timeB = b.lastVoteAt ? new Date(b.lastVoteAt).getTime() : 0;
                return timeA - timeB;
            });
            winners = [winners[0]];
        }

        winnersByPosition[position.title] = winners;
      } else {
        winnersByPosition[position.title] = [];
      }
    }
  }

  return (
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Live Election Results
        </h1>
        <p className="text-muted-foreground">
          This private page provides a detailed, real-time view of the election results, automatically refreshing every few seconds. It includes vote counts per candidate, vote distribution by position, and identifies the current leaders and winners. Total votes cast so far: {totalVotes.toLocaleString()}.
        </p>
      </div>

      <ResultsCharts candidates={candidates} positions={positions} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>{cardTitle}</CardTitle>
            <CardDescription>
              {cardDescription}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {positions.map((position) => (
              <div key={position.id}>
                <h3 className="font-semibold">{position.title}</h3>
                <Separator className="my-2" />
                <div className="space-y-2">
                  {winnersByPosition[position.title] &&
                  winnersByPosition[position.title].length > 0 ? (
                    winnersByPosition[position.title].map((winner) => (
                      <div
                        key={winner.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <Crown className="h-5 w-5 text-yellow-500" />
                          <span className="font-medium">{winner.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-2xl">
                            {winner.votes.toLocaleString()} votes
                          </span>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({percentagesByPosition[position.title][winner.id]}%)
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No votes cast for this position yet.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Results</CardTitle>
            <CardDescription>All candidates and their current vote counts.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="max-h-[480px] overflow-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card">
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead className="text-right">Votes</TableHead>
                    <TableHead className="text-right">Percentage</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {candidates
                    .sort((a, b) => b.votes - a.votes)
                    .map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell>{c.position}</TableCell>
                        <TableCell className="text-right text-2xl font-bold">
                          {c.votes.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          {percentagesByPosition[c.position][c.id]}%
                        </TableCell>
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
