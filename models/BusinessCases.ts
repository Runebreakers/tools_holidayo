export interface BusinessCaseNote {
    business_case_id: number;
    created_at: string;
    id: number;
    sb_agent_id: string;
    text: string | null;
}

export interface BusinessCase {
    additional_note: string | null;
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
    agency?: {
        id: string;
        first_name: string | null;
        last_name: string | null;
        name: string | null;
        avatar: string | null;
    };
}

export interface BusinessCaseNote {
    business_case_id: number;
    created_at: string;
    id: number;
    sb_agent_id: string;
    text: string | null;
}
