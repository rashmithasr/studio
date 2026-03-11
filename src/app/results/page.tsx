import Link from 'next/link';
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
import Logo from '@/components/app/Logo';
import { Button } from '@/components/ui/button';

interface Winner extends Candidate {
  isTie: boolean;
}

export default async function LiveResultsPage() {
  const [candidates, positions, settings] = await Promise.all([
    getCandidates(),
    getPositions(),
    getElectionSettings(),
  ]);
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  const now = new Date();
  const isFinished = now > settings.end_date;
  const cardTitle = isFinished ? "Election Winners" : "Current Election Leaders";
  const cardDescription = isFinished 
    ? "The final results of the election are in." 
    : "The candidates currently in the lead for each position. Results update automatically.";

  const winnersByPosition: Record<string, Winner[]> = {};

  for (const position of positions) {
    const candidatesForPosition = candidates.filter(
      (c) => c.position === position.title
    );

    if (candidatesForPosition.length > 0) {
      const maxVotes = Math.max(...candidatesForPosition.map((c) => c.votes));

      if (maxVotes > 0) {
        const winners = candidatesForPosition.filter(
          (c) => c.votes === maxVotes
        );

        winnersByPosition[position.title] = winners.map((winner) => ({
          ...winner,
          isTie: winners.length > 1,
        }));
      } else {
        winnersByPosition[position.title] = [];
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
        <AutoRefresher interval={5000} />
        <header className="bg-card border-b sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <Button asChild variant="secondary">
                        <Link href="/dashboard">Back to Dashboard</Link>
                    </Button>
                </div>
            </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight">
                Live Election Results
                </h1>
                <p className="text-muted-foreground mt-2">
                Total votes cast so far: {totalVotes}
                </p>
            </div>

            <div className="space-y-8">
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
                                    {winner.isTie && (
                                        <Badge variant="secondary">Tie</Badge>
                                    )}
                                    </div>
                                    <span className="font-bold text-lg">
                                    {winner.votes.toLocaleString()} votes
                                    </span>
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
                            </TableRow>
                            </TableHeader>
                            <TableBody>
                            {candidates
                                .sort((a, b) => b.votes - a.votes)
                                .map((c) => (
                                <TableRow key={c.id}>
                                    <TableCell className="font-medium">{c.name}</TableCell>
                                    <TableCell>{c.position}</TableCell>
                                    <TableCell className="text-right font-semibold">
                                    {c.votes}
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
        </main>
    </div>
  );
}
