'use client';

import { useState } from 'react';
import { generateElectionReport } from '@/ai/flows/generate-election-report-flow';
import {
  getCandidates,
  getElectionSettings,
  getTotalRegisteredVoters,
  getVotedStudentCount,
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2 } from 'lucide-react';
import React from 'react';

export default function ReportPage() {
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setReport(null);
    try {
      const [
        candidates,
        settings,
        totalRegisteredVoters,
        studentsWhoVoted,
      ] = await Promise.all([
        getCandidates(),
        getElectionSettings(),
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

      const input = {
        electionTitle: settings.title,
        totalRegisteredVoters,
        totalVotesCast,
        participationRate,
        candidates: candidates.map((c) => ({
          name: c.name,
          position: c.position,
          voteCount: c.votes,
        })),
        votingTrendsSummary:
          'Voting activity was highest during midday hours. A significant portion of votes were cast on the first and last days of the election period.',
        anomalies: [
          'Unusual voting pattern detected from a small cluster of IP addresses, but was determined to be a campus computer lab. No major security concerns.',
        ],
        startDate: settings.start_date.toISOString(),
        endDate: settings.end_date.toISOString(),
      };

      const result = await generateElectionReport(input);
      setReport(result.reportContent);
      toast({
        title: 'Report Generated',
        description: 'The election summary report is ready.',
      });
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast({
        title: 'Error',
        description: 'Could not generate the election report.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Automated Election Report
        </h1>
        <p className="text-muted-foreground">
          Use AI to generate a comprehensive summary of the election results.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Report</CardTitle>
          <CardDescription>
            Click the button below to process the current election data and create
            a formatted report.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerateReport} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Bot className="mr-2 h-4 w-4" />
            )}
            {isLoading ? 'Generating...' : 'Generate AI Report'}
          </Button>
        </CardContent>
      </Card>

      {(isLoading || report) && (
        <Card>
          <CardHeader>
            <CardTitle>Election Report</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {report && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{
                  __html: report.replace(/\n/g, '<br />'),
                }}
              />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
