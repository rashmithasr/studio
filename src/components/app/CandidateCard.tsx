import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Candidate } from '@/lib/types';
import { Vote } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  onVote: (candidate: Candidate) => void;
  hasVoted: boolean;
  isVotingActive: boolean;
}

export default function CandidateCard({
  candidate,
  onVote,
  hasVoted,
  isVotingActive
}: CandidateCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative h-56 w-full">
          <Image
            src={candidate.photo_url}
            alt={`Photo of ${candidate.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint="person portrait"
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-4">
        <Badge variant="secondary" className="w-fit">{candidate.position}</Badge>
        <CardTitle className="mt-2 text-xl">{candidate.name}</CardTitle>
        <CardDescription className="mt-2 flex-1 text-sm text-muted-foreground">
          {candidate.manifesto}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={() => onVote(candidate)}
          disabled={hasVoted || !isVotingActive}
        >
          <Vote className="mr-2 h-4 w-4" />
          Vote for {candidate.name}
        </Button>
      </CardFooter>
    </Card>
  );
}
