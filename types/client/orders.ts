export interface OrderListItem {
    id: string;
    date: string;
    customer: Pick<OrderCustomer, 'name' | 'email' | 'avatar' | 'sb_user_id'>;
    businessCase: string;
    status:
        | 'active'
        | 'completed'
        | 'canceled'
        | 'draft'
        | 'cancelation_requested'
        | 'waiting_for_approval'
        | 'approved';
    paymentStatus:
        | 'failed'
        | 'failed_verification_ecdsa'
        | 'failed_verification_hmac'
        | 'success'
        | 'pending'
        | 'deposit_paid'
        | 'needs_extra_attention';
    price: string;
    bookingCode: number;
    agentStatus: 'idle' | 'in_progress' | 'done';
    external_id: string | null;
}

export interface OrderItem extends OrderListItem {
    customer: OrderCustomer;
    hotelData: {
        id: string;
        name: string;
        image: string;
        roomType: string;
        startDate: string;
        endDate: string;
        catering: string;
        vacationCity: string;
        vacationCountry: string;
    };
    products: {
        id: string;
        name: string;
        price: number;
        quantity: number;
        total: number;
    }[];
    payments: {
        method: 'card' | 'unknown' | 'transfer';
        status: 'success' | 'failed';
        date: string;
        vs: string;
        amount: number;
    }[];
    travelOffice:
        | 'hydrotour'
        | 'fischersk'
        | 'kartagosk'
        | 'solvex'
        | 'happy_travel'
        | 'satur';
    travelers: Traveler[];
    documents: Document[];
    uploadedAttachments: Document[];
    activity: {
        date: string;
        message: string;
    }[];
    sessionId: string;
}

export interface Document {
    type: 'pdf' | 'word' | 'image' | 'file';
    name: string;
    createdAt: string;
    url: string;
}

export interface Traveler {
    name: string;
    isOrderingPerson: boolean;
    nationality: string;
    dateOfBirth: string;
    avatar: string;
}

export interface OrderCustomer {
    id: number;
    name: string;
    email: string;
    avatar: string;
    phone: string;
    street: string;
    city: string;
    zip: string;
    country: string;
    sb_user_id: string;
}

export const paymentLogsMethodsToLabel = {
    card: 'Kartou',
    unknown: 'Neznámy',
    transfer: 'Prevodom',
};

export const statusToLabels = {
    draft: 'Návrh',
    active: 'Aktívna',
    cancelation_requested: 'Žiadosť o stornovanie',
    canceled: 'Stornovaná',
    completed: 'Dokončená',
    waiting_for_approval: 'Čaká na schválenie',
    approved: 'Schválená',
};

export const agentStatusToLabels = {
    idle: 'Bez zmeny',
    in_progress: 'Vybavuje sa',
    done: 'Vybavená',
};

export const agentStatusToColor = {
    idle: {
        bg: 'bg-primary',
        text: 'text-primary',
        badge: 'badge-primary',
        select: 'select-primary',
    },
    in_progress: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
        select: 'select-warning',
    },
    done: {
        bg: 'bg-success',
        text: 'text-success',
        badge: 'badge-success',
        select: 'select-success',
    },
};

export type OrderStatus = keyof typeof statusToLabels;
export type PaymentStatus = keyof typeof paymentStatusToLabels;
export type AgentOrderStatus = keyof typeof agentStatusToLabels;

export const paymentStatusToLabels = {
    failed: 'Zlyhalo',
    failed_verification_ecdsa: 'Zlyhalo',
    failed_verification_hmac: 'Zlyhalo',
    success: 'Úspešné',
    pending: 'Čaká sa',
    deposit_paid: 'Záloha zaplatená',
    needs_extra_attention: 'Vyžaduje pozornosť',
};

export const statusToColor = {
    active: {
        bg: 'bg-primary',
        text: 'text-primary',
        badge: 'badge-primary',
        select: 'select-primary',
    },
    completed: {
        bg: 'bg-success',
        text: 'text-success',
        badge: 'badge-success',
        select: 'select-success',
    },
    canceled: {
        bg: 'bg-error',
        text: 'text-error',
        badge: 'badge-error',
        select: 'select-error',
    },
    draft: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
        select: 'select-warning',
    },
    cancelation_requested: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
        select: 'select-warning',
    },
    waiting_for_approval: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
        select: 'select-warning',
    },
    approved: {
        bg: 'bg-primary',
        text: 'text-primary',
        badge: 'badge-primary',
        select: 'select-primary',
    },
};

export const paymentStatusToColor = {
    failed: {
        bg: 'bg-error',
        text: 'text-error',
        badge: 'badge-error',
    },
    failed_verification_ecdsa: {
        bg: 'bg-error',
        text: 'text-error',
        badge: 'badge-error',
    },
    failed_verification_hmac: {
        bg: 'bg-error',
        text: 'text-error',
        badge: 'badge-error',
    },
    success: {
        bg: 'bg-success',
        text: 'text-success',
        badge: 'badge-success',
    },
    pending: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
    },
    deposit_paid: {
        bg: 'bg-primary',
        text: 'text-primary',
        badge: 'badge-primary',
    },
    needs_extra_attention: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
    },
};

export const travelOfficeMapping = {
    hydrotour: {
        name: 'Hydrotour',
        logo: 'https://www.hydrotour.sk/favicon.ico',
        email: 'info@hydrotour.sk',
        system: 'https://online.hydrotour.sk',
    },
    fischersk: {
        name: 'Fischer',
        logo: 'https://www.fischer.cz/favicon.ico',
        email: 'info@fischer.sk',
        system: 'https://ube.fischer.cz/#/search/',
    },
    kartagosk: {
        name: 'Kartago',
        logo: 'https://www.kartago.sk/KartagoSK/media/KartagoSK/logo/KartagoSK_favicon.svg',
        email: 'info@kartago.sk',
        system: 'https://ube.fischer.cz/#/search/',
    },
    solvex: {
        name: 'Solvex',
        logo: 'https://solvex.sk/uploads/35/files/logosolvexbase.svg',
        email: 'solvex@solvex.sk',
        system: 'https://online.solvex.sk/',
    },
    happy_travel: {
        name: 'Happy travel',
        logo: 'https://www.happytravel.sk/images/logo.png',
        email: 'info@happytravel.sk',
        system: 'https://online.happytravel.sk/',
    },
    satur: {
        name: 'Satur',
        logo: 'https://cdn.satur.sk/navbar/satur.svg',
        email: 'provizne@satur.sk',
        system: 'https://app.satur.sk/',
    },
};

export const orderActivityToLabel = {
    placed: 'Objednávka vytvorená',
    documents_generated: 'Dokumenty vygenerované',
    payment_started: 'Platba spustená',
    payment_failed: 'Platba zlyhala',
    payment_succeeded: 'Platba úspešná',
    closed: 'Objednávka uzavretá',
};
