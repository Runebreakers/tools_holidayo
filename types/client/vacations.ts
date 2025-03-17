export type Vacation = {
    vacation_id: number;
    hotel: {
        name: string;
        rating: string;
        country: string;
        city: string;
        photos: string[];
        startingPrice: string;
        hotelStars: string;
        latitude: string;
        longitude: string;
        id: string;
        urlSlug: string;
        status: string;
        nearby: {
            name: string;
            distance: string;
        }[];
        facilities: string[];
        description: string;
    };
    date_pools: {
        nights: number;
        end_date: string;
        price_from: number;
        start_date: string;
        date_pool_id: string;
        transportation: string;
        distinct_catering: string[];
        possible_adults_children_pairs: string[];
        travel_office: string;
        distinct_room_type: string[];
    }[];
};

export enum Badges {
    EXOTIKA = 'Exotika',
    NA_PLAZI = 'Na pláži',
    NA_HORACH = 'Na horách',
    HISTORICKY = 'Historický',
    MESTSKY = 'Mestský',
    RELAXACNY = 'Relaxačný',
    PRE_DETI = 'Pre Deti',
    LUXUSNY = 'Luxusný',
    EKOLOGICKY = 'Ekologický',
    DOBRODRUZNY = 'Dobrodružný',
    PRE_DOSPELYCH = 'Pre Dospelých',
}
