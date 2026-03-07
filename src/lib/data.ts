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

const mockStudents: User[] = studentData.map((student, index) => ({
    id: `user-student-${index + 1}`,
    student_id: student.student_id,
    name: student.name,
    role: 'student',
    has_voted: false,
}));


let users: User[] = [
  ...mockStudents,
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
    
    const studentData = users.find(u => u.student_id === newStudentData.student_id);

    if (!studentData) {
        throw new Error('This Student ID is not eligible to register.');
    }
    
    // In a real app, you would update the existing "placeholder" user record
    // with the name provided during registration. For this mock, we'll just check existence.
    const student: User = {
        id: `user-${Date.now()}`,
        name: newStudentData.name,
        student_id: newStudentData.student_id,
        role: 'student',
        has_voted: false,
    };
    
    // This is a mock, so we just check if it exists in our pre-defined list
    const preExistingStudent = mockStudents.find(s => s.student_id === newStudentData.student_id);
    if (!preExistingStudent) {
        throw new Error('This Student ID is not eligible for this election.');
    }

    if (users.some(u => u.student_id === newStudentData.student_id && u.name !== 'Placeholder')) {
        throw new Error('This student ID has already been registered.');
    }

    const newUser: User = {
        ...preExistingStudent,
        id: `user-reg-${Date.now()}`,
        name: newStudentData.name,
    };

    // Replace placeholder if it exists, or just add
    const existingIndex = users.findIndex(u => u.student_id === newStudentData.student_id);
    if (existingIndex > -1) {
        users[existingIndex] = newUser;
    } else {
        users.push(newUser);
    }
    
    return Promise.resolve(newUser);
};

export const resetElection = async (): Promise<{ success: boolean }> => {
    candidates.forEach(c => c.votes = 0);
    users.forEach(u => u.has_voted = false);
    return Promise.resolve({ success: true });
};
