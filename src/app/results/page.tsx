import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/app/Logo';
import { Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function PrivateResultsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
        <header className="bg-card border-b sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/">
                        <Logo />
                    </Link>
                    <Button asChild variant="secondary">
                        <Link href="/dashboard">Back to Dashboard</Link>
                    </Button>
                </div>
            </div>
        </header>
      <main className="flex flex-1 items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                    <Lock className="h-6 w-6" />
                    <span>Results Are Private</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>
                    Election results are only available to administrators to ensure fairness and integrity. Thank you for your participation.
                </CardDescription>
                <Button asChild className="mt-6">
                    <Link href="/dashboard">Return to Dashboard</Link>
                </Button>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
