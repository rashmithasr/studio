import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/app/Logo';

export default function LiveResultsPage() {
  return (
    <div className="min-h-screen bg-background">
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

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight">
                Results
                </h1>
                <p className="text-muted-foreground mt-2">
                Election results are not publicly available to students.
                </p>
            </div>
        </main>
    </div>
  );
}
