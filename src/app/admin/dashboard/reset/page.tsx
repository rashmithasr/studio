'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { resetElectionAction } from './actions';
import { AlertTriangle } from 'lucide-react';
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

export default function ResetPage() {
  const router = useRouter();
  const [isResetAlertOpen, setIsResetAlertOpen] = useState(false);
  const { toast } = useToast();
  
  async function handleResetElection() {
    await resetElectionAction();
    setIsResetAlertOpen(false);
    toast({ title: 'Election Reset', description: 'All votes and voter statuses have been cleared.' });
    router.push('/admin/dashboard');
  }

  return (
    <>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reset Election</h1>
          <p className="text-muted-foreground">
            Use this section to reset the entire election to its initial state.
          </p>
        </div>

        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>
              This action is irreversible. Please proceed with caution.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Reset Election Data</h3>
                <p className="text-sm text-muted-foreground">This will reset all vote counts, clear the "has voted" status for all students, and reset election settings to their default values.</p>
              </div>
              <Button variant="destructive" onClick={() => setIsResetAlertOpen(true)}>
                  <AlertTriangle className="mr-2 h-4 w-4"/> Reset Election
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <AlertDialog open={isResetAlertOpen} onOpenChange={setIsResetAlertOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently reset all election data, including vote counts and student voting history.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleResetElection} className="bg-destructive hover:bg-destructive/90">
                Yes, reset election
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
