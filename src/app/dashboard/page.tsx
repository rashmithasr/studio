'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  getActiveCandidates,
  getStudent,
  castVote as apiCastVote,
  getElectionSettings,
} from '@/lib/data';
import type { Candidate, User, Election } from '@/lib/types';
import CandidateCard from '@/components/app/CandidateCard';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info, CheckCircle, Clock, Vote } from 'lucide-react';
import Logo from '@/components/app/Logo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { format } from 'date-fns';

export default function StudentDashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [student, setStudent] = useState<User | null>(null);
  const [electionSettings, setElectionSettings] = useState<Election | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [candidatesData, studentData, settingsData] = await Promise.all([
          getActiveCandidates(),
          getStudent('bca2501'), // Mock student ID
          getElectionSettings(),
        ]);
        setCandidates(candidatesData);
        setStudent(studentData || null);
        setElectionSettings(settingsData);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load election data.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [toast]);
  
  const now = new Date();
  const isVotingActive = electionSettings ? now >= electionSettings.start_date && now <= electionSettings.end_date : false;

  const handleVoteClick = (candidate: Candidate) => {
    if (student?.has_voted) {
      toast({
        title: 'Already Voted',
        description: 'You can only vote once per election.',
        variant: 'destructive',
      });
      return;
    }
    setSelectedCandidate(candidate);
  };

  const handleConfirmVote = async () => {
    if (!selectedCandidate || !student) return;

    const result = await apiCastVote(student.student_id, selectedCandidate.id);

    if (result.success) {
      setStudent({ ...student, has_voted: true });
      toast({
        title: 'Vote Cast Successfully!',
        description: `You have voted for ${selectedCandidate.name}.`,
      });
    } else {
      toast({
        title: 'Voting Failed',
        description: 'There was an error casting your vote. Please try again.',
        variant: 'destructive',
      });
    }
    setSelectedCandidate(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[224px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    
    if (student?.has_voted) {
      return (
        <Alert className="max-w-md mx-auto" variant="default">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Thank You for Voting!</AlertTitle>
          <AlertDescription>
            You have successfully cast your vote in this election. Your voice has been heard.
          </AlertDescription>
        </Alert>
      );
    }
    
    if (!isVotingActive && electionSettings) {
        const message = now < electionSettings.start_date ? 
            `Voting will begin on ${format(electionSettings.start_date, "PPP p")}.` :
            `Voting has ended on ${format(electionSettings.end_date, "PPP p")}.`;

        return (
            <Alert className="max-w-md mx-auto" variant="default">
                <Clock className="h-4 w-4" />
                <AlertTitle>Voting Period Not Active</AlertTitle>
                <AlertDescription>
                    {message}
                </AlertDescription>
            </Alert>
        )
    }

    if (candidates.length === 0) {
      return (
        <Alert className="max-w-md mx-auto">
          <Info className="h-4 w-4" />
          <AlertTitle>No Active Candidates</AlertTitle>
          <AlertDescription>
            There are currently no active candidates for this election. Please check back later.
          </AlertDescription>
        </Alert>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onVote={handleVoteClick}
            hasVoted={student?.has_voted ?? false}
            isVotingActive={isVotingActive}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-muted-foreground hidden sm:inline">{student?.name}</span>
                        <Avatar>
                            <AvatarFallback>{student?.name?.charAt(0) || 'S'}</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">{electionSettings?.title}</h2>
                <p className="text-muted-foreground mt-2">
                    { isVotingActive ? 'Select a candidate and cast your vote.' : 'The voting period is currently not active.'}
                </p>
                 {electionSettings && <p className="text-sm text-accent mt-1">Voting ends: {format(electionSettings.end_date, "PPP p")}</p>}
            </div>
            {renderContent()}
        </main>
      </div>

      <AlertDialog
        open={!!selectedCandidate}
        onOpenChange={() => setSelectedCandidate(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Vote</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to vote for{' '}
              <span className="font-semibold text-foreground">
                {selectedCandidate?.name}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmVote}>
              Confirm Vote
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
