'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';

import type { Candidate, Position } from '@/lib/types';
import {
  addCandidate,
  updateCandidate,
  deleteCandidate as apiDeleteCandidate,
} from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CandidateClientPageProps {
  initialCandidates: Candidate[];
  positions: Position[];
}

const candidateSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  position: z.string().min(1, { message: 'Please select a position.' }),
  manifesto: z.string().min(10, { message: 'Manifesto must be at least 10 characters.' }),
  photo_url: z.string().url({ message: 'Please enter a valid URL.' }),
  is_active: z.boolean(),
});

export default function CandidateClientPage({
  initialCandidates,
  positions,
}: CandidateClientPageProps) {
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  const [candidateToDelete, setCandidateToDelete] = useState<Candidate | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof candidateSchema>>({
    resolver: zodResolver(candidateSchema),
    defaultValues: {
      name: '',
      position: '',
      manifesto: '',
      photo_url: 'https://picsum.photos/seed/7/400/400',
      is_active: true,
    },
  });

  const handleAddNew = () => {
    setEditingCandidate(null);
    form.reset({
      name: '',
      position: '',
      manifesto: '',
      photo_url: PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)]?.imageUrl,
      is_active: true,
    });
    setIsSheetOpen(true);
  };

  const handleEdit = (candidate: Candidate) => {
    setEditingCandidate(candidate);
    form.reset(candidate);
    setIsSheetOpen(true);
  };

  const handleDelete = (candidate: Candidate) => {
    setCandidateToDelete(candidate);
  };

  const confirmDelete = async () => {
    if (!candidateToDelete) return;
    await apiDeleteCandidate(candidateToDelete.id);
    setCandidates(candidates.filter((c) => c.id !== candidateToDelete.id));
    toast({ title: 'Success', description: 'Candidate deleted.' });
    setCandidateToDelete(null);
  };

  const onSubmit = async (values: z.infer<typeof candidateSchema>) => {
    try {
      if (editingCandidate) {
        const updated = await updateCandidate({ ...editingCandidate, ...values });
        setCandidates(candidates.map((c) => (c.id === updated.id ? updated : c)));
        toast({ title: 'Success', description: 'Candidate updated.' });
      } else {
        const newCandidate = await addCandidate(values);
        setCandidates([...candidates, newCandidate]);
        toast({ title: 'Success', description: 'Candidate added.' });
      }
      setIsSheetOpen(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'An error occurred.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Candidate
        </Button>
      </div>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Position</TableHead>
              <TableHead className="text-center">Votes</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {candidates.map((candidate) => (
              <TableRow key={candidate.id}>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Image
                      src={candidate.photo_url}
                      alt={candidate.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                      data-ai-hint="person portrait"
                    />
                    <span className="font-medium">{candidate.name}</span>
                  </div>
                </TableCell>
                <TableCell>{candidate.position}</TableCell>
                <TableCell className="text-center text-lg font-bold">
                  {candidate.votes.toLocaleString()}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant={candidate.is_active ? 'default' : 'secondary'}>
                    {candidate.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(candidate)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(candidate)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>
              {editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}
            </SheetTitle>
            <SheetDescription>
              {editingCandidate
                ? 'Update the details for this candidate.'
                : 'Fill in the details for the new candidate.'}
            </SheetDescription>
          </SheetHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Jane Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a position" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {positions.map((p) => (
                          <SelectItem key={p.id} value={p.title}>
                            {p.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="photo_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Photo URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="manifesto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Manifesto</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Candidate's manifesto or bio..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="is_active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                    <div className="space-y-0.5">
                      <FormLabel>Active Status</FormLabel>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <SheetFooter className="pt-4">
                <SheetClose asChild>
                  <Button type="button" variant="secondary">
                    Cancel
                  </Button>
                </SheetClose>
                <Button type="submit">Save Candidate</Button>
              </SheetFooter>
            </form>
          </Form>
        </SheetContent>
      </Sheet>

      <AlertDialog
        open={!!candidateToDelete}
        onOpenChange={() => setCandidateToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              candidate{' '}
              <span className="font-semibold">
                {candidateToDelete?.name}
              </span>
              .
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
