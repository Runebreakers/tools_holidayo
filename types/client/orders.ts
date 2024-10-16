export interface OrderListItem {
    id: string;
    date: string;
    customer: {
        name: string;
        email: string;
        avatar: string;
    };
    businessCase: string;
    status:
        | 'active'
        | 'completed'
        | 'canceled'
        | 'draft'
        | 'cancelation_requested';
    paymentStatus:
        | 'failed'
        | 'failed_verification_ecdsa'
        | 'failed_verification_hmac'
        | 'success'
        | 'pending'
        | 'deposit_paid'
        | 'needs_extra_attention';
    price: string;
}

export const statusToLabels = {
    active: 'Vybavuje sa',
    completed: 'Vybavená',
    canceled: 'Stornovaná',
    draft: 'Návrh',
    cancelation_requested: 'Žiadosť o stornovanie',
};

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
    },
    completed: {
        bg: 'bg-success',
        text: 'text-success',
        badge: 'badge-success',
    },
    canceled: {
        bg: 'bg-error',
        text: 'text-error',
        badge: 'badge-error',
    },
    draft: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
    },
    cancelation_requested: {
        bg: 'bg-warning',
        text: 'text-warning',
        badge: 'badge-warning',
    },
};

export const paymentStatusToColor = {
    failed: {
        bg: 'bg-error',
        text: 'text-error',
    },
    failed_verification_ecdsa: {
        bg: 'bg-error',
        text: 'text-error',
    },
    failed_verification_hmac: {
        bg: 'bg-error',
        text: 'text-error',
    },
    success: {
        bg: 'bg-success',
        text: 'text-success',
    },
    pending: {
        bg: 'bg-warning',
        text: 'text-warning',
    },
    deposit_paid: {
        bg: 'bg-primary',
        text: 'text-primary',
    },
    needs_extra_attention: {
        bg: 'bg-warning',
        text: 'text-warning',
    },
};
