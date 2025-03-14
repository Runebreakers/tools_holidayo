export const businessCaseStatusMapping = {
    in_progress: {
        text: 'text-green-500',
        bg: 'bg-green-100',
        title: 'Rozpracované',
    },
    reservation: {
        text: 'text-green-500',
        bg: 'bg-green-100',
        title: 'Rezervácia',
    },
    paid: {
        text: 'text-green-500',
        bg: 'bg-green-100',
        title: 'Zaplatené',
    },
    ended: {
        text: 'text-green-500',
        bg: 'bg-green-100',
        title: 'Ukončené',
    },
    closed: {
        text: 'text-green-500',
        bg: 'bg-green-100',
        title: 'Uzavreté',
    },
};

export const businessCaseEventTypeMapping = {
    email: {
        icon: 'heroicons:envelope',
        iconBg: 'bg-green-500',
        iconPrimary: 'text-green-500',
    },
    phone: {
        icon: 'heroicons:phone',
        iconBg: 'bg-green-500',
        iconPrimary: 'text-green-500',
    },
    in_person: {
        icon: 'heroicons:users',
        iconBg: 'bg-green-500',
        iconPrimary: 'text-green-500',
    },
};

export const transportTypeMapping = {
    plane: {
        text: 'Letecká',
    },
    bus: {
        text: 'Autobusová',
    },
    car: {
        text: 'Vlastná',
    },
    train: {
        text: 'Vlaková',
    },
};

export interface BusinessCaseNote {
    business_case_id: number;
    created_at: string;
    id: number;
    sb_agent_id: string;
    text: string | null;
    agencyName: string;
}

export interface BusinessCaseEvent {
    actor: 'customer' | 'agent';
    business_case_id: number;
    created_at: string;
    id: number;
    sb_agent_id: string;
    text: string | null;
    type: 'email' | 'phone' | 'in_person' | null;
    agencyName: string;
}
