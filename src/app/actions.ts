'use server';

import { revalidatePath } from 'next/cache';
import { castVote as apiCastVote } from '@/lib/data';

export async function castVoteAction(studentId: string, candidateIds: string[]) {
  const result = await apiCastVote(studentId, candidateIds);

  if (result.success) {
    // Revalidate the pages that show voting results
    revalidatePath('/admin/dashboard/results');
    revalidatePath('/admin/dashboard');
    revalidatePath('/results');
    revalidatePath('/dashboard');
  }

  return result;
}
