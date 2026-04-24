'use server';

import { resetElection as apiResetElection } from '@/lib/data';
import { revalidatePath } from 'next/cache';

export async function resetElectionAction() {
  await apiResetElection();
  // Revalidate the entire admin section to ensure all stats are cleared
  revalidatePath('/admin', 'layout');
}
