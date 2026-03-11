import { getCandidates, getPositions } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AutoRefresher } from '@/components/app/AutoRefresher';
import type { Candidate } from '@/lib/types';
import Image from 'next/image';
import { Crown } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/app/Logo';

interface Winner extends Candidate {
    isTie: boolean;
}

export default async function LiveResultsPage() {
  const candidates = await getCandidates();
  const positions = await getPositions();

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

        winnersByPosition[position.title] = winners.map(winner => ({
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
                Results are updated in real-time. Here are the current leaders.
                </p>
            </div>

            <div className="space-y-8">
                {positions.map((position) => (
                    <div key={position.id}>
                        <h2 className="text-2xl font-bold tracking-tight mb-4">{position.title}</h2>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {winnersByPosition[position.title] && winnersByPosition[position.title].length > 0 ? (
                                winnersByPosition[position.title].map((winner) => (
                                <Card key={winner.id} className="relative overflow-hidden border-2 border-yellow-500 shadow-lg">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-lg font-medium">{winner.name}</CardTitle>
                                        <Crown className="h-6 w-6 text-yellow-500" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="relative h-56 w-full mb-4">
                                            <Image
                                                src={winner.photo_url}
                                                alt={`Photo of ${winner.name}`}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover rounded-md"
                                                data-ai-hint="person portrait"
                                            />
                                        </div>
                                        <div className="text-2xl font-bold">{winner.votes.toLocaleString()} Votes</div>
                                        <p className="text-xs text-muted-foreground">
                                            {winner.isTie ? "Tied for the lead" : "Current Leader"}
                                        </p>
                                    </CardContent>
                                </Card>
                                ))
                            ) : (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-lg font-medium">No Votes Yet</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">No votes have been cast for this position yet.</p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    </div>
  );
}
