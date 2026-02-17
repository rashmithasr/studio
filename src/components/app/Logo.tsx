import { Vote } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <Vote className="h-10 w-10 text-primary" />
      <h1 className="text-4xl font-bold tracking-tight text-foreground">
        VoteChain
      </h1>
    </div>
  );
};

export default Logo;
