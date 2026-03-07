import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Candidate } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  onSelect: () => void;
  isSelected: boolean;
  hasVoted: boolean;
  isVotingActive: boolean;
}

export default function CandidateCard({
  candidate,
  onSelect,
  isSelected,
  hasVoted,
  isVotingActive
}: CandidateCardProps) {
  const canVote = isVotingActive && !hasVoted;

  return (
    <Card 
      className={cn(
        "flex flex-col overflow-hidden transition-all duration-300",
        canVote && "cursor-pointer hover:shadow-lg hover:-translate-y-1",
        isSelected && "ring-2 ring-primary shadow-lg"
      )}
      onClick={() => canVote && onSelect()}
    >
      <CardHeader className="p-0 relative">
        <div className="relative h-56 w-full">
          <Image
            src={candidate.photo_url}
            alt={`Photo of ${candidate.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint="person portrait"
          />
           {isSelected && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <CheckCircle className="h-16 w-16 text-white" />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-4">
        <Badge variant="secondary" className="w-fit">{candidate.position}</Badge>
        <CardTitle className="mt-2 text-xl">{candidate.name}</CardTitle>
        <CardDescription className="mt-2 flex-1 text-sm text-muted-foreground">
          {candidate.manifesto}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
