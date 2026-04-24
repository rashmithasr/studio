import type { Candidate, Position, User, Election } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// This is the initial state of our mock database.
const initialCandidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Darshan',
    position: 'President',
    manifesto:
      'I will work to increase student engagement and create a more inclusive campus environment. My focus will be on improving facilities and bringing in more diverse events.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-darshan')?.imageUrl || '',
    votes: 0,
    lastVoteAt: null,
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
    lastVoteAt: null,
    is_active: true,
  },
  {
    id: 'cand-3',
    name: 'Nikhil',
    position: 'Vice President',
    manifesto:
      'As Vice President, I will support the President in all initiatives and lead efforts to enhance our campus clubs and organizations. More funding, more support, more fun!',
    photo_url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    votes: 0,
    lastVoteAt: null,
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
    lastVoteAt: null,
    is_active: true,
  },
  {
    id: 'cand-5',
    name: 'Adhithya',
    position: 'Secretary',
    manifesto: 'I will manage our budget with utmost responsibility. My goal is to find new funding opportunities for student projects and ensure every dollar is accounted for.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-adhithya')?.imageUrl || '',
    votes: 0,
    lastVoteAt: null,
    is_active: true,
  },
  {
    id: 'cand-6',
    name: 'Drithi',
    position: 'Secretary',
    manifesto: 'A vote for me is a vote for progress. I will introduce new tech initiatives to streamline campus life and improve academic resources for all students.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-drithi')?.imageUrl || '',
    votes: 0,
    lastVoteAt: null,
    is_active: true,
  },
  {
    id: 'cand-7',
    name: 'Reshma',
    position: 'Joint Secretary',
    manifesto: 'I will focus on community building and creating a supportive network for all students. My aim is to organize more collaborative events and workshops.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-reshma')?.imageUrl || '',
    votes: 0,
    lastVoteAt: null,
    is_active: true,
  },
  {
    id: 'cand-8',
    name: 'Saanvi',
    position: 'Joint Secretary',
    manifesto: 'I am dedicated to improving student welfare. I will advocate for better mental health resources and work towards making our campus a safer space for everyone.',
    photo_url: PlaceHolderImages.find(p => p.id === 'candidate-saanvi')?.imageUrl || '',
    votes: 0,
    lastVoteAt: null,
    is_active: true,
  },
];

const studentData = [
    { name: 'Sinchana', student_id: 'bca25001' },
    { name: 'Chetana', student_id: 'bca25002' },
    { name: 'Rashmita', student_id: 'bca25003' },
    { name: 'Rakshitha', student_id: 'bca25004' },
    { name: 'Disha', student_id: 'bca25005' },
    { name: 'Neeksha', student_id: 'bca25006' },
    { name: 'Ashika', student_id: 'bca25007' },
    { name: 'Ashwitha', student_id: 'bca25008' },
    { name: 'Shashank', student_id: 'bca25009' },
    { name: 'Sathwik', student_id: 'bca25010' },
    { name: 'Tejas', student_id: 'bca25011' },
    { name: 'Lohith', student_id: 'bca25012' },
    { name: 'Pranam', student_id: 'bca25013' },
    { name: 'Prathiksha', student_id: 'bca25014' },
    { name: 'Raksha', student_id: 'bca25015' },
    { name: 'Moksha', student_id: 'bca25016' },
    { name: 'Yajna', student_id: 'bca25017' },
    { name: 'Vishal', student_id: 'bca25018' },
    { name: 'Vikyath', student_id: 'bca25019' },
    { name: 'Puneeth', student_id: 'bca25020' },
    { name: 'Kushith', student_id: 'bca25021' },
    { name: 'Prajna', student_id: 'bca25022' },
    { name: 'Deena', student_id: 'bca25023' },
    { name: 'Deepika', student_id: 'bca25024' },
    { name: 'Bhakthi', student_id: 'bca25025' },
];

const initialMockStudents: User[] = studentData.map((student, index) => ({
    id: `user-student-${index + 1}`,
    student_id: student.student_id,
    name: student.name,
    role: 'student',
    has_voted: false,
    has_registered: false,
}));


const initialUsers: User[] = [
  ...initialMockStudents,
  {
    id: 'user-admin',
    student_id: 'admin',
    name: 'Admin User',
    role: 'admin',
    has_voted: false,
    has_registered: true,
  },
];

const initialPositions: Position[] = [
  { id: 'pos-1', title: 'President' },
  { id: 'pos-2', title: 'Vice President' },
  { id: 'pos-3', title: 'Secretary' },
  { id: 'pos-4', title: 'Joint Secretary' },
];

const initialElectionSettings: Election = {
  id: 'election-1',
  title: 'General Election',
  start_date: new Date('2026-04-01T09:00:00'),
  end_date: new Date('2026-06-23T17:00:00'),
  is_active: true,
};


// To persist the data in a development environment, we attach it to the global object.
// This prevents the data from being reset on every file change.
const globalWithDb = globalThis as typeof globalThis & {
    __mock_db__?: {
        candidates: Candidate[];
        users: User[];
        positions: Position[];
        electionSettings: Election;
    }
};

const getInitialDbState = () => ({
    candidates: JSON.parse(JSON.stringify(initialCandidates)),
    users: JSON.parse(JSON.stringify(initialUsers)),
    positions: JSON.parse(JSON.stringify(initialPositions)),
    electionSettings: { 
        ...JSON.parse(JSON.stringify(initialElectionSettings)),
        start_date: new Date(initialElectionSettings.start_date),
        end_date: new Date(initialElectionSettings.end_date)
    }
});


