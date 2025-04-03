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
        title: 'Failed',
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
    flow: 'incoming' | 'outgoing';
}

export interface TailoredVacationsSubmission {
    airport: string | null;
    bus_stop: string | null;
    business_case_id: number | null;
    created_at: string;
    dates: string | null;
    destination: string | null;
    email: string | null;
    full_name: string | null;
    id: number;
    max_price: string | null;
    meal: string | null;
    message: string | null;
    min_stars: number | null;
    phone: string | null;
    room: string | null;
    sb_user_id: string | null;
    transport: string | null;
    travelers: string | null;
}

export interface BusinessCase {
    additional_note: string | null;
    latest_note?: string | null;
    city: string | null;
    country: string | null;
    created_at: string;
    email: string | null;
    gender: string | null;
    id: number;
    linked_business_case_id: number | null;
    name: string | null;
    order_id: number | null;
    phone_number: string | null;
    sb_agent_id: string;
    sb_user_id: string | null;
    status: 'in_progress' | 'reservation' | 'paid' | 'ended' | 'closed';
    street: string | null;
    streetnr: number | null;
    surname: string | null;
    zip: number | null;
    businessCaseNotes: BusinessCaseNote[];
    businessCaseEvents: BusinessCaseEvent[];
    tailoredVacationsSubmission: TailoredVacationsSubmission[];
    agency?: {
        id: string;
        first_name: string | null;
        last_name: string | null;
        name: string | null;
        avatar: string | null;
    };
}
