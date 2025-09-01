export interface User {
    id: string;
    name: string;
    email: string;
    role: 'candidate' | 'recruiter';
}

export interface Job {
    id: string;
    title: string;
    description: string;
    company: string;
    location: string;
    postedDate: Date;
}

export interface Application {
    id: string;
    userId: string;
    jobId: string;
    status: 'applied' | 'interview' | 'offer' | 'rejected';
}