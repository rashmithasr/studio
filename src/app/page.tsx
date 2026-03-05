import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Shield } from 'lucide-react';
import Logo from '@/components/app/Logo';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center text-center">
        <Logo />
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          A secure, transparent, and easy-to-use online voting system designed
          for modern institutions.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <Card className="w-full max-w-sm transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-2xl">
              <User className="h-8 w-8 text-primary" />
              <span>Student Portal</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center text-center">
            <p className="mb-6 text-muted-foreground">
              Cast your vote, view candidates, and participate in the election.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link href="/register">Register to Vote</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="w-full max-w-sm transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-2xl">
              <Shield className="h-8 w-8 text-primary" />
              <span>Admin Portal</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center text-center">
            <p className="mb-6 text-muted-foreground">
              Manage candidates, monitor results, and configure election
              settings.
            </p>
            <Button asChild className="w-full" variant="secondary" size="lg">
              <Link href="/admin/login">Admin Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <footer className="mt-16 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} VoteChain. All rights reserved.</p>
      </footer>
    </div>
  );
}
