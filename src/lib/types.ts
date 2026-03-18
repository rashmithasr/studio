export interface Candidate {
  id: string;
  name: string;
  position: string;
  manifesto: string;
  photo_url: string;
  votes: number;
  lastVoteAt: Date | null;
  is_active: boolean;
}

export interface Position {
  id: string;
  title: string;
}

export interface User {
  id: string;
  student_id: string;
  name: string;
  role: 'student' | 'admin';
  has_voted: boolean;
  has_registered: boolean;
}

export interface Election {
  id: string;
  title: string;
  start_date: Date;
  end_date: Date;
  is_active: boolean;
}
