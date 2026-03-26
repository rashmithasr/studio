'use server';

import {
  getCandidates,
  getElectionSettings,
  getPositions,
  getTotalRegisteredVoters,
  getVotedStudentCount,
} from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Clock, Users, CheckSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { AutoRefresher } from '@/components/app/AutoRefresher';
import type { Candidate, Position } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Crown } from 'lucide-react';

interface StandingCandidate extends Candidate {
  percentage: number;
}

export default async function AdminDashboardPage() {
  const [
    candidates,
    settings,
    positions,
    totalRegisteredVoters,
    studentsWhoVoted,
  ] = await Promise.all([
    getCandidates(),
    getElectionSettings(),
    getPositions(),
    getTotalRegisteredVoters(),
    getVotedStudentCount(),
  ]);

  const totalVotesCast = candidates.reduce((sum, c) => sum + c.votes, 0);
  const participationRate =
    totalRegisteredVoters > 0
      ? parseFloat(
          ((studentsWhoVoted / totalRegisteredVoters) * 100).toFixed(1)
        )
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
      title: 'Election Status',
      value: electionStatus,
      icon: Clock,
      description: timeRemaining,
    },
    {
      title: 'Total Votes Cast',
      value: totalVotesCast.toLocaleString(),
      icon: CheckSquare,
      description: 'Total votes across all positions',
    },
    {
      title: 'Voter Participation',
      value: `${participationRate}%`,
      icon: Users,
      description: `${studentsWhoVoted.toLocaleString()} of ${totalRegisteredVoters.toLocaleString()} students voted.`,
    },
  ];

  const standingsByPosition: Record<string, StandingCandidate[]> = {};

  for (const position of positions) {
    const candidatesForPosition = candidates.filter(
      (c) => c.position === position.title
    );

    if (candidatesForPosition.length > 0) {
      const totalVotesForPosition = candidatesForPosition.reduce(
        (sum, c) => sum + c.votes,
        0
      );

      standingsByPosition[position.title] = candidatesForPosition
        .map((candidate) => ({
          ...candidate,
          percentage:
            totalVotesForPosition > 0
              ? parseFloat(
                  ((candidate.votes / totalVotesForPosition) * 100).toFixed(1)
                )
              : 0,
        }))
        .sort((a, b) => {
          if (b.votes !== a.votes) {
            return b.votes - a.votes;
          }
          const timeA = a.lastVoteAt ? new Date(a.lastVoteAt).getTime() : 0;
          const timeB = b.lastVoteAt ? new Date(b.lastVoteAt).getTime() : 0;
          return timeA - timeB;
        });
    }
  }

  return (
    <div className="space-y-8">
      <AutoRefresher interval={3000} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          An overview of the {settings.title}. View voter participation, total votes, and current standings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
          <CardTitle>Election Standings</CardTitle>
          <CardDescription>
            Live vote counts and percentages for each candidate, by position.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {positions.map((position) => {
            const standings = standingsByPosition[position.title] || [];
            
            return (
              <div key={position.id}>
                <h3 className="font-semibold">{position.title}</h3>
                <Separator className="my-2" />
                <div className="space-y-3">
                  {standings.length > 0 ? (
                    standings.map((candidate, index) => {
                      const isWinner = index === 0 && candidate.votes > 0;
                      return (
                        <div
                          key={candidate.id}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                             <div className="w-6 text-center">
                                {isWinner ? (
                                  <Crown className="h-5 w-5 text-yellow-500" />
                                ) : (
                                  <span className="text-sm font-bold text-muted-foreground">{index + 1}</span>
                                )}
                            </div>
                            <span className="font-medium">{candidate.name}</span>
                          </div>
                          <div className="text-right">
                             <span className="font-bold text-lg">
                                {candidate.votes.toLocaleString()} votes
                              </span>
                              <span className="text-sm text-muted-foreground ml-2">
                                ({candidate.percentage}%)
                              </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No candidates for this position.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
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
