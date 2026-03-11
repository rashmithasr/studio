'use server';

import {
  getCandidates,
  getElectionSettings,
  getTotalRegisteredVoters,
  getPositions,
} from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Users, Vote, CheckSquare, Clock, Crown } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { AutoRefresher } from '@/components/app/AutoRefresher';
import type { Candidate, Position } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface Winner extends Candidate {
  isTie: boolean;
}

export default async function AdminDashboardPage() {
  const [candidates, settings, totalRegisteredVoters, positions] =
    await Promise.all([
      getCandidates(),
      getElectionSettings(),
      getTotalRegisteredVoters(),
      getPositions(),
    ]);

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
  const participationRate =
    totalRegisteredVoters > 0
      ? ((totalVotes / totalRegisteredVoters) * 100).toFixed(1)
      : 0;

  const now = new Date();
  const electionStatus =
    now < settings.start_date
      ? 'Upcoming'
      : now > settings.end_date
      ? 'Finished'
      : 'Active';

  const timeRemaining =
    electionStatus === 'Active'
      ? `${formatDistanceToNow(settings.end_date)} remaining`
      : electionStatus === 'Upcoming'
      ? `Starts in ${formatDistanceToNow(settings.start_date)}`
      : 'Ended';

  const stats = [
    {
      title: 'Total Votes Cast',
      value: totalVotes.toLocaleString(),
      icon: Vote,
      description: 'Total votes across all candidates',
    },
    {
      title: 'Voter Participation',
      value: `${participationRate}%`,
      icon: CheckSquare,
      description: `Of ${totalRegisteredVoters} registered voters`,
    },
    {
      title: 'Total Candidates',
      value: candidates.length,
      icon: Users,
      description: 'Candidates running in the election',
    },
    {
      title: 'Election Status',
      value: electionStatus,
      icon: Clock,
      description: timeRemaining,
    },
  ];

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
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">{settings.title}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Election Leaders</CardTitle>
          <CardDescription>
            The candidates currently in the lead for each position.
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
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This is where quick actions or recent activity could be displayed.
            For example, a log of recent votes or admin changes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
