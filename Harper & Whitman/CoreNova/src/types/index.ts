export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
}

export interface Job {
    id: string;
    title: string;
    description: string;
    requirements: string[];
    location: string;
    company: string;
}

export interface Application {
    id: string;
    userId: string;
    jobId: string;
    status: 'applied' | 'interview' | 'hired' | 'rejected';
}