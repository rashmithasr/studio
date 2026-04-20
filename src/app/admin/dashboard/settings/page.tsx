'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  getElectionSettings,
  updateElectionSettings,
  getPositions,
  addPosition,
  deletePosition,
  resetElection,
} from '@/lib/data';
import type { Election, Position } from '@/lib/types';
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

const settingsSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  start_date: z.date(),
  end_date: z.date(),
});

const newPositionSchema = z.object({
    title: z.string().min(3, 'Position title must be at least 3 characters.'),
});

export default function SettingsPage() {
  const router = useRouter();
  const [election, setElection] = useState<Election | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [isResetAlertOpen, setIsResetAlertOpen] = useState(false);
  const [electionStatus, setElectionStatus] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      title: '',
      start_date: new Date(),
      end_date: new Date(),
    },
  });

  const positionForm = useForm<z.infer<typeof newPositionSchema>>({
    resolver: zodResolver(newPositionSchema),
    defaultValues: { title: '' },
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    async function fetchData() {
      const [settingsData, positionsData] = await Promise.all([
        getElectionSettings(),
        getPositions(),
      ]);
      setElection(settingsData);
      setPositions(positionsData);
      form.reset({
        title: settingsData.title,
        start_date: new Date(settingsData.start_date),
        end_date: new Date(settingsData.end_date),
      });

      const now = new Date();
      const status =
        now < settingsData.start_date
          ? 'Upcoming'
          : now > settingsData.end_date
          ? 'Finished'
          : 'Active';
      setElectionStatus(status);
    }
    fetchData();
  }, [isMounted, form]);

  async function onSettingsSubmit(data: z.infer<typeof settingsSchema>) {
    if (!election) return;
    const updatedSettings = await updateElectionSettings({ ...election, ...data });
    setElection(updatedSettings);
    toast({
      title: 'Success!',
      description: 'Election settings have been updated.',
    });
  }

  async function onPositionSubmit(data: z.infer<typeof newPositionSchema>) {
    const newPosition = await addPosition(data);
    setPositions([...positions, newPosition]);
    positionForm.reset({ title: '' });
    toast({ title: 'Success!', description: 'New position added.' });
  }

  async function handlePositionDelete(positionId: string) {
    await deletePosition(positionId);
    setPositions(positions.filter(p => p.id !== positionId));
    toast({ title: 'Success!', description: 'Position deleted.' });
  }

  async function handleResetElection() {
    await resetElection();
    setIsResetAlertOpen(false);
    toast({ title: 'Election Reset', description: 'All votes and voter statuses have been cleared.' });
    router.refresh();
  }
  
  if (!isMounted) {
    return null;
  }

  return (
    <>
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Election Settings</h1>
        <p className="text-muted-foreground">
          Manage election details, dates, and available positions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>
            Update the title and dates for the election.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSettingsSubmit)}
              className="space-y-8"
            >
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Election Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Spring 2024 Election" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Start Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date('1900-01-01')}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="end_date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>End Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? (
                                format(field.value, 'PPP')
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < (form.getValues('start_date') || new Date('1900-01-01'))
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit">Save Settings</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Manage Positions</CardTitle>
          <CardDescription>
            Add or remove positions available for candidates.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <ul className="space-y-2">
                    {positions.map(p => (
                        <li key={p.id} className="flex items-center justify-between rounded-md border p-3">
                            <span className="font-medium">{p.title}</span>
                            <Button variant="ghost" size="icon" onClick={() => handlePositionDelete(p.id)}>
                                <Trash2 className="h-4 w-4 text-destructive"/>
                            </Button>
                        </li>
                    ))}
                </ul>
                <Form {...positionForm}>
                    <form onSubmit={positionForm.handleSubmit(onPositionSubmit)} className="flex items-start gap-2">
                        <FormField
                            control={positionForm.control}
                            name="title"
                            render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormControl>
                                <Input placeholder="New position title..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <Button type="submit" size="icon"><Plus className="h-4 w-4"/></Button>
                    </form>
                </Form>
            </div>
        </CardContent>
      </Card>
      
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            These actions are irreversible. Please proceed with caution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Reset Election Data</h3>
              <p className="text-sm text-muted-foreground">This will reset all vote counts and clear the "has voted" status for all students. This can only be done before the election starts.</p>
            </div>
            <Button variant="destructive" onClick={() => setIsResetAlertOpen(true)} disabled={electionStatus !== 'Upcoming'}>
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
