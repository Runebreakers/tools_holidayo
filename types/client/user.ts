import type {Database} from '~/types/database.types';

export type Account = Database['public']['Tables']['ACCOUNTS']['Row'];
export type Order = Database['public']['Tables']['ORDERS']['Row'] & {
    PAYMENTS_LOG: Database['public']['Tables']['PAYMENTS_LOG']['Row'][];
    ORDER_DETAILS: Database['public']['Tables']['ORDER_DETAILS']['Row'][];
};
export type Traveler =
    Database['public']['Tables']['ACCOUNTS_TRAVELERS']['Row'];
export type WishlistItem =
    Database['public']['Tables']['VACATIONS_WISHLIST']['Row'];
