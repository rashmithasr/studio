import type { Candidate, Position, User, Election } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Mock Data
let candidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Jane Doe',
    position: 'President',
    manifesto:
      'I will work to increase student engagement and create a more inclusive campus environment. My focus will be on improving facilities and bringing in more diverse events.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-1')?.imageUrl || '',
    votes: 150,
    is_active: true,
  },
  {
    id: 'cand-2',
    name: 'John Smith',
    position: 'President',
    manifesto:
      'My platform is built on transparency and accountability. I plan to introduce a new student feedback system and ensure that student funds are used effectively and efficiently.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-2')?.imageUrl || '',
    votes: 120,
    is_active: true,
  },
  {
    id: 'cand-3',
    name: 'Emily White',
    position: 'Vice President',
    manifesto:
      'As Vice President, I will support the President in all initiatives and lead efforts to enhance our campus clubs and organizations. More funding, more support, more fun!',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-3')?.imageUrl || '',
    votes: 200,
    is_active: true,
  },
  {
    id: 'cand-4',
    name: 'Michael Brown',
    position: 'Secretary',
    manifesto:
      'I am organized, diligent, and ready to serve. I will ensure all student government meetings are well-documented and that communication with the student body is clear and consistent.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-4')?.imageUrl || '',
    votes: 250,
    is_active: false,
  },
  {
    id: 'cand-5',
    name: 'Sarah Green',
    position: 'Treasurer',
    manifesto: 'I will manage our budget with utmost responsibility. My goal is to find new funding opportunities for student projects and ensure every dollar is accounted for.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-5')?.imageUrl || '',
    votes: 180,
    is_active: true,
  },
];

let users: User[] = [
  {
    id: 'user-1',
    student_id: 'S12345',
    name: 'Test Student',
    role: 'student',
    has_voted: false,
  },
  {
    id: 'user-2',
    student_id: 'admin',
    name: 'Admin User',
    role: 'admin',
    has_voted: false,
  },
];

let positions: Position[] = [
  { id: 'pos-1', title: 'President' },
  { id: 'pos-2', title: 'Vice President' },
  { id: 'pos-3', title: 'Secretary' },
  { id: 'pos-4', title: 'Treasurer' },
];

let electionSettings: Election = {
  id: 'election-1',
  title: 'Spring Semester 2024 Election',
  start_date: new Date('2024-08-01T09:00:00'),
  end_date: new Date('2024-08-15T17:00:00'),
  is_active: true,
};

// Mock API Functions
export const getCandidates = async (): Promise<Candidate[]> => {
  return Promise.resolve(candidates);
};

export const getActiveCandidates = async (): Promise<Candidate[]> => {
  return Promise.resolve(candidates.filter(c => c.is_active));
};

export const updateCandidate = async (updatedCandidate: Candidate): Promise<Candidate> => {
  candidates = candidates.map(c => c.id === updatedCandidate.id ? updatedCandidate : c);
  return Promise.resolve(updatedCandidate);
};

export const addCandidate = async (newCandidate: Omit<Candidate, 'id' | 'votes'>): Promise<Candidate> => {
  const candidate: Candidate = {
    ...newCandidate,
    id: `cand-${Date.now()}`,
    votes: 0,
  };
  candidates.push(candidate);
  return Promise.resolve(candidate);
};

export const deleteCandidate = async (candidateId: string): Promise<{ success: boolean }> => {
  candidates = candidates.filter(c => c.id !== candidateId);
  return Promise.resolve({ success: true });
};

export const getPositions = async (): Promise<Position[]> => {
  return Promise.resolve(positions);
};

export const addPosition = async(newPosition: Omit<Position, 'id'>): Promise<Position> => {
    const position: Position = {
        ...newPosition,
        id: `pos-${Date.now()}`,
    };
    positions.push(position);
    return Promise.resolve(position);
}

export const deletePosition = async(positionId: string): Promise<{ success: boolean }> => {
    positions = positions.filter(p => p.id !== positionId);
    return Promise.resolve({ success: true });
}


export const getElectionSettings = async (): Promise<Election> => {
    return Promise.resolve(electionSettings);
}

export const updateElectionSettings = async (settings: Election): Promise<Election> => {
    electionSettings = settings;
    return Promise.resolve(electionSettings);
}

export const castVote = async (studentId: string, candidateId: string): Promise<{ success: boolean }> => {
  const user = users.find(u => u.student_id === studentId);
  if (!user || user.has_voted) {
    return Promise.resolve({ success: false });
  }

  const candidate = candidates.find(c => c.id === candidateId);
  if (candidate) {
    candidate.votes += 1;
    user.has_voted = true;
    return Promise.resolve({ success: true });
  }
  return Promise.resolve({ success: false });
};

export const getStudent = async (studentId: string): Promise<User | undefined> => {
  return Promise.resolve(users.find(u => u.student_id === studentId && u.role === 'student'));
}

export const registerStudent = async (newStudentData: {name: string, student_id: string, password?: string}): Promise<User> => {
    if (users.some(u => u.student_id === newStudentData.student_id)) {
        throw new Error('A user with this Student ID already exists.');
    }
    
    const student: User = {
        id: `user-${Date.now()}`,
        name: newStudentData.name,
        student_id: newStudentData.student_id,
        role: 'student',
        has_voted: false,
    };
    // NOTE: Password is not stored in this mock implementation.
    users.push(student);
    return Promise.resolve(student);
};

export const resetElection = async (): Promise<{ success: boolean }> => {
    candidates.forEach(c => c.votes = 0);
    users.forEach(u => u.has_voted = false);
    return Promise.resolve({ success: true });
};
