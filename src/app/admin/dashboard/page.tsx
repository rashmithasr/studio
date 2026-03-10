import { getCandidates, getElectionSettings, getTotalRegisteredVoters } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Vote, CheckSquare, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { AutoRefresher } from '@/components/app/AutoRefresher';

export default async function AdminDashboardPage() {
  const candidates = await getCandidates();
  const settings = await getElectionSettings();
  const totalRegisteredVoters = await getTotalRegisteredVoters();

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
            <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">
                This is where quick actions or recent activity could be displayed. For example, a log of recent votes or admin changes.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
