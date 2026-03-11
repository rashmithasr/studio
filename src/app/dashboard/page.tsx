'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  getActiveCandidates,
  getStudent,
  getElectionSettings,
  getPositions,
} from '@/lib/data';
import { castVoteAction } from '@/app/actions';
import type { Candidate, User, Election, Position } from '@/lib/types';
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
import { Button } from '@/components/ui/button';

export default function StudentDashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [student, setStudent] = useState<User | null>(null);
  const [electionSettings, setElectionSettings] = useState<Election | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [selectedCandidates, setSelectedCandidates] = useState<Record<string, string>>({});
  const [isConfirming, setIsConfirming] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const studentId = localStorage.getItem('student_id');
        if (!studentId) {
          router.push('/login');
          return;
        }

        const [candidatesData, studentData, settingsData, positionsData] = await Promise.all([
          getActiveCandidates(),
          getStudent(studentId),
          getElectionSettings(),
          getPositions(),
        ]);
        setCandidates(candidatesData);
        setStudent(studentData || null);
        if (!studentData) {
            localStorage.removeItem('student_id');
            router.push('/login');
            return;
        }
        setElectionSettings(settingsData);
        setPositions(positionsData);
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
  }, [toast, router]);
  
  const now = new Date();
  const isVotingActive = electionSettings ? now >= electionSettings.start_date && now <= electionSettings.end_date : false;

  const candidatesByPosition = useMemo(() => {
    if (!candidates) return {};
    return candidates.reduce((acc, candidate) => {
        (acc[candidate.position] = acc[candidate.position] || []).push(candidate);
        return acc;
    }, {} as Record<string, Candidate[]>);
  }, [candidates]);
  
  const handleSelectCandidate = (position: string, candidateId: string) => {
    setSelectedCandidates(prev => ({
        ...prev,
        [position]: candidateId,
    }));
  };
  
  const handleSubmitVotes = () => {
    if (Object.keys(selectedCandidates).length < positions.length) {
        toast({
            title: 'Incomplete Vote',
            description: 'Please select one candidate for each position.',
            variant: 'destructive',
        });
        return;
    }
    setIsConfirming(true);
  };
  
  const handleConfirmVote = async () => {
    if (!student) return;

    const candidateIds = Object.values(selectedCandidates);
    const result = await castVoteAction(student.student_id, candidateIds);

    if (result.success) {
      toast({
        title: 'Voting Successfully',
        description: 'Your votes have been recorded.',
      });
      setStudent(prev => prev ? { ...prev, has_voted: true } : null);
    } else {
      toast({
        title: 'Voting Failed',
        description: result.message || 'There was an error casting your vote. Please try again.',
        variant: 'destructive',
      });
    }
    setIsConfirming(false);
  };


  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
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
            <br />
            <Link href="/results" className="font-semibold text-primary underline-offset-4 hover:underline">
              View live election results
            </Link>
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
      <>
        <div className="space-y-12">
          {positions.map((position) => (
            <div key={position.id}>
              <h3 className="text-2xl font-bold tracking-tight mb-4">{position.title}</h3>
              {candidatesByPosition[position.title] ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {candidatesByPosition[position.title].map((candidate) => (
                    <CandidateCard
                      key={candidate.id}
                      candidate={candidate}
                      isSelected={selectedCandidates[candidate.position] === candidate.id}
                      onSelect={() => handleSelectCandidate(candidate.position, candidate.id)}
                      hasVoted={student?.has_voted ?? false}
                      isVotingActive={isVotingActive}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No candidates for this position.</p>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center">
            <Button size="lg" onClick={handleSubmitVotes} disabled={!isVotingActive || student?.has_voted}>
                <Vote className="mr-2 h-5 w-5" />
                Submit Your Votes
            </Button>
        </div>
      </>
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
                    { isVotingActive ? 'Select one candidate for each position and cast your vote.' : 'The voting period is currently not active.'}
                </p>
                 {electionSettings && <p className="text-sm text-accent mt-1">Voting ends: {format(electionSettings.end_date, "PPP p")}</p>}
            </div>
            {renderContent()}
        </main>
      </div>

      <AlertDialog
        open={isConfirming}
        onOpenChange={() => setIsConfirming(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Votes</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to submit your votes? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmVote}>
              Confirm Votes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