if (!globalWithDb.__mock_db__) {
  globalWithDb.__mock_db__ = getInitialDbState();
}

// Mock API Functions
export const getCandidates = async (): Promise<Candidate[]> => {
  return Promise.resolve(globalWithDb.__mock_db__!.candidates);
};

export const getActiveCandidates = async (): Promise<Candidate[]> => {
  return Promise.resolve(globalWithDb.__mock_db__!.candidates.filter(c => c.is_active));
};

export const updateCandidate = async (updatedCandidate: Candidate): Promise<Candidate> => {
  globalWithDb.__mock_db__!.candidates = globalWithDb.__mock_db__!.candidates.map(c => c.id === updatedCandidate.id ? updatedCandidate : c);
  return Promise.resolve(updatedCandidate);
};

export const addCandidate = async (newCandidate: Omit<Candidate, 'id' | 'votes' | 'lastVoteAt'>): Promise<Candidate> => {
  const candidate: Candidate = {
    ...newCandidate,
    id: `cand-${Date.now()}`,
    votes: 0,
    lastVoteAt: null,
  };
  globalWithDb.__mock_db__!.candidates.push(candidate);
  return Promise.resolve(candidate);
};

export const deleteCandidate = async (candidateId: string): Promise<{ success: boolean }> => {
  globalWithDb.__mock_db__!.candidates = globalWithDb.__mock_db__!.candidates.filter(c => c.id !== candidateId);
  return Promise.resolve({ success: true });
};

export const getPositions = async (): Promise<Position[]> => {
  return Promise.resolve(globalWithDb.__mock_db__!.positions);
};

export const addPosition = async(newPosition: Omit<Position, 'id'>): Promise<Position> => {
    const position: Position = {
        ...newPosition,
        id: `pos-${Date.now()}`,
    };
    globalWithDb.__mock_db__!.positions.push(position);
    return Promise.resolve(position);
}

export const deletePosition = async(positionId: string): Promise<{ success: boolean }> => {
    globalWithDb.__mock_db__!.positions = globalWithDb.__mock_db__!.positions.filter(p => p.id !== positionId);
    return Promise.resolve({ success: true });
}


export const getElectionSettings = async (): Promise<Election> => {
    // Dates can be stringified, so we re-hydrate them to be safe.
    return Promise.resolve({
        ...globalWithDb.__mock_db__!.electionSettings,
        start_date: new Date(globalWithDb.__mock_db__!.electionSettings.start_date),
        end_date: new Date(globalWithDb.__mock_db__!.electionSettings.end_date)
    });
}

export const updateElectionSettings = async (settings: Election): Promise<Election> => {
    globalWithDb.__mock_db__!.electionSettings = settings;
    return Promise.resolve(globalWithDb.__mock_db__!.electionSettings);
}

export const castVote = async (studentId: string, candidateIds: string[]): Promise<{ success: boolean, message?: string }> => {
    const user = globalWithDb.__mock_db__!.users.find(u => u.student_id === studentId);
    if (!user) {
      return Promise.resolve({ success: false, message: 'Student not found.' });
    }
    if (user.has_voted) {
      return Promise.resolve({ success: false, message: 'You have already voted.' });
    }
  
    // In a real app, we'd do this in a transaction
    candidateIds.forEach(candidateId => {
        const candidate = globalWithDb.__mock_db__!.candidates.find(c => c.id === candidateId);
        if (candidate) {
          candidate.votes += 1;
          candidate.lastVoteAt = new Date();
        }
    });
    
    const userToUpdate = globalWithDb.__mock_db__!.users.find(u => u.id === user.id);
    if (userToUpdate) {
        userToUpdate.has_voted = true;
    }
    
    return Promise.resolve({ success: true });
  };

export const getStudent = async (studentId: string): Promise<User | undefined> => {
  return Promise.resolve(globalWithDb.__mock_db__!.users.find(u => u.student_id === studentId && u.role === 'student'));
}

export const getTotalRegisteredVoters = async (): Promise<number> => {
    return Promise.resolve(globalWithDb.__mock_db__!.users.filter(u => u.role === 'student').length);
};

export const getVotedStudentCount = async (): Promise<number> => {
    return Promise.resolve(globalWithDb.__mock_db__!.users.filter(u => u.role === 'student' && u.has_voted).length);
};

export const registerStudent = async (newStudentData: {name: string, student_id: string, password?: string}): Promise<User> => {
    const student = globalWithDb.__mock_db__!.users.find(u => u.student_id === newStudentData.student_id && u.role === 'student');

    if (!student) {
        throw new Error('This Student ID is not eligible for this election.');
    }
    
    if (student.has_voted) {
        throw new Error('you have already cast your vote');
    }

    if(student.has_registered) {
        throw new Error('You have already registered. Please log in instead.');
    }

    if (student.name.trim().toLowerCase() !== newStudentData.name.trim().toLowerCase()) {
        throw new Error('The provided name does not match the record for this Student ID.');
    }
    
    student.has_registered = true;
    return Promise.resolve(student);
};

export const resetElection = async (): Promise<{ success: boolean }> => {
  globalWithDb.__mock_db__ = getInitialDbState();
  return Promise.resolve({ success: true });
};
