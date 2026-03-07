import type { Candidate, Position, User, Election } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Mock Data
let candidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Darshan',
    position: 'President',
    manifesto:
      'I will work to increase student engagement and create a more inclusive campus environment. My focus will be on improving facilities and bringing in more diverse events.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-darshan')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-2',
    name: 'Chirag',
    position: 'President',
    manifesto:
      'My platform is built on transparency and accountability. I plan to introduce a new student feedback system and ensure that student funds are used effectively and efficiently.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-chirag')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-3',
    name: 'Nikshitha',
    position: 'Vice President',
    manifesto:
      'As Vice President, I will support the President in all initiatives and lead efforts to enhance our campus clubs and organizations. More funding, more support, more fun!',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-nikshitha')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-4',
    name: 'Megha',
    position: 'Vice President',
    manifesto:
      'I am organized, diligent, and ready to serve. I will ensure all student government meetings are well-documented and that communication with the student body is clear and consistent.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-megha')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-5',
    name: 'Adhithya',
    position: 'Secretary',
    manifesto: 'I will manage our budget with utmost responsibility. My goal is to find new funding opportunities for student projects and ensure every dollar is accounted for.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-adhithya')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-6',
    name: 'Drithi',
    position: 'Secretary',
    manifesto: 'A vote for me is a vote for progress. I will introduce new tech initiatives to streamline campus life and improve academic resources for all students.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-drithi')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-7',
    name: 'Reshma',
    position: 'Joint Secretary',
    manifesto: 'I will focus on community building and creating a supportive network for all students. My aim is to organize more collaborative events and workshops.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-reshma')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
  {
    id: 'cand-8',
    name: 'Saanvi',
    position: 'Joint Secretary',
    manifesto: 'I am dedicated to improving student welfare. I will advocate for better mental health resources and work towards making our campus a safer space for everyone.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-saanvi')?.imageUrl || '',
    votes: 0,
    is_active: true,
  },
];

const generateMockStudents = (): User[] => {
    const students: User[] = [];
    for (let i = 1; i <= 50; i++) {
        students.push({
            id: `user-student-${i}`,
            student_id: `bca25${i.toString().padStart(2, '0')}`,
            name: `Student User ${i}`,
            role: 'student',
            has_voted: false,
        });
    }
    return students;
};

let users: User[] = [
  ...generateMockStudents(),
  {
    id: 'user-admin',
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
  { id: 'pos-4', title: 'Joint Secretary' },
];

let electionSettings: Election = {
  id: 'election-1',
  title: 'General Election',
  start_date: new Date('2024-08-01T09:00:00'),
  end_date: new Date('2027-12-31T17:00:00'),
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

export const castVote = async (studentId: string, candidateIds: string[]): Promise<{ success: boolean, message?: string }> => {
    const user = users.find(u => u.student_id === studentId);
    if (!user) {
      return Promise.resolve({ success: false, message: 'Student not found.' });
    }
    if (user.has_voted) {
      return Promise.resolve({ success: false, message: 'You have already voted.' });
    }
  
    // In a real app, we'd do this in a transaction
    candidateIds.forEach(candidateId => {
        const candidate = candidates.find(c => c.id === candidateId);
        if (candidate) {
          candidate.votes += 1;
        }
    });
    
    user.has_voted = true;
    return Promise.resolve({ success: true });
  };

export const getStudent = async (studentId: string): Promise<User | undefined> => {
  return Promise.resolve(users.find(u => u.student_id === studentId && u.role === 'student'));
}

export const getTotalRegisteredVoters = async (): Promise<number> => {
    return Promise.resolve(users.filter(u => u.role === 'student').length);
};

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
