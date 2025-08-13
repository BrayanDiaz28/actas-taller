export interface Acta {
    id: number;
    title: string;
    description: string;
    date: string;
}

export interface Compromiso {
    id: number;
    actaId: number;
    description: string;
    dueDate: string;
}

export interface Gestion {
    id: number;
    title: string;
    status: 'pending' | 'completed';
    createdAt: string;
}

export interface User {
    id: number;
    username: string;
    role: 'admin' | 'baseUser';
}

export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}