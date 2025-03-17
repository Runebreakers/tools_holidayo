export type Json =
    | string
    | number
    | boolean
    | null
    | {[key: string]: Json | undefined}
    | Json[];

export type Database = {
    graphql_public: {
        Tables: {
            [_ in never]: never;
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            graphql: {
                Args: {
                    operationName?: string;
                    query?: string;
                    variables?: Json;
                    extensions?: Json;
                };
                Returns: Json;
            };
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
    public: {
        Tables: {
            ACCOUNTS: {
                Row: {
                    account_role:
                        | Database['public']['Enums']['account_role']
                        | null;
                    avatar: string | null;
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    date_of_birth: string | null;
                    email: string | null;
                    first_name: string | null;
                    gender: string | null;
                    house_no: number | null;
                    last_name: string | null;
                    name: string | null;
                    phone: string | null;
                    province: string | null;
                    sb_user_id: string;
                    street_address: string | null;
                    zip: number | null;
                };
                Insert: {
                    account_role?:
                        | Database['public']['Enums']['account_role']
                        | null;
                    avatar?: string | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name?: string | null;
                    gender?: string | null;
                    house_no?: number | null;
                    last_name?: string | null;
                    name?: string | null;
                    phone?: string | null;
                    province?: string | null;
                    sb_user_id: string;
                    street_address?: string | null;
                    zip?: number | null;
                };
                Update: {
                    account_role?:
                        | Database['public']['Enums']['account_role']
                        | null;
                    avatar?: string | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name?: string | null;
                    gender?: string | null;
                    house_no?: number | null;
                    last_name?: string | null;
                    name?: string | null;
                    phone?: string | null;
                    province?: string | null;
                    sb_user_id?: string;
                    street_address?: string | null;
                    zip?: number | null;
                };
                Relationships: [];
            };
            ACCOUNTS_TRAVELERS: {
                Row: {
                    date_of_birth: string | null;
                    email: string | null;
                    first_name: string;
                    gender: string | null;
                    id: number;
                    last_name: string;
                    nationality: string | null;
                    phone_number: string | null;
                    sb_user_id: string;
                };
                Insert: {
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name: string;
                    gender?: string | null;
                    id?: number;
                    last_name: string;
                    nationality?: string | null;
                    phone_number?: string | null;
                    sb_user_id: string;
                };
                Update: {
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name?: string;
                    gender?: string | null;
                    id?: number;
                    last_name?: string;
                    nationality?: string | null;
                    phone_number?: string | null;
                    sb_user_id?: string;
                };
                Relationships: [];
            };
            BUSINESS_CASE_NOTES: {
                Row: {
                    business_case_id: number;
                    created_at: string;
                    id: number;
                    sb_agent_id: string;
                    text: string | null;
                };
                Insert: {
                    business_case_id: number;
                    created_at?: string;
                    id?: number;
                    sb_agent_id: string;
                    text?: string | null;
                };
                Update: {
                    business_case_id?: number;
                    created_at?: string;
                    id?: number;
                    sb_agent_id?: string;
                    text?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'BUSINESS_CASE_NOTES_business_case_id_fkey';
                        columns: ['business_case_id'];
                        isOneToOne: false;
                        referencedRelation: 'BUSINESS_CASES';
                        referencedColumns: ['id'];
                    },
                ];
            };
            BUSINESS_CASES: {
                Row: {
                    additional_note: string | null;
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    email: string | null;
                    gender: string | null;
                    id: number;
                    name: string | null;
                    order_id: number | null;
                    phone_number: string | null;
                    sb_agent_id: string;
                    sb_user_id: string | null;
                    status: Database['public']['Enums']['business_case_status'];
                    street: string | null;
                    streetnr: number | null;
                    surname: string | null;
                    zip: number | null;
                };
                Insert: {
                    additional_note?: string | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    email?: string | null;
                    gender?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    phone_number?: string | null;
                    sb_agent_id: string;
                    sb_user_id?: string | null;
                    status: Database['public']['Enums']['business_case_status'];
                    street?: string | null;
                    streetnr?: number | null;
                    surname?: string | null;
                    zip?: number | null;
                };
                Update: {
                    additional_note?: string | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    email?: string | null;
                    gender?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    phone_number?: string | null;
                    sb_agent_id?: string;
                    sb_user_id?: string | null;
                    status?: Database['public']['Enums']['business_case_status'];
                    street?: string | null;
                    streetnr?: number | null;
                    surname?: string | null;
                    zip?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'BUSINESS_CASES_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            BUSINESS_CASES_EVENTS: {
                Row: {
                    actor: Database['public']['Enums']['business_case_actor'];
                    business_case_id: number;
                    created_at: string;
                    id: number;
                    sb_agent_id: string;
                    text: string | null;
                    type:
                        | Database['public']['Enums']['business_case_type']
                        | null;
                };
                Insert: {
                    actor?: Database['public']['Enums']['business_case_actor'];
                    business_case_id: number;
                    created_at?: string;
                    id?: number;
                    sb_agent_id: string;
                    text?: string | null;
                    type?:
                        | Database['public']['Enums']['business_case_type']
                        | null;
                };
                Update: {
                    actor?: Database['public']['Enums']['business_case_actor'];
                    business_case_id?: number;
                    created_at?: string;
                    id?: number;
                    sb_agent_id?: string;
                    text?: string | null;
                    type?:
                        | Database['public']['Enums']['business_case_type']
                        | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'business_cases_events_business_case_id_fkey';
                        columns: ['business_case_id'];
                        isOneToOne: false;
                        referencedRelation: 'BUSINESS_CASES';
                        referencedColumns: ['id'];
                    },
                ];
            };
            CHAT: {
                Row: {
                    alias: string | null;
                    chat_id: string;
                    closed_by:
                        | Database['public']['Enums']['chat_closed_by']
                        | null;
                    created_at: string;
                    email: string | null;
                    id: number;
                    sb_user_id: string | null;
                    text: string;
                };
                Insert: {
                    alias?: string | null;
                    chat_id: string;
                    closed_by?:
                        | Database['public']['Enums']['chat_closed_by']
                        | null;
                    created_at?: string;
                    email?: string | null;
                    id?: number;
                    sb_user_id?: string | null;
                    text: string;
                };
                Update: {
                    alias?: string | null;
                    chat_id?: string;
                    closed_by?:
                        | Database['public']['Enums']['chat_closed_by']
                        | null;
                    created_at?: string;
                    email?: string | null;
                    id?: number;
                    sb_user_id?: string | null;
                    text?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'chat_sb_user_id_fkey';
                        columns: ['sb_user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            CHAT_STATUS: {
                Row: {
                    created_at: string;
                    id: number;
                    status: Database['public']['Enums']['chat_status'];
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    status?: Database['public']['Enums']['chat_status'];
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    status?: Database['public']['Enums']['chat_status'];
                };
                Relationships: [];
            };
            CONTACT_FORM_SUBMISSIONS: {
                Row: {
                    content: string | null;
                    created_at: string;
                    email: string | null;
                    full_name: string | null;
                    id: number;
                    phone: string | null;
                    sb_user_id: string | null;
                    subject: string | null;
                };
                Insert: {
                    content?: string | null;
                    created_at?: string;
                    email?: string | null;
                    full_name?: string | null;
                    id?: number;
                    phone?: string | null;
                    sb_user_id?: string | null;
                    subject?: string | null;
                };
                Update: {
                    content?: string | null;
                    created_at?: string;
                    email?: string | null;
                    full_name?: string | null;
                    id?: number;
                    phone?: string | null;
                    sb_user_id?: string | null;
                    subject?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'contact_form_submissions_sb_user_id_fkey';
                        columns: ['sb_user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            HOTEL_REVIEWS_GOOGLE: {
                Row: {
                    created_at: string;
                    external_id: string;
                    hotel_id: number | null;
                    id: number;
                    name: string | null;
                    photo_url: string | null;
                    publish_time: string | null;
                    rating: number | null;
                    text: string | null;
                };
                Insert: {
                    created_at?: string;
                    external_id: string;
                    hotel_id?: number | null;
                    id?: number;
                    name?: string | null;
                    photo_url?: string | null;
                    publish_time?: string | null;
                    rating?: number | null;
                    text?: string | null;
                };
                Update: {
                    created_at?: string;
                    external_id?: string;
                    hotel_id?: number | null;
                    id?: number;
                    name?: string | null;
                    photo_url?: string | null;
                    publish_time?: string | null;
                    rating?: number | null;
                    text?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'HOTEL_REVIEWS_GOOGLE_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'HOTEL_REVIEWS_GOOGLE_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                ];
            };
            HOTELS: {
                Row: {
                    badges: string[] | null;
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    current_water_weather: string | null;
                    description: string | null;
                    distance_airport: number | null;
                    distance_beach: number | null;
                    distance_city_center: number | null;
                    facilities: string[] | null;
                    generated_description: boolean | null;
                    generated_facilities: boolean | null;
                    hotel_stars: number | null;
                    html_meta_description: string | null;
                    html_meta_keywords: string | null;
                    html_meta_title: string | null;
                    id: number;
                    last_weather_update: number;
                    latitude: number | null;
                    location: unknown | null;
                    location_id: number | null;
                    longitude: number | null;
                    min_price: number | null;
                    monthly_weather_codes: string[] | null;
                    photos_urls: string[] | null;
                    photos_urls_cached: string[] | null;
                    rating: number | null;
                    rating_google: number | null;
                    recommended: boolean;
                    search_vector: unknown | null;
                    status: Database['public']['Enums']['hotel_status'];
                    storefront_order: number | null;
                    thumbnails_urls_cached: string[] | null;
                    title: string | null;
                    url_slag: string;
                    utilities: string[] | null;
                    weather: string[] | null;
                    weekly_forecast: string[] | null;
                    weekly_weather_codes: string[] | null;
                };
                Insert: {
                    badges?: string[] | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    facilities?: string[] | null;
                    generated_description?: boolean | null;
                    generated_facilities?: boolean | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    min_price?: number | null;
                    monthly_weather_codes?: string[] | null;
                    photos_urls?: string[] | null;
                    photos_urls_cached?: string[] | null;
                    rating?: number | null;
                    rating_google?: number | null;
                    recommended?: boolean;
                    search_vector?: unknown | null;
                    status?: Database['public']['Enums']['hotel_status'];
                    storefront_order?: number | null;
                    thumbnails_urls_cached?: string[] | null;
                    title?: string | null;
                    url_slag: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Update: {
                    badges?: string[] | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    facilities?: string[] | null;
                    generated_description?: boolean | null;
                    generated_facilities?: boolean | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    min_price?: number | null;
                    monthly_weather_codes?: string[] | null;
                    photos_urls?: string[] | null;
                    photos_urls_cached?: string[] | null;
                    rating?: number | null;
                    rating_google?: number | null;
                    recommended?: boolean;
                    search_vector?: unknown | null;
                    status?: Database['public']['Enums']['hotel_status'];
                    storefront_order?: number | null;
                    thumbnails_urls_cached?: string[] | null;
                    title?: string | null;
                    url_slag?: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'public_HOTELS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'public_HOTELS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
            HOTELS_EN: {
                Row: {
                    badges: string[] | null;
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    current_water_weather: string | null;
                    description: string | null;
                    distance_airport: number | null;
                    distance_beach: number | null;
                    distance_city_center: number | null;
                    facilities: string[] | null;
                    generated_description: boolean | null;
                    generated_facilities: boolean | null;
                    hotel_stars: number | null;
                    html_meta_description: string | null;
                    html_meta_keywords: string | null;
                    html_meta_title: string | null;
                    id: number;
                    last_weather_update: number;
                    latitude: number | null;
                    location: unknown | null;
                    location_id: number | null;
                    longitude: number | null;
                    monthly_weather_codes: string[] | null;
                    photos_urls: string[] | null;
                    photos_urls_cached: string[] | null;
                    rating: number | null;
                    rating_google: number | null;
                    recommended: boolean;
                    status: Database['public']['Enums']['hotel_status'];
                    storefront_order: number | null;
                    thumbnails_urls_cached: string[] | null;
                    title: string | null;
                    url_slag: string;
                    utilities: string[] | null;
                    weather: string[] | null;
                    weekly_forecast: string[] | null;
                    weekly_weather_codes: string[] | null;
                };
                Insert: {
                    badges?: string[] | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    facilities?: string[] | null;
                    generated_description?: boolean | null;
                    generated_facilities?: boolean | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    monthly_weather_codes?: string[] | null;
                    photos_urls?: string[] | null;
                    photos_urls_cached?: string[] | null;
                    rating?: number | null;
                    rating_google?: number | null;
                    recommended?: boolean;
                    status?: Database['public']['Enums']['hotel_status'];
                    storefront_order?: number | null;
                    thumbnails_urls_cached?: string[] | null;
                    title?: string | null;
                    url_slag: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Update: {
                    badges?: string[] | null;
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    facilities?: string[] | null;
                    generated_description?: boolean | null;
                    generated_facilities?: boolean | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    monthly_weather_codes?: string[] | null;
                    photos_urls?: string[] | null;
                    photos_urls_cached?: string[] | null;
                    rating?: number | null;
                    rating_google?: number | null;
                    recommended?: boolean;
                    status?: Database['public']['Enums']['hotel_status'];
                    storefront_order?: number | null;
                    thumbnails_urls_cached?: string[] | null;
                    title?: string | null;
                    url_slag?: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'HOTELS_EN_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'HOTELS_EN_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
            LOCATIONS_TIPS: {
                Row: {
                    categories: string[] | null;
                    created_at: string;
                    description: string | null;
                    id: number;
                    image: string | null;
                    image_cached: string | null;
                    latitude: string | null;
                    location: unknown | null;
                    locations: number[] | null;
                    longitude: string | null;
                    recommended: boolean | null;
                    tips_generated_date: string | null;
                    title: string | null;
                };
                Insert: {
                    categories?: string[] | null;
                    created_at?: string;
                    description?: string | null;
                    id?: number;
                    image?: string | null;
                    image_cached?: string | null;
                    latitude?: string | null;
                    location?: unknown | null;
                    locations?: number[] | null;
                    longitude?: string | null;
                    recommended?: boolean | null;
                    tips_generated_date?: string | null;
                    title?: string | null;
                };
                Update: {
                    categories?: string[] | null;
                    created_at?: string;
                    description?: string | null;
                    id?: number;
                    image?: string | null;
                    image_cached?: string | null;
                    latitude?: string | null;
                    location?: unknown | null;
                    locations?: number[] | null;
                    longitude?: string | null;
                    recommended?: boolean | null;
                    tips_generated_date?: string | null;
                    title?: string | null;
                };
                Relationships: [];
            };
            LOCATIONS_TRAVEL_TIMES: {
                Row: {
                    april: string | null;
                    august: string | null;
                    created_at: string;
                    december: string | null;
                    february: string | null;
                    id: number;
                    january: string | null;
                    july: string | null;
                    june: string | null;
                    location_id: number;
                    march: string | null;
                    may: string | null;
                    november: string | null;
                    october: string | null;
                    september: string | null;
                };
                Insert: {
                    april?: string | null;
                    august?: string | null;
                    created_at?: string;
                    december?: string | null;
                    february?: string | null;
                    id?: number;
                    january?: string | null;
                    july?: string | null;
                    june?: string | null;
                    location_id: number;
                    march?: string | null;
                    may?: string | null;
                    november?: string | null;
                    october?: string | null;
                    september?: string | null;
                };
                Update: {
                    april?: string | null;
                    august?: string | null;
                    created_at?: string;
                    december?: string | null;
                    february?: string | null;
                    id?: number;
                    january?: string | null;
                    july?: string | null;
                    june?: string | null;
                    location_id?: number;
                    march?: string | null;
                    may?: string | null;
                    november?: string | null;
                    october?: string | null;
                    september?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'fk_location';
                        columns: ['location_id'];
                        isOneToOne: true;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'fk_location';
                        columns: ['location_id'];
                        isOneToOne: true;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
            MASKS_FACILITIES: {
                Row: {
                    created_at: string;
                    facilities: string[] | null;
                    id: number;
                    name: string | null;
                };
                Insert: {
                    created_at?: string;
                    facilities?: string[] | null;
                    id?: number;
                    name?: string | null;
                };
                Update: {
                    created_at?: string;
                    facilities?: string[] | null;
                    id?: number;
                    name?: string | null;
                };
                Relationships: [];
            };
            NEWSLETTER: {
                Row: {
                    created_at: string;
                    email: string;
                    id: number;
                };
                Insert: {
                    created_at?: string;
                    email: string;
                    id?: number;
                };
                Update: {
                    created_at?: string;
                    email?: string;
                    id?: number;
                };
                Relationships: [];
            };
            ORDER_ACTIVITY: {
                Row: {
                    created_at: string;
                    id: number;
                    order_activity: Database['public']['Enums']['order_activity'];
                    order_id: number;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    order_activity: Database['public']['Enums']['order_activity'];
                    order_id: number;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    order_activity?: Database['public']['Enums']['order_activity'];
                    order_id?: number;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDER_ACTIVITY_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            ORDER_DETAILS: {
                Row: {
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    children_ages: string[] | null;
                    created_at: string;
                    date_from: string | null;
                    date_to: string | null;
                    departure_location: string | null;
                    external_id: string | null;
                    hotel_id: number | null;
                    id: number;
                    order_id: number | null;
                    room_type: string | null;
                    thumbnail: string | null;
                    transportation: string | null;
                    travel_office: string | null;
                    vacation_city: string | null;
                    vacation_country: string | null;
                    vacation_date_external_id: string;
                    vacation_external_id: string;
                    vacation_name: string | null;
                    vacation_slug: string | null;
                    vacation_stars: number | null;
                    vacation_thumbnail: string | null;
                };
                Insert: {
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    children_ages?: string[] | null;
                    created_at?: string;
                    date_from?: string | null;
                    date_to?: string | null;
                    departure_location?: string | null;
                    external_id?: string | null;
                    hotel_id?: number | null;
                    id?: number;
                    order_id?: number | null;
                    room_type?: string | null;
                    thumbnail?: string | null;
                    transportation?: string | null;
                    travel_office?: string | null;
                    vacation_city?: string | null;
                    vacation_country?: string | null;
                    vacation_date_external_id: string;
                    vacation_external_id: string;
                    vacation_name?: string | null;
                    vacation_slug?: string | null;
                    vacation_stars?: number | null;
                    vacation_thumbnail?: string | null;
                };
                Update: {
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    children_ages?: string[] | null;
                    created_at?: string;
                    date_from?: string | null;
                    date_to?: string | null;
                    departure_location?: string | null;
                    external_id?: string | null;
                    hotel_id?: number | null;
                    id?: number;
                    order_id?: number | null;
                    room_type?: string | null;
                    thumbnail?: string | null;
                    transportation?: string | null;
                    travel_office?: string | null;
                    vacation_city?: string | null;
                    vacation_country?: string | null;
                    vacation_date_external_id?: string;
                    vacation_external_id?: string;
                    vacation_name?: string | null;
                    vacation_slug?: string | null;
                    vacation_stars?: number | null;
                    vacation_thumbnail?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDER_DETAILS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'ORDER_DETAILS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'ORDER_DETAILS_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            ORDER_FLIGHT_DETAILS: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    order_id: number;
                    outbound_flight_code: string | null;
                    travel_office: string | null;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    order_id: number;
                    outbound_flight_code?: string | null;
                    travel_office?: string | null;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    order_id?: number;
                    outbound_flight_code?: string | null;
                    travel_office?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDER_FLIGHT_DETAILS_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            ORDER_OPTIONAL_PAYMENTS: {
                Row: {
                    created_at: string;
                    discounted_price: number | null;
                    external_id: string | null;
                    id: number;
                    name: string | null;
                    order_id: number | null;
                    price: number | null;
                };
                Insert: {
                    created_at?: string;
                    discounted_price?: number | null;
                    external_id?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    price?: number | null;
                };
                Update: {
                    created_at?: string;
                    discounted_price?: number | null;
                    external_id?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    price?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDER_INSURANCE_OPTIONS_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            ORDER_PAYMENTS: {
                Row: {
                    count: number | null;
                    created_at: string;
                    discounted_price: number | null;
                    external_id: string | null;
                    id: number;
                    name: string | null;
                    order_id: number | null;
                    price: number | null;
                };
                Insert: {
                    count?: number | null;
                    created_at?: string;
                    discounted_price?: number | null;
                    external_id?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    price?: number | null;
                };
                Update: {
                    count?: number | null;
                    created_at?: string;
                    discounted_price?: number | null;
                    external_id?: string | null;
                    id?: number;
                    name?: string | null;
                    order_id?: number | null;
                    price?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDER_PAYMENTS_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            ORDERING_PERSON: {
                Row: {
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    date_of_birth: string | null;
                    email: string | null;
                    first_name: string | null;
                    gender: string | null;
                    id: number;
                    last_name: string | null;
                    nationality: string | null;
                    order_id: number | null;
                    phone: string | null;
                    sb_user_id: string | null;
                    street: string | null;
                    zip: string | null;
                };
                Insert: {
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name?: string | null;
                    gender?: string | null;
                    id?: number;
                    last_name?: string | null;
                    nationality?: string | null;
                    order_id?: number | null;
                    phone?: string | null;
                    sb_user_id?: string | null;
                    street?: string | null;
                    zip?: string | null;
                };
                Update: {
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    date_of_birth?: string | null;
                    email?: string | null;
                    first_name?: string | null;
                    gender?: string | null;
                    id?: number;
                    last_name?: string | null;
                    nationality?: string | null;
                    order_id?: number | null;
                    phone?: string | null;
                    sb_user_id?: string | null;
                    street?: string | null;
                    zip?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDERING_PERSON_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'ORDERING_PERSON_sb_user_id_fkey1';
                        columns: ['sb_user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            ORDERS: {
                Row: {
                    agent_order_status:
                        | Database['public']['Enums']['agent_order_status']
                        | null;
                    booking_code: number | null;
                    created_at: string;
                    deposit_due: string | null;
                    deposit_price: number | null;
                    external_id: string | null;
                    external_insurance_id: string | null;
                    full_price: number;
                    hydrotour_discount_group: string | null;
                    id: number;
                    insurance: string | null;
                    insurance_price: number;
                    order_activity: Database['public']['Enums']['order_activity'];
                    payment_due: string | null;
                    payment_method: string | null;
                    payment_option:
                        | Database['public']['Enums']['order_payment_option']
                        | null;
                    payment_option_price: number | null;
                    payment_status:
                        | Database['public']['Enums']['payment_status']
                        | null;
                    reminded_at: string | null;
                    sb_user_id: string | null;
                    session_cookie: string | null;
                    session_id: string;
                    source: Database['public']['Enums']['source'] | null;
                    status: Database['public']['Enums']['order_status'];
                    total_discount: number | null;
                    travel_office: string;
                };
                Insert: {
                    agent_order_status?:
                        | Database['public']['Enums']['agent_order_status']
                        | null;
                    booking_code?: number | null;
                    created_at?: string;
                    deposit_due?: string | null;
                    deposit_price?: number | null;
                    external_id?: string | null;
                    external_insurance_id?: string | null;
                    full_price?: number;
                    hydrotour_discount_group?: string | null;
                    id?: never;
                    insurance?: string | null;
                    insurance_price?: number;
                    order_activity?: Database['public']['Enums']['order_activity'];
                    payment_due?: string | null;
                    payment_method?: string | null;
                    payment_option?:
                        | Database['public']['Enums']['order_payment_option']
                        | null;
                    payment_option_price?: number | null;
                    payment_status?:
                        | Database['public']['Enums']['payment_status']
                        | null;
                    reminded_at?: string | null;
                    sb_user_id?: string | null;
                    session_cookie?: string | null;
                    session_id: string;
                    source?: Database['public']['Enums']['source'] | null;
                    status?: Database['public']['Enums']['order_status'];
                    total_discount?: number | null;
                    travel_office?: string;
                };
                Update: {
                    agent_order_status?:
                        | Database['public']['Enums']['agent_order_status']
                        | null;
                    booking_code?: number | null;
                    created_at?: string;
                    deposit_due?: string | null;
                    deposit_price?: number | null;
                    external_id?: string | null;
                    external_insurance_id?: string | null;
                    full_price?: number;
                    hydrotour_discount_group?: string | null;
                    id?: never;
                    insurance?: string | null;
                    insurance_price?: number;
                    order_activity?: Database['public']['Enums']['order_activity'];
                    payment_due?: string | null;
                    payment_method?: string | null;
                    payment_option?:
                        | Database['public']['Enums']['order_payment_option']
                        | null;
                    payment_option_price?: number | null;
                    payment_status?:
                        | Database['public']['Enums']['payment_status']
                        | null;
                    reminded_at?: string | null;
                    sb_user_id?: string | null;
                    session_cookie?: string | null;
                    session_id?: string;
                    source?: Database['public']['Enums']['source'] | null;
                    status?: Database['public']['Enums']['order_status'];
                    total_discount?: number | null;
                    travel_office?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'ORDERS_sb_user_id_fkey1';
                        columns: ['sb_user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            PAYMENTS_LOG: {
                Row: {
                    amount: number;
                    booking_code: number;
                    card_number: string | null;
                    created_at: string;
                    iban: string | null;
                    id: number;
                    source: Database['public']['Enums']['payment_log_source'];
                    status: Database['public']['Enums']['payment_log_status'];
                    transaction_id: string;
                };
                Insert: {
                    amount: number;
                    booking_code: number;
                    card_number?: string | null;
                    created_at?: string;
                    iban?: string | null;
                    id?: number;
                    source?: Database['public']['Enums']['payment_log_source'];
                    status?: Database['public']['Enums']['payment_log_status'];
                    transaction_id: string;
                };
                Update: {
                    amount?: number;
                    booking_code?: number;
                    card_number?: string | null;
                    created_at?: string;
                    iban?: string | null;
                    id?: number;
                    source?: Database['public']['Enums']['payment_log_source'];
                    status?: Database['public']['Enums']['payment_log_status'];
                    transaction_id?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'payments_log_booking_code_fkey';
                        columns: ['booking_code'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['booking_code'];
                    },
                ];
            };
            POSTS_LOCATIONS_MAPPING: {
                Row: {
                    created_at: string;
                    location_id: number;
                    posts: Json | null;
                };
                Insert: {
                    created_at?: string;
                    location_id: number;
                    posts?: Json | null;
                };
                Update: {
                    created_at?: string;
                    location_id?: number;
                    posts?: Json | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'POSTS_LOCATIONS_MAPPING_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: true;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'POSTS_LOCATIONS_MAPPING_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: true;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
            SATUR_ID_BLACKLIST: {
                Row: {
                    created_at: string;
                    id: number;
                    satur_external_id: string;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    satur_external_id: string;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    satur_external_id?: string;
                };
                Relationships: [];
            };
            SATUR_KEY_VALUE: {
                Row: {
                    created_at: string;
                    id: number;
                    key: string | null;
                    long: string | null;
                    short: string | null;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    key?: string | null;
                    long?: string | null;
                    short?: string | null;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    key?: string | null;
                    long?: string | null;
                    short?: string | null;
                };
                Relationships: [];
            };
            SATUR_VACATIONS_DATES_MAPPING: {
                Row: {
                    created_at: string;
                    id: number;
                    term_id: string;
                    vacation_id: number;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    term_id: string;
                    vacation_id: number;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    term_id?: string;
                    vacation_id?: number;
                };
                Relationships: [
                    {
                        foreignKeyName: 'satur_vacations_dates_mapping_vacation_id_fkey';
                        columns: ['vacation_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATIONS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            spatial_ref_sys: {
                Row: {
                    auth_name: string | null;
                    auth_srid: number | null;
                    proj4text: string | null;
                    srid: number;
                    srtext: string | null;
                };
                Insert: {
                    auth_name?: string | null;
                    auth_srid?: number | null;
                    proj4text?: string | null;
                    srid: number;
                    srtext?: string | null;
                };
                Update: {
                    auth_name?: string | null;
                    auth_srid?: number | null;
                    proj4text?: string | null;
                    srid?: number;
                    srtext?: string | null;
                };
                Relationships: [];
            };
            STORIES: {
                Row: {
                    active_from: string;
                    active_until: string;
                    created_at: string;
                    deeplink: string | null;
                    description: string | null;
                    id: string;
                    page_title: string | null;
                    photo: string;
                    redirect_url: string | null;
                    thumbnail_photo: string;
                    title: string;
                };
                Insert: {
                    active_from: string;
                    active_until: string;
                    created_at?: string;
                    deeplink?: string | null;
                    description?: string | null;
                    id?: string;
                    page_title?: string | null;
                    photo: string;
                    redirect_url?: string | null;
                    thumbnail_photo: string;
                    title: string;
                };
                Update: {
                    active_from?: string;
                    active_until?: string;
                    created_at?: string;
                    deeplink?: string | null;
                    description?: string | null;
                    id?: string;
                    page_title?: string | null;
                    photo?: string;
                    redirect_url?: string | null;
                    thumbnail_photo?: string;
                    title?: string;
                };
                Relationships: [];
            };
            TAILORED_VACATIONS_SUBMISSION: {
                Row: {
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
                };
                Insert: {
                    airport?: string | null;
                    bus_stop?: string | null;
                    business_case_id?: number | null;
                    created_at?: string;
                    dates?: string | null;
                    destination?: string | null;
                    email?: string | null;
                    full_name?: string | null;
                    id?: number;
                    max_price?: string | null;
                    meal?: string | null;
                    message?: string | null;
                    min_stars?: number | null;
                    phone?: string | null;
                    room?: string | null;
                    sb_user_id?: string | null;
                    transport?: string | null;
                    travelers?: string | null;
                };
                Update: {
                    airport?: string | null;
                    bus_stop?: string | null;
                    business_case_id?: number | null;
                    created_at?: string;
                    dates?: string | null;
                    destination?: string | null;
                    email?: string | null;
                    full_name?: string | null;
                    id?: number;
                    max_price?: string | null;
                    meal?: string | null;
                    message?: string | null;
                    min_stars?: number | null;
                    phone?: string | null;
                    room?: string | null;
                    sb_user_id?: string | null;
                    transport?: string | null;
                    travelers?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'TAILORED_VACATIONS_SUBMISSION_business_case_id_fkey';
                        columns: ['business_case_id'];
                        isOneToOne: false;
                        referencedRelation: 'BUSINESS_CASES';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'tailored_vacations_submission_sb_user_id_fkey';
                        columns: ['sb_user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            TB_TOKENS: {
                Row: {
                    access_token: string;
                    created_at: string;
                    id: number;
                    refresh_token: string;
                };
                Insert: {
                    access_token: string;
                    created_at?: string;
                    id?: number;
                    refresh_token: string;
                };
                Update: {
                    access_token?: string;
                    created_at?: string;
                    id?: number;
                    refresh_token?: string;
                };
                Relationships: [];
            };
            TRAVELERS: {
                Row: {
                    date_of_birth: string;
                    first_name: string;
                    gender: string;
                    id: number;
                    last_name: string;
                    nationality: string;
                    order_id: number | null;
                    sb_user_id: string | null;
                };
                Insert: {
                    date_of_birth: string;
                    first_name: string;
                    gender: string;
                    id?: number;
                    last_name: string;
                    nationality: string;
                    order_id?: number | null;
                    sb_user_id?: string | null;
                };
                Update: {
                    date_of_birth?: string;
                    first_name?: string;
                    gender?: string;
                    id?: number;
                    last_name?: string;
                    nationality?: string;
                    order_id?: number | null;
                    sb_user_id?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'TRAVELERS_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'ORDERS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            URL_SHORTENER: {
                Row: {
                    created_at: string;
                    id: number;
                    long_url: string;
                    token: string;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    long_url: string;
                    token: string;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    long_url?: string;
                    token?: string;
                };
                Relationships: [];
            };
            VACATION_DATES: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATION_DATES_vacation_id_fkey';
                        columns: ['vacation_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATIONS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            VACATION_DATES_FISCHERSK: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_HYDROTOUR: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_KARTAGOSK: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'vacation_dates_pools_vacation_id_fkey';
                        columns: ['vacation_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATIONS';
                        referencedColumns: ['id'];
                    },
                ];
            };
            VACATION_DATES_POOLS_FISCHERSK: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS_FISCHERSK: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS_HYDROTOUR: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS_KARTAGOSK: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS_SATUR: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_FLIGHTS_TURANCAR: {
                Row: {
                    airport_from_at_destination: string | null;
                    airport_from_at_home: string | null;
                    airport_to_at_destination: string | null;
                    airport_to_at_home: string | null;
                    arrival_time_at_destination: string | null;
                    arrival_time_at_home: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination: string | null;
                    departure_time_at_home: string | null;
                    flight_length_from_destination: number | null;
                    flight_length_to_destination: number | null;
                    flight_line_to_destination: string | null;
                    flight_line_to_home: string | null;
                    flight_number_to_destination: string | null;
                    flight_number_to_home: string | null;
                    id: number;
                    inbound_flight_code: string | null;
                    outbound_flight_code: string | null;
                    travel_office: string;
                };
                Insert: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at: string;
                    date_pool_id: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office: string;
                };
                Update: {
                    airport_from_at_destination?: string | null;
                    airport_from_at_home?: string | null;
                    airport_to_at_destination?: string | null;
                    airport_to_at_home?: string | null;
                    arrival_time_at_destination?: string | null;
                    arrival_time_at_home?: string | null;
                    created_at?: string;
                    date_pool_id?: string;
                    departure_time_at_destination?: string | null;
                    departure_time_at_home?: string | null;
                    flight_length_from_destination?: number | null;
                    flight_length_to_destination?: number | null;
                    flight_line_to_destination?: string | null;
                    flight_line_to_home?: string | null;
                    flight_number_to_destination?: string | null;
                    flight_number_to_home?: string | null;
                    id?: number;
                    inbound_flight_code?: string | null;
                    outbound_flight_code?: string | null;
                    travel_office?: string;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_HYDROTOUR: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_KARTAGOSK: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_SATUR: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_POOLS_TURANCAR: {
                Row: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
                Insert: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Update: {
                    created_at?: string;
                    date_pool_id?: string;
                    distinct_catering?: string[] | null;
                    distinct_room_type?: string[] | null;
                    end_date?: string | null;
                    id?: number;
                    last_minute?: boolean;
                    max_adults?: number | null;
                    max_children?: number | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    possible_adults_children_pairs?: string[] | null;
                    price_from?: number | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    type?:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_SATUR: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_TURANCAR: {
                Row: {
                    addons: Json | null;
                    adults: number | null;
                    catering: string | null;
                    children: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price: number | null;
                    end_date: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities: string[] | null;
                    id: number;
                    image_url: string | null;
                    modified_at: string | null;
                    nights: number | null;
                    price: number | null;
                    room_type: string | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    vacation_id: number | null;
                };
                Insert: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at: string;
                    date_pool_id: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id: string;
                    external_id: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Update: {
                    addons?: Json | null;
                    adults?: number | null;
                    catering?: string | null;
                    children?: number | null;
                    created_at?: string;
                    date_pool_id?: string;
                    discounted_price?: number | null;
                    end_date?: string | null;
                    external_date_id?: string;
                    external_id?: string;
                    facilities?: string[] | null;
                    id?: number;
                    image_url?: string | null;
                    modified_at?: string | null;
                    nights?: number | null;
                    price?: number | null;
                    room_type?: string | null;
                    start_date?: string | null;
                    transportation?: string | null;
                    travel_office?: string;
                    vacation_id?: number | null;
                };
                Relationships: [];
            };
            VACATION_DATES_URLS: {
                Row: {
                    created_at: string;
                    hotel_slug: string | null;
                    id: number;
                    token: string;
                    tour_ids: string[];
                };
                Insert: {
                    created_at?: string;
                    hotel_slug?: string | null;
                    id?: number;
                    token: string;
                    tour_ids: string[];
                };
                Update: {
                    created_at?: string;
                    hotel_slug?: string | null;
                    id?: number;
                    token?: string;
                    tour_ids?: string[];
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATION_DATES_URLS_hotel_slug_fkey';
                        columns: ['hotel_slug'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['url_slag'];
                    },
                    {
                        foreignKeyName: 'VACATION_DATES_URLS_hotel_slug_fkey';
                        columns: ['hotel_slug'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['url_slag'];
                    },
                ];
            };
            VACATION_LOCATIONS: {
                Row: {
                    continent: string | null;
                    country: string | null;
                    created_at: string;
                    currency: string | null;
                    current_water_weather: string | null;
                    description: string | null;
                    flight_length_from_svk: string | null;
                    image_alt: string | null;
                    image_url: string | null;
                    language: string | null;
                    last_weather_update: number | null;
                    latitude: string | null;
                    location_id: number;
                    longitude: string | null;
                    main_city: string | null;
                    modified: string | null;
                    monthly_weather_codes: string[] | null;
                    name: string | null;
                    parent_location_id: number | null;
                    religion: string[] | null;
                    seo_fullhead: string | null;
                    time_offset_from_svk: string | null;
                    tips_generated_date: string | null;
                    url_slug: string;
                    weather: string[] | null;
                    weekly_forecast: string[] | null;
                    weekly_weather_codes: string[] | null;
                };
                Insert: {
                    continent?: string | null;
                    country?: string | null;
                    created_at?: string;
                    currency?: string | null;
                    current_water_weather?: string | null;
                    description?: string | null;
                    flight_length_from_svk?: string | null;
                    image_alt?: string | null;
                    image_url?: string | null;
                    language?: string | null;
                    last_weather_update?: number | null;
                    latitude?: string | null;
                    location_id: number;
                    longitude?: string | null;
                    main_city?: string | null;
                    modified?: string | null;
                    monthly_weather_codes?: string[] | null;
                    name?: string | null;
                    parent_location_id?: number | null;
                    religion?: string[] | null;
                    seo_fullhead?: string | null;
                    time_offset_from_svk?: string | null;
                    tips_generated_date?: string | null;
                    url_slug: string;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Update: {
                    continent?: string | null;
                    country?: string | null;
                    created_at?: string;
                    currency?: string | null;
                    current_water_weather?: string | null;
                    description?: string | null;
                    flight_length_from_svk?: string | null;
                    image_alt?: string | null;
                    image_url?: string | null;
                    language?: string | null;
                    last_weather_update?: number | null;
                    latitude?: string | null;
                    location_id?: number;
                    longitude?: string | null;
                    main_city?: string | null;
                    modified?: string | null;
                    monthly_weather_codes?: string[] | null;
                    name?: string | null;
                    parent_location_id?: number | null;
                    religion?: string[] | null;
                    seo_fullhead?: string | null;
                    time_offset_from_svk?: string | null;
                    tips_generated_date?: string | null;
                    url_slug?: string;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Relationships: [];
            };
            VACATION_REVIEWS: {
                Row: {
                    accomodation: number | null;
                    account_id: number | null;
                    catering: number | null;
                    created_at: string;
                    hotel_id: number | null;
                    id: number;
                    rating: number | null;
                    status: Database['public']['Enums']['review_status'];
                    surroundings: number | null;
                    text: string | null;
                    user_id: string | null;
                    value_for_price: number | null;
                };
                Insert: {
                    accomodation?: number | null;
                    account_id?: number | null;
                    catering?: number | null;
                    created_at?: string;
                    hotel_id?: number | null;
                    id?: number;
                    rating?: number | null;
                    status?: Database['public']['Enums']['review_status'];
                    surroundings?: number | null;
                    text?: string | null;
                    user_id?: string | null;
                    value_for_price?: number | null;
                };
                Update: {
                    accomodation?: number | null;
                    account_id?: number | null;
                    catering?: number | null;
                    created_at?: string;
                    hotel_id?: number | null;
                    id?: number;
                    rating?: number | null;
                    status?: Database['public']['Enums']['review_status'];
                    surroundings?: number | null;
                    text?: string | null;
                    user_id?: string | null;
                    value_for_price?: number | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATION_REVIEWS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATION_REVIEWS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATION_REVIEWS_user_id_fkey';
                        columns: ['user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            VACATIONS: {
                Row: {
                    city: string | null;
                    country: string | null;
                    created_at: string;
                    current_water_weather: string | null;
                    description: string | null;
                    distance_airport: number | null;
                    distance_beach: number | null;
                    distance_city_center: number | null;
                    external_id: string | null;
                    facilities: string[] | null;
                    hotel_id: number | null;
                    hotel_stars: number | null;
                    html_meta_description: string | null;
                    html_meta_keywords: string | null;
                    html_meta_title: string | null;
                    id: number;
                    last_weather_update: number;
                    latitude: number | null;
                    location: unknown | null;
                    location_description: string | null;
                    location_id: number | null;
                    longitude: number | null;
                    min_price: number | null;
                    photos_urls: string[] | null;
                    rating: number | null;
                    thumbnail_photos_urls: string[] | null;
                    title: string | null;
                    travel_office: string | null;
                    url_slag: string;
                    utilities: string[] | null;
                    weather: string[] | null;
                    weekly_forecast: string[] | null;
                    weekly_weather_codes: string[] | null;
                };
                Insert: {
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    external_id?: string | null;
                    facilities?: string[] | null;
                    hotel_id?: number | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_description?: string | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    min_price?: number | null;
                    photos_urls?: string[] | null;
                    rating?: number | null;
                    thumbnail_photos_urls?: string[] | null;
                    title?: string | null;
                    travel_office?: string | null;
                    url_slag: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Update: {
                    city?: string | null;
                    country?: string | null;
                    created_at?: string;
                    current_water_weather?: string | null;
                    description?: string | null;
                    distance_airport?: number | null;
                    distance_beach?: number | null;
                    distance_city_center?: number | null;
                    external_id?: string | null;
                    facilities?: string[] | null;
                    hotel_id?: number | null;
                    hotel_stars?: number | null;
                    html_meta_description?: string | null;
                    html_meta_keywords?: string | null;
                    html_meta_title?: string | null;
                    id?: number;
                    last_weather_update?: number;
                    latitude?: number | null;
                    location?: unknown | null;
                    location_description?: string | null;
                    location_id?: number | null;
                    longitude?: number | null;
                    min_price?: number | null;
                    photos_urls?: string[] | null;
                    rating?: number | null;
                    thumbnail_photos_urls?: string[] | null;
                    title?: string | null;
                    travel_office?: string | null;
                    url_slag?: string;
                    utilities?: string[] | null;
                    weather?: string[] | null;
                    weekly_forecast?: string[] | null;
                    weekly_weather_codes?: string[] | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'public_VACATIONS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'public_VACATIONS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
            VACATIONS_FACILITIES: {
                Row: {
                    category: string | null;
                    client_order: number | null;
                    created_at: string;
                    icon: string;
                    id: number;
                    name: string | null;
                };
                Insert: {
                    category?: string | null;
                    client_order?: number | null;
                    created_at?: string;
                    icon?: string;
                    id?: number;
                    name?: string | null;
                };
                Update: {
                    category?: string | null;
                    client_order?: number | null;
                    created_at?: string;
                    icon?: string;
                    id?: number;
                    name?: string | null;
                };
                Relationships: [];
            };
            VACATIONS_QA_POSTS: {
                Row: {
                    created_at: string;
                    id: number;
                    status: Database['public']['Enums']['review_status'] | null;
                    text: string | null;
                    thread_id: number;
                    user_id: string | null;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    status?:
                        | Database['public']['Enums']['review_status']
                        | null;
                    text?: string | null;
                    thread_id: number;
                    user_id?: string | null;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    status?:
                        | Database['public']['Enums']['review_status']
                        | null;
                    text?: string | null;
                    thread_id?: number;
                    user_id?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATIONS_QA_POSTS_thread_id_fkey';
                        columns: ['thread_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATIONS_QA_THREADS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_QA_POSTS_user_id_fkey';
                        columns: ['user_id'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            VACATIONS_QA_THREADS: {
                Row: {
                    created_at: string;
                    hotel_id: number;
                    id: number;
                    started_by: string | null;
                };
                Insert: {
                    created_at?: string;
                    hotel_id: number;
                    id?: number;
                    started_by?: string | null;
                };
                Update: {
                    created_at?: string;
                    hotel_id?: number;
                    id?: number;
                    started_by?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATIONS_QA_THREADS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_QA_THREADS_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_QA_THREADS_started_by_fkey';
                        columns: ['started_by'];
                        isOneToOne: false;
                        referencedRelation: 'ACCOUNTS';
                        referencedColumns: ['sb_user_id'];
                    },
                ];
            };
            VACATIONS_TRANSPORTATION: {
                Row: {
                    created_at: string;
                    id: number;
                    key: string;
                    station_location: string | null;
                    type:
                        | Database['public']['Enums']['transportation_type']
                        | null;
                };
                Insert: {
                    created_at?: string;
                    id?: number;
                    key: string;
                    station_location?: string | null;
                    type?:
                        | Database['public']['Enums']['transportation_type']
                        | null;
                };
                Update: {
                    created_at?: string;
                    id?: number;
                    key?: string;
                    station_location?: string | null;
                    type?:
                        | Database['public']['Enums']['transportation_type']
                        | null;
                };
                Relationships: [];
            };
            VACATIONS_WISHLIST: {
                Row: {
                    created_at: string;
                    hotel_id: number;
                    id: number;
                    sb_user_id: string;
                };
                Insert: {
                    created_at?: string;
                    hotel_id: number;
                    id?: number;
                    sb_user_id: string;
                };
                Update: {
                    created_at?: string;
                    hotel_id?: number;
                    id?: number;
                    sb_user_id?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'VACATIONS_WISHLIST_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'HOTELS';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'VACATIONS_WISHLIST_hotel_id_fkey';
                        columns: ['hotel_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacations_aggregated_dates_new';
                        referencedColumns: ['id'];
                    },
                ];
            };
        };
        Views: {
            geography_columns: {
                Row: {
                    coord_dimension: number | null;
                    f_geography_column: unknown | null;
                    f_table_catalog: unknown | null;
                    f_table_name: unknown | null;
                    f_table_schema: unknown | null;
                    srid: number | null;
                    type: string | null;
                };
                Relationships: [];
            };
            geometry_columns: {
                Row: {
                    coord_dimension: number | null;
                    f_geometry_column: unknown | null;
                    f_table_catalog: string | null;
                    f_table_name: unknown | null;
                    f_table_schema: unknown | null;
                    srid: number | null;
                    type: string | null;
                };
                Insert: {
                    coord_dimension?: number | null;
                    f_geometry_column?: unknown | null;
                    f_table_catalog?: string | null;
                    f_table_name?: unknown | null;
                    f_table_schema?: unknown | null;
                    srid?: number | null;
                    type?: string | null;
                };
                Update: {
                    coord_dimension?: number | null;
                    f_geometry_column?: unknown | null;
                    f_table_catalog?: string | null;
                    f_table_name?: unknown | null;
                    f_table_schema?: unknown | null;
                    srid?: number | null;
                    type?: string | null;
                };
                Relationships: [];
            };
            location_tips_categories: {
                Row: {
                    unnest: string | null;
                };
                Relationships: [];
            };
            vacation_count_per_location: {
                Row: {
                    continent: string | null;
                    image_alt: string | null;
                    image_url: string | null;
                    location_id: number | null;
                    name: string | null;
                    number_of_tips: number | null;
                    parent_location_id: number | null;
                    url_slug: string | null;
                    vacation_count: number | null;
                };
                Relationships: [];
            };
            vacations_aggregated_dates_new: {
                Row: {
                    badges: string[] | null;
                    catering: string[] | null;
                    city: string | null;
                    country: string | null;
                    created_at: string | null;
                    current_water_weather: string | null;
                    description: string | null;
                    distance_airport: number | null;
                    distance_beach: number | null;
                    distance_city_center: number | null;
                    facilities: string[] | null;
                    hotel_stars: number | null;
                    html_meta_description: string | null;
                    html_meta_keywords: string | null;
                    html_meta_title: string | null;
                    id: number | null;
                    last_weather_update: number | null;
                    latitude: number | null;
                    location_description: string | null;
                    location_id: number | null;
                    longitude: number | null;
                    max_adults: number | null;
                    max_children: number | null;
                    max_end_date: string | null;
                    max_nights: number | null;
                    min_nights: number | null;
                    min_price: number | null;
                    min_start_date: string | null;
                    photos_urls: string[] | null;
                    rating: number | null;
                    recommended: boolean | null;
                    status: Database['public']['Enums']['hotel_status'] | null;
                    storefront_order: number | null;
                    thumbnails_urls_cached: string[] | null;
                    title: string | null;
                    transportation: string | null;
                    url_slag: string | null;
                    utilities: string[] | null;
                    weather: string[] | null;
                    weekly_forecast: string[] | null;
                    weekly_weather_codes: string[] | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'public_HOTELS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'vacation_count_per_location';
                        referencedColumns: ['location_id'];
                    },
                    {
                        foreignKeyName: 'public_HOTELS_location_id_fkey';
                        columns: ['location_id'];
                        isOneToOne: false;
                        referencedRelation: 'VACATION_LOCATIONS';
                        referencedColumns: ['location_id'];
                    },
                ];
            };
        };
        Functions: {
            _postgis_deprecate: {
                Args: {
                    oldname: string;
                    newname: string;
                    version: string;
                };
                Returns: undefined;
            };
            _postgis_index_extent: {
                Args: {
                    tbl: unknown;
                    col: string;
                };
                Returns: unknown;
            };
            _postgis_pgsql_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            _postgis_scripts_pgsql_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            _postgis_selectivity: {
                Args: {
                    tbl: unknown;
                    att_name: string;
                    geom: unknown;
                    mode?: string;
                };
                Returns: number;
            };
            _st_3dintersects: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_bestsrid: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            _st_concavehull: {
                Args: {
                    param_inputgeom: unknown;
                };
                Returns: unknown;
            };
            _st_contains: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_containsproperly: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_coveredby:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: boolean;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: boolean;
                  };
            _st_covers:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: boolean;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: boolean;
                  };
            _st_crosses: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_dwithin: {
                Args: {
                    geog1: unknown;
                    geog2: unknown;
                    tolerance: number;
                    use_spheroid?: boolean;
                };
                Returns: boolean;
            };
            _st_equals: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_intersects: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_linecrossingdirection: {
                Args: {
                    line1: unknown;
                    line2: unknown;
                };
                Returns: number;
            };
            _st_longestline: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            _st_maxdistance: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            _st_orderingequals: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_overlaps: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_pointoutside: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            _st_sortablehash: {
                Args: {
                    geom: unknown;
                };
                Returns: number;
            };
            _st_touches: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            _st_voronoi: {
                Args: {
                    g1: unknown;
                    clip?: unknown;
                    tolerance?: number;
                    return_polygons?: boolean;
                };
                Returns: unknown;
            };
            _st_within: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            addauth: {
                Args: {
                    '': string;
                };
                Returns: boolean;
            };
            addgeometrycolumn:
                | {
                      Args: {
                          catalog_name: string;
                          schema_name: string;
                          table_name: string;
                          column_name: string;
                          new_srid_in: number;
                          new_type: string;
                          new_dim: number;
                          use_typmod?: boolean;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          schema_name: string;
                          table_name: string;
                          column_name: string;
                          new_srid: number;
                          new_type: string;
                          new_dim: number;
                          use_typmod?: boolean;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          table_name: string;
                          column_name: string;
                          new_srid: number;
                          new_type: string;
                          new_dim: number;
                          use_typmod?: boolean;
                      };
                      Returns: string;
                  };
            box:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            box2d:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            box2d_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box2d_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box2df_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box2df_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box3d:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            box3d_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box3d_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            box3dtobox: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            bytea:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            calculate_total_rating: {
                Args: {
                    vacationid: number;
                };
                Returns: {
                    totalrating: number;
                    accomodationavg: number;
                    cateringavg: number;
                    surroundingsavg: number;
                    valueforpriceavg: number;
                }[];
            };
            delete_older_duplicate_vacation_locations: {
                Args: Record<PropertyKey, never>;
                Returns: undefined;
            };
            disablelongtransactions: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            dropgeometrycolumn:
                | {
                      Args: {
                          catalog_name: string;
                          schema_name: string;
                          table_name: string;
                          column_name: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          schema_name: string;
                          table_name: string;
                          column_name: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          table_name: string;
                          column_name: string;
                      };
                      Returns: string;
                  };
            dropgeometrytable:
                | {
                      Args: {
                          catalog_name: string;
                          schema_name: string;
                          table_name: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          schema_name: string;
                          table_name: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          table_name: string;
                      };
                      Returns: string;
                  };
            enablelongtransactions: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            equals: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geography:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            geography_analyze: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            geography_gist_compress: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geography_gist_decompress: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geography_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geography_send: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            geography_spgist_compress_nd: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geography_typmod_in: {
                Args: {
                    '': unknown[];
                };
                Returns: number;
            };
            geography_typmod_out: {
                Args: {
                    '': number;
                };
                Returns: unknown;
            };
            geometry:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            geometry_above: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_analyze: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            geometry_below: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_cmp: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            geometry_contained_3d: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_contains: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_contains_3d: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_distance_box: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            geometry_distance_centroid: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            geometry_eq: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_ge: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_gist_compress_2d: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_gist_compress_nd: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_gist_decompress_2d: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_gist_decompress_nd: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_gist_sortsupport_2d: {
                Args: {
                    '': unknown;
                };
                Returns: undefined;
            };
            geometry_gt: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_hash: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            geometry_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_le: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_left: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_lt: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_overabove: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_overbelow: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_overlaps: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_overlaps_3d: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_overleft: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_overright: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_recv: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_right: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_same: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_same_3d: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometry_send: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            geometry_sortsupport: {
                Args: {
                    '': unknown;
                };
                Returns: undefined;
            };
            geometry_spgist_compress_2d: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_spgist_compress_3d: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_spgist_compress_nd: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            geometry_typmod_in: {
                Args: {
                    '': unknown[];
                };
                Returns: number;
            };
            geometry_typmod_out: {
                Args: {
                    '': number;
                };
                Returns: unknown;
            };
            geometry_within: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            geometrytype:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            geomfromewkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            geomfromewkt: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            get_chats_by_chat_id: {
                Args: {
                    p_offset: number;
                    p_limit: number;
                };
                Returns: {
                    chat_id: string;
                    alias: string;
                    email: string;
                    last_message: string;
                    created_at: string;
                }[];
            };
            get_distinct_country_city: {
                Args: {
                    _adults: number;
                    _children: number;
                };
                Returns: string[];
            };
            get_filtered_vacation_date_pools: {
                Args: {
                    _location?: string[];
                    _transportation?: string[];
                    _adults?: number;
                    _children?: number;
                    _min_price?: number;
                    _max_price?: number;
                    _start_date?: string;
                    _end_date?: string;
                    _hotel_stars?: number[];
                    _distance_beach?: number;
                    _distance_center?: number;
                    _distance_airport?: number;
                    _facilities?: string[];
                    _catering?: string[];
                    _vacation_type?: string[];
                    _min_nights?: number;
                    _max_nights?: number;
                    _sort_by?: string;
                    _exact_dates?: boolean;
                    _limit?: number;
                    _offset?: number;
                };
                Returns: {
                    vacation_id: number;
                    hotel: Json;
                    date_pools: Json;
                }[];
            };
            get_min_price_for_vacation_ids: {
                Args: {
                    vacationids: number[];
                };
                Returns: {
                    vacation_id: number;
                    min_price: number;
                }[];
            };
            get_proj4_from_srid: {
                Args: {
                    '': number;
                };
                Returns: string;
            };
            get_total_chats_count: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    count: number;
                }[];
            };
            get_unique_catering_options: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    catering: string;
                }[];
            };
            get_unique_country_city_pairs_vacations: {
                Args: Record<PropertyKey, never>;
                Returns: string[];
            };
            get_unique_facilities_options: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    facilities: string[];
                }[];
            };
            get_unique_hotel_name_options: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    title: string;
                }[];
            };
            get_unique_room_type_options: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    room_type: string;
                }[];
            };
            get_unique_transportation_vacation_dates: {
                Args: Record<PropertyKey, never>;
                Returns: string[];
            };
            get_unique_travel_office_options: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    travel_office: string;
                }[];
            };
            get_unique_values:
                | {
                      Args: {
                          column_name: string;
                      };
                      Returns: string[];
                  }
                | {
                      Args: {
                          column_name: string;
                          vacationid: number;
                      };
                      Returns: string[];
                  };
            get_unique_values_any: {
                Args: {
                    column_name: string;
                    vacation_id: number;
                };
                Returns: {
                    unique_value: string;
                }[];
            };
            get_unique_values_vacations_varchar: {
                Args: {
                    column_name: string;
                };
                Returns: string[];
            };
            get_unique_values_varchar:
                | {
                      Args: {
                          column_name: string;
                      };
                      Returns: string[];
                  }
                | {
                      Args: {
                          column_name: string;
                          vacationid: number;
                      };
                      Returns: string[];
                  };
            get_vacation_dates_min_max: {
                Args: {
                    vacationid: number;
                };
                Returns: {
                    min_date_from: string;
                    max_date_to: string;
                }[];
            };
            get_vacation_dates_pagination: {
                Args: {
                    _vacation_id: string;
                    _adults: number;
                    _children: number;
                    _transportation: string;
                    _catering: string;
                    _month: string;
                    _page: number;
                    _pagesize: number;
                };
                Returns: {
                    date_pool_id: string;
                    id: string;
                    start_date: string;
                    end_date: string;
                    room_type: string;
                    catering: string;
                    transportation: string;
                    price: number;
                    discounted_price: number;
                    adults: number;
                    children: number;
                }[];
            };
            get_vacations_in_bbox: {
                Args: {
                    min_long: number;
                    min_lat: number;
                    max_long: number;
                    max_lat: number;
                };
                Returns: {
                    id: number;
                    url_slag: string;
                    hotel_stars: number;
                    rating: number;
                    title: string;
                    photos_urls: string[];
                    country: string;
                    city: string;
                    lat: number;
                    long: number;
                    price_from: number;
                }[];
            };
            gettransactionid: {
                Args: Record<PropertyKey, never>;
                Returns: unknown;
            };
            gidx_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            gidx_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            gtrgm_compress: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            gtrgm_decompress: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            gtrgm_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            gtrgm_options: {
                Args: {
                    '': unknown;
                };
                Returns: undefined;
            };
            gtrgm_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            http: {
                Args: {
                    request: Database['public']['CompositeTypes']['http_request'];
                };
                Returns: Database['public']['CompositeTypes']['http_response'];
            };
            http_delete:
                | {
                      Args: {
                          uri: string;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  }
                | {
                      Args: {
                          uri: string;
                          content: string;
                          content_type: string;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  };
            http_get:
                | {
                      Args: {
                          uri: string;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  }
                | {
                      Args: {
                          uri: string;
                          data: Json;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  };
            http_head: {
                Args: {
                    uri: string;
                };
                Returns: Database['public']['CompositeTypes']['http_response'];
            };
            http_header: {
                Args: {
                    field: string;
                    value: string;
                };
                Returns: Database['public']['CompositeTypes']['http_header'];
            };
            http_list_curlopt: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    curlopt: string;
                    value: string;
                }[];
            };
            http_patch: {
                Args: {
                    uri: string;
                    content: string;
                    content_type: string;
                };
                Returns: Database['public']['CompositeTypes']['http_response'];
            };
            http_post:
                | {
                      Args: {
                          uri: string;
                          content: string;
                          content_type: string;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  }
                | {
                      Args: {
                          uri: string;
                          data: Json;
                      };
                      Returns: Database['public']['CompositeTypes']['http_response'];
                  };
            http_put: {
                Args: {
                    uri: string;
                    content: string;
                    content_type: string;
                };
                Returns: Database['public']['CompositeTypes']['http_response'];
            };
            http_reset_curlopt: {
                Args: Record<PropertyKey, never>;
                Returns: boolean;
            };
            http_set_curlopt: {
                Args: {
                    curlopt: string;
                    value: string;
                };
                Returns: boolean;
            };
            json: {
                Args: {
                    '': unknown;
                };
                Returns: Json;
            };
            jsonb: {
                Args: {
                    '': unknown;
                };
                Returns: Json;
            };
            longtransactionsenabled: {
                Args: Record<PropertyKey, never>;
                Returns: boolean;
            };
            nearby_tips: {
                Args: Record<PropertyKey, never>;
                Returns: undefined;
            };
            path: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            pgis_asflatgeobuf_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            pgis_asgeobuf_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            pgis_asmvt_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            pgis_asmvt_serialfn: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            pgis_geometry_clusterintersecting_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown[];
            };
            pgis_geometry_clusterwithin_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown[];
            };
            pgis_geometry_collect_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            pgis_geometry_makeline_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            pgis_geometry_polygonize_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            pgis_geometry_union_parallel_finalfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            pgis_geometry_union_parallel_serialfn: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            point: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            polygon: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            populate_geometry_columns:
                | {
                      Args: {
                          tbl_oid: unknown;
                          use_typmod?: boolean;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          use_typmod?: boolean;
                      };
                      Returns: string;
                  };
            postgis_addbbox: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_constraint_dims: {
                Args: {
                    geomschema: string;
                    geomtable: string;
                    geomcolumn: string;
                };
                Returns: number;
            };
            postgis_constraint_srid: {
                Args: {
                    geomschema: string;
                    geomtable: string;
                    geomcolumn: string;
                };
                Returns: number;
            };
            postgis_constraint_type: {
                Args: {
                    geomschema: string;
                    geomtable: string;
                    geomcolumn: string;
                };
                Returns: string;
            };
            postgis_dropbbox: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_extensions_upgrade: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_full_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_geos_noop: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_geos_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_getbbox: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_hasbbox: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            postgis_index_supportfn: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_lib_build_date: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_lib_revision: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_lib_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_libjson_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_liblwgeom_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_libprotobuf_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_libxml_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_noop: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            postgis_proj_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_scripts_build_date: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_scripts_installed: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_scripts_released: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_svn_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_type_name: {
                Args: {
                    geomname: string;
                    coord_dimension: number;
                    use_new_name?: boolean;
                };
                Returns: string;
            };
            postgis_typmod_dims: {
                Args: {
                    '': number;
                };
                Returns: number;
            };
            postgis_typmod_srid: {
                Args: {
                    '': number;
                };
                Returns: number;
            };
            postgis_typmod_type: {
                Args: {
                    '': number;
                };
                Returns: string;
            };
            postgis_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            postgis_wagyu_version: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            remove_vacations_without_dates: {
                Args: Record<PropertyKey, never>;
                Returns: undefined;
            };
            search_order_ids: {
                Args: {
                    search_term: string;
                };
                Returns: {
                    id: number;
                }[];
            };
            set_limit: {
                Args: {
                    '': number;
                };
                Returns: number;
            };
            set_min_price_from_vacation_dates: {
                Args: {
                    _date_pool_id: string;
                };
                Returns: {
                    created_at: string;
                    date_pool_id: string;
                    distinct_catering: string[] | null;
                    distinct_room_type: string[] | null;
                    end_date: string | null;
                    id: number;
                    last_minute: boolean;
                    max_adults: number | null;
                    max_children: number | null;
                    modified_at: string | null;
                    nights: number | null;
                    possible_adults_children_pairs: string[] | null;
                    price_from: number | null;
                    start_date: string | null;
                    transportation: string | null;
                    travel_office: string;
                    type:
                        | Database['public']['Enums']['vacation_date_pool_type']
                        | null;
                    vacation_id: number | null;
                };
            };
            show_limit: {
                Args: Record<PropertyKey, never>;
                Returns: number;
            };
            show_trgm: {
                Args: {
                    '': string;
                };
                Returns: string[];
            };
            spheroid_in: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            spheroid_out: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_3dclosestpoint: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_3ddistance: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_3dintersects: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_3dlength: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_3dlongestline: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_3dmakebox: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_3dmaxdistance: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_3dperimeter: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_3dshortestline: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_addpoint: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_angle:
                | {
                      Args: {
                          line1: unknown;
                          line2: unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          pt1: unknown;
                          pt2: unknown;
                          pt3: unknown;
                          pt4?: unknown;
                      };
                      Returns: number;
                  };
            st_area:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geog: unknown;
                          use_spheroid?: boolean;
                      };
                      Returns: number;
                  };
            st_area2d: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_asbinary:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            st_asencodedpolyline: {
                Args: {
                    geom: unknown;
                    nprecision?: number;
                };
                Returns: string;
            };
            st_asewkb: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            st_asewkt:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            st_asgeojson:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geog: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          r: Record<string, unknown>;
                          geom_column?: string;
                          maxdecimaldigits?: number;
                          pretty_bool?: boolean;
                      };
                      Returns: string;
                  };
            st_asgml:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geog: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                          nprefix?: string;
                          id?: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          version: number;
                          geog: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                          nprefix?: string;
                          id?: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          version: number;
                          geom: unknown;
                          maxdecimaldigits?: number;
                          options?: number;
                          nprefix?: string;
                          id?: string;
                      };
                      Returns: string;
                  };
            st_ashexewkb: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            st_askml:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geog: unknown;
                          maxdecimaldigits?: number;
                          nprefix?: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          maxdecimaldigits?: number;
                          nprefix?: string;
                      };
                      Returns: string;
                  };
            st_aslatlontext: {
                Args: {
                    geom: unknown;
                    tmpl?: string;
                };
                Returns: string;
            };
            st_asmarc21: {
                Args: {
                    geom: unknown;
                    format?: string;
                };
                Returns: string;
            };
            st_asmvtgeom: {
                Args: {
                    geom: unknown;
                    bounds: unknown;
                    extent?: number;
                    buffer?: number;
                    clip_geom?: boolean;
                };
                Returns: unknown;
            };
            st_assvg:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geog: unknown;
                          rel?: number;
                          maxdecimaldigits?: number;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          rel?: number;
                          maxdecimaldigits?: number;
                      };
                      Returns: string;
                  };
            st_astext:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            st_astwkb:
                | {
                      Args: {
                          geom: unknown[];
                          ids: number[];
                          prec?: number;
                          prec_z?: number;
                          prec_m?: number;
                          with_sizes?: boolean;
                          with_boxes?: boolean;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          prec?: number;
                          prec_z?: number;
                          prec_m?: number;
                          with_sizes?: boolean;
                          with_boxes?: boolean;
                      };
                      Returns: string;
                  };
            st_asx3d: {
                Args: {
                    geom: unknown;
                    maxdecimaldigits?: number;
                    options?: number;
                };
                Returns: string;
            };
            st_azimuth:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: number;
                  };
            st_boundary: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_boundingdiagonal: {
                Args: {
                    geom: unknown;
                    fits?: boolean;
                };
                Returns: unknown;
            };
            st_buffer:
                | {
                      Args: {
                          geom: unknown;
                          radius: number;
                          options?: string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          radius: number;
                          quadsegs: number;
                      };
                      Returns: unknown;
                  };
            st_buildarea: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_centroid:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  };
            st_cleangeometry: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_clipbybox2d: {
                Args: {
                    geom: unknown;
                    box: unknown;
                };
                Returns: unknown;
            };
            st_closestpoint: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_clusterintersecting: {
                Args: {
                    '': unknown[];
                };
                Returns: unknown[];
            };
            st_collect:
                | {
                      Args: {
                          '': unknown[];
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: unknown;
                  };
            st_collectionextract: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_collectionhomogenize: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_concavehull: {
                Args: {
                    param_geom: unknown;
                    param_pctconvex: number;
                    param_allow_holes?: boolean;
                };
                Returns: unknown;
            };
            st_contains: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_containsproperly: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_convexhull: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_coorddim: {
                Args: {
                    geometry: unknown;
                };
                Returns: number;
            };
            st_coveredby:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: boolean;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: boolean;
                  };
            st_covers:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: boolean;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: boolean;
                  };
            st_crosses: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_curvetoline: {
                Args: {
                    geom: unknown;
                    tol?: number;
                    toltype?: number;
                    flags?: number;
                };
                Returns: unknown;
            };
            st_delaunaytriangles: {
                Args: {
                    g1: unknown;
                    tolerance?: number;
                    flags?: number;
                };
                Returns: unknown;
            };
            st_difference: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                    gridsize?: number;
                };
                Returns: unknown;
            };
            st_dimension: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_disjoint: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_distance:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                          use_spheroid?: boolean;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: number;
                  };
            st_distancesphere:
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                          radius: number;
                      };
                      Returns: number;
                  };
            st_distancespheroid: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_dump: {
                Args: {
                    '': unknown;
                };
                Returns: Database['public']['CompositeTypes']['geometry_dump'][];
            };
            st_dumppoints: {
                Args: {
                    '': unknown;
                };
                Returns: Database['public']['CompositeTypes']['geometry_dump'][];
            };
            st_dumprings: {
                Args: {
                    '': unknown;
                };
                Returns: Database['public']['CompositeTypes']['geometry_dump'][];
            };
            st_dumpsegments: {
                Args: {
                    '': unknown;
                };
                Returns: Database['public']['CompositeTypes']['geometry_dump'][];
            };
            st_dwithin: {
                Args: {
                    geog1: unknown;
                    geog2: unknown;
                    tolerance: number;
                    use_spheroid?: boolean;
                };
                Returns: boolean;
            };
            st_endpoint: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_envelope: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_equals: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_expand:
                | {
                      Args: {
                          box: unknown;
                          dx: number;
                          dy: number;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          box: unknown;
                          dx: number;
                          dy: number;
                          dz?: number;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          dx: number;
                          dy: number;
                          dz?: number;
                          dm?: number;
                      };
                      Returns: unknown;
                  };
            st_exteriorring: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_flipcoordinates: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_force2d: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_force3d: {
                Args: {
                    geom: unknown;
                    zvalue?: number;
                };
                Returns: unknown;
            };
            st_force3dm: {
                Args: {
                    geom: unknown;
                    mvalue?: number;
                };
                Returns: unknown;
            };
            st_force3dz: {
                Args: {
                    geom: unknown;
                    zvalue?: number;
                };
                Returns: unknown;
            };
            st_force4d: {
                Args: {
                    geom: unknown;
                    zvalue?: number;
                    mvalue?: number;
                };
                Returns: unknown;
            };
            st_forcecollection: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_forcecurve: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_forcepolygonccw: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_forcepolygoncw: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_forcerhr: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_forcesfs: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_generatepoints:
                | {
                      Args: {
                          area: unknown;
                          npoints: number;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          area: unknown;
                          npoints: number;
                          seed: number;
                      };
                      Returns: unknown;
                  };
            st_geogfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geogfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geographyfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geohash:
                | {
                      Args: {
                          geog: unknown;
                          maxchars?: number;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          geom: unknown;
                          maxchars?: number;
                      };
                      Returns: string;
                  };
            st_geomcollfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomcollfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geometricmedian: {
                Args: {
                    g: unknown;
                    tolerance?: number;
                    max_iter?: number;
                    fail_if_not_converged?: boolean;
                };
                Returns: unknown;
            };
            st_geometryfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geometrytype: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            st_geomfromewkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfromewkt: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfromgeojson:
                | {
                      Args: {
                          '': Json;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': Json;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          '': string;
                      };
                      Returns: unknown;
                  };
            st_geomfromgml: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfromkml: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfrommarc21: {
                Args: {
                    marc21xml: string;
                };
                Returns: unknown;
            };
            st_geomfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfromtwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_geomfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_gmltosql: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_hasarc: {
                Args: {
                    geometry: unknown;
                };
                Returns: boolean;
            };
            st_hausdorffdistance: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_hexagon: {
                Args: {
                    size: number;
                    cell_i: number;
                    cell_j: number;
                    origin?: unknown;
                };
                Returns: unknown;
            };
            st_hexagongrid: {
                Args: {
                    size: number;
                    bounds: unknown;
                };
                Returns: Record<string, unknown>[];
            };
            st_interpolatepoint: {
                Args: {
                    line: unknown;
                    point: unknown;
                };
                Returns: number;
            };
            st_intersection: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                    gridsize?: number;
                };
                Returns: unknown;
            };
            st_intersects:
                | {
                      Args: {
                          geog1: unknown;
                          geog2: unknown;
                      };
                      Returns: boolean;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: boolean;
                  };
            st_isclosed: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_iscollection: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_isempty: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_ispolygonccw: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_ispolygoncw: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_isring: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_issimple: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_isvalid: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_isvaliddetail: {
                Args: {
                    geom: unknown;
                    flags?: number;
                };
                Returns: Database['public']['CompositeTypes']['valid_detail'];
            };
            st_isvalidreason: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            st_isvalidtrajectory: {
                Args: {
                    '': unknown;
                };
                Returns: boolean;
            };
            st_length:
                | {
                      Args: {
                          '': string;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geog: unknown;
                          use_spheroid?: boolean;
                      };
                      Returns: number;
                  };
            st_length2d: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_letters: {
                Args: {
                    letters: string;
                    font?: Json;
                };
                Returns: unknown;
            };
            st_linecrossingdirection: {
                Args: {
                    line1: unknown;
                    line2: unknown;
                };
                Returns: number;
            };
            st_linefromencodedpolyline: {
                Args: {
                    txtin: string;
                    nprecision?: number;
                };
                Returns: unknown;
            };
            st_linefrommultipoint: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_linefromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_linefromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_linelocatepoint: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_linemerge: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_linestringfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_linetocurve: {
                Args: {
                    geometry: unknown;
                };
                Returns: unknown;
            };
            st_locatealong: {
                Args: {
                    geometry: unknown;
                    measure: number;
                    leftrightoffset?: number;
                };
                Returns: unknown;
            };
            st_locatebetween: {
                Args: {
                    geometry: unknown;
                    frommeasure: number;
                    tomeasure: number;
                    leftrightoffset?: number;
                };
                Returns: unknown;
            };
            st_locatebetweenelevations: {
                Args: {
                    geometry: unknown;
                    fromelevation: number;
                    toelevation: number;
                };
                Returns: unknown;
            };
            st_longestline: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_m: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_makebox2d: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_makeline:
                | {
                      Args: {
                          '': unknown[];
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: unknown;
                  };
            st_makepolygon: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_makevalid:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          params: string;
                      };
                      Returns: unknown;
                  };
            st_maxdistance: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: number;
            };
            st_maximuminscribedcircle: {
                Args: {
                    '': unknown;
                };
                Returns: Record<string, unknown>;
            };
            st_memsize: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_minimumboundingcircle: {
                Args: {
                    inputgeom: unknown;
                    segs_per_quarter?: number;
                };
                Returns: unknown;
            };
            st_minimumboundingradius: {
                Args: {
                    '': unknown;
                };
                Returns: Record<string, unknown>;
            };
            st_minimumclearance: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_minimumclearanceline: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_mlinefromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_mlinefromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_mpointfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_mpointfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_mpolyfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_mpolyfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multi: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_multilinefromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multilinestringfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multipointfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multipointfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multipolyfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_multipolygonfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_ndims: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_node: {
                Args: {
                    g: unknown;
                };
                Returns: unknown;
            };
            st_normalize: {
                Args: {
                    geom: unknown;
                };
                Returns: unknown;
            };
            st_npoints: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_nrings: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_numgeometries: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_numinteriorring: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_numinteriorrings: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_numpatches: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_numpoints: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_offsetcurve: {
                Args: {
                    line: unknown;
                    distance: number;
                    params?: string;
                };
                Returns: unknown;
            };
            st_orderingequals: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_orientedenvelope: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_overlaps: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_perimeter:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geog: unknown;
                          use_spheroid?: boolean;
                      };
                      Returns: number;
                  };
            st_perimeter2d: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_pointfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_pointfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_pointm: {
                Args: {
                    xcoordinate: number;
                    ycoordinate: number;
                    mcoordinate: number;
                    srid?: number;
                };
                Returns: unknown;
            };
            st_pointonsurface: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_points: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_pointz: {
                Args: {
                    xcoordinate: number;
                    ycoordinate: number;
                    zcoordinate: number;
                    srid?: number;
                };
                Returns: unknown;
            };
            st_pointzm: {
                Args: {
                    xcoordinate: number;
                    ycoordinate: number;
                    zcoordinate: number;
                    mcoordinate: number;
                    srid?: number;
                };
                Returns: unknown;
            };
            st_polyfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_polyfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_polygonfromtext: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_polygonfromwkb: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_polygonize: {
                Args: {
                    '': unknown[];
                };
                Returns: unknown;
            };
            st_project: {
                Args: {
                    geog: unknown;
                    distance: number;
                    azimuth: number;
                };
                Returns: unknown;
            };
            st_quantizecoordinates: {
                Args: {
                    g: unknown;
                    prec_x: number;
                    prec_y?: number;
                    prec_z?: number;
                    prec_m?: number;
                };
                Returns: unknown;
            };
            st_reduceprecision: {
                Args: {
                    geom: unknown;
                    gridsize: number;
                };
                Returns: unknown;
            };
            st_relate: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: string;
            };
            st_removerepeatedpoints: {
                Args: {
                    geom: unknown;
                    tolerance?: number;
                };
                Returns: unknown;
            };
            st_reverse: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_segmentize: {
                Args: {
                    geog: unknown;
                    max_segment_length: number;
                };
                Returns: unknown;
            };
            st_setsrid:
                | {
                      Args: {
                          geog: unknown;
                          srid: number;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          srid: number;
                      };
                      Returns: unknown;
                  };
            st_sharedpaths: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_shiftlongitude: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_shortestline: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_simplifypolygonhull: {
                Args: {
                    geom: unknown;
                    vertex_fraction: number;
                    is_outer?: boolean;
                };
                Returns: unknown;
            };
            st_split: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_square: {
                Args: {
                    size: number;
                    cell_i: number;
                    cell_j: number;
                    origin?: unknown;
                };
                Returns: unknown;
            };
            st_squaregrid: {
                Args: {
                    size: number;
                    bounds: unknown;
                };
                Returns: Record<string, unknown>[];
            };
            st_srid:
                | {
                      Args: {
                          geog: unknown;
                      };
                      Returns: number;
                  }
                | {
                      Args: {
                          geom: unknown;
                      };
                      Returns: number;
                  };
            st_startpoint: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            st_subdivide: {
                Args: {
                    geom: unknown;
                    maxvertices?: number;
                    gridsize?: number;
                };
                Returns: unknown[];
            };
            st_summary:
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          '': unknown;
                      };
                      Returns: string;
                  };
            st_swapordinates: {
                Args: {
                    geom: unknown;
                    ords: unknown;
                };
                Returns: unknown;
            };
            st_symdifference: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                    gridsize?: number;
                };
                Returns: unknown;
            };
            st_symmetricdifference: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: unknown;
            };
            st_tileenvelope: {
                Args: {
                    zoom: number;
                    x: number;
                    y: number;
                    bounds?: unknown;
                    margin?: number;
                };
                Returns: unknown;
            };
            st_touches: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_transform:
                | {
                      Args: {
                          geom: unknown;
                          from_proj: string;
                          to_proj: string;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          from_proj: string;
                          to_srid: number;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom: unknown;
                          to_proj: string;
                      };
                      Returns: unknown;
                  };
            st_triangulatepolygon: {
                Args: {
                    g1: unknown;
                };
                Returns: unknown;
            };
            st_union:
                | {
                      Args: {
                          '': unknown[];
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                      };
                      Returns: unknown;
                  }
                | {
                      Args: {
                          geom1: unknown;
                          geom2: unknown;
                          gridsize: number;
                      };
                      Returns: unknown;
                  };
            st_voronoilines: {
                Args: {
                    g1: unknown;
                    tolerance?: number;
                    extend_to?: unknown;
                };
                Returns: unknown;
            };
            st_voronoipolygons: {
                Args: {
                    g1: unknown;
                    tolerance?: number;
                    extend_to?: unknown;
                };
                Returns: unknown;
            };
            st_within: {
                Args: {
                    geom1: unknown;
                    geom2: unknown;
                };
                Returns: boolean;
            };
            st_wkbtosql: {
                Args: {
                    wkb: string;
                };
                Returns: unknown;
            };
            st_wkttosql: {
                Args: {
                    '': string;
                };
                Returns: unknown;
            };
            st_wrapx: {
                Args: {
                    geom: unknown;
                    wrap: number;
                    move: number;
                };
                Returns: unknown;
            };
            st_x: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_xmax: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_xmin: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_y: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_ymax: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_ymin: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_z: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_zmax: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_zmflag: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            st_zmin: {
                Args: {
                    '': unknown;
                };
                Returns: number;
            };
            text: {
                Args: {
                    '': unknown;
                };
                Returns: string;
            };
            tips_in_view: {
                Args: {
                    min_long: number;
                    min_lat: number;
                    max_long: number;
                    max_lat: number;
                };
                Returns: {
                    id: number;
                    title: string;
                    image: string;
                    image_cached: string;
                    description: string;
                    recommended: boolean;
                    categories: string[];
                    lat: number;
                    long: number;
                }[];
            };
            unaccent: {
                Args: {
                    '': string;
                };
                Returns: string;
            };
            unaccent_init: {
                Args: {
                    '': unknown;
                };
                Returns: unknown;
            };
            unlockrows: {
                Args: {
                    '': string;
                };
                Returns: number;
            };
            updategeometrysrid: {
                Args: {
                    catalogn_name: string;
                    schema_name: string;
                    table_name: string;
                    column_name: string;
                    new_srid_in: number;
                };
                Returns: string;
            };
            urlencode:
                | {
                      Args: {
                          data: Json;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          string: string;
                      };
                      Returns: string;
                  }
                | {
                      Args: {
                          string: string;
                      };
                      Returns: string;
                  };
            vacations_in_view: {
                Args: {
                    min_lat: number;
                    min_long: number;
                    max_lat: number;
                    max_long: number;
                };
                Returns: {
                    id: number;
                    slug: string;
                    start: number;
                    rating: number;
                    title: string;
                    images: string[];
                    country: string;
                    city: string;
                    lat: number;
                    long: number;
                }[];
            };
        };
        Enums: {
            account_role: 'editor' | 'admin' | 'superadmin';
            addon_type:
                | 'base'
                | 'required'
                | 'optional'
                | 'required-discount'
                | 'optional-discount';
            agent_order_status: 'idle' | 'in_progress' | 'done';
            business_case_actor: 'customer' | 'agent';
            business_case_status:
                | 'in_progress'
                | 'reservation'
                | 'paid'
                | 'ended'
                | 'closed';
            business_case_type: 'email' | 'phone' | 'in_person';
            chat_closed_by: 'user' | 'agent';
            chat_status: 'online' | 'offline';
            date_pool_status: 'pending' | 'active' | 'outdated';
            hotel_status: 'pending' | 'checked' | 'approved';
            order_activity:
                | 'placed'
                | 'documents_generated'
                | 'payment_started'
                | 'payment_failed'
                | 'payment_succeeded'
                | 'closed';
            order_payment_option: 'fullPayment' | 'partialPayment';
            order_status:
                | 'active'
                | 'completed'
                | 'canceled'
                | 'draft'
                | 'cancelation_requested'
                | 'waiting_for_approval'
                | 'approved';
            payment_log_source: 'card' | 'transfer' | 'unknown';
            payment_log_status: 'success' | 'failed';
            payment_status:
                | 'failed'
                | 'failed_verification_ecdsa'
                | 'failed_verification_hmac'
                | 'success'
                | 'pending'
                | 'deposit_paid'
                | 'needs_extra_attention';
            review_status: 'pending' | 'approved' | 'declined';
            source: 'app' | 'web';
            transportation_type: 'bus' | 'plane' | 'train';
            vacation_date_pool_type: 'Zájazd';
        };
        CompositeTypes: {
            geometry_dump: {
                path: number[] | null;
                geom: unknown | null;
            };
            http_header: {
                field: string | null;
                value: string | null;
            };
            http_request: {
                method: unknown | null;
                uri: string | null;
                headers:
                    | Database['public']['CompositeTypes']['http_header'][]
                    | null;
                content_type: string | null;
                content: string | null;
            };
            http_response: {
                status: number | null;
                content_type: string | null;
                headers:
                    | Database['public']['CompositeTypes']['http_header'][]
                    | null;
                content: string | null;
            };
            valid_detail: {
                valid: boolean | null;
                reason: string | null;
                location: unknown | null;
            };
        };
    };
    storage: {
        Tables: {
            buckets: {
                Row: {
                    allowed_mime_types: string[] | null;
                    avif_autodetection: boolean | null;
                    created_at: string | null;
                    file_size_limit: number | null;
                    id: string;
                    name: string;
                    owner: string | null;
                    owner_id: string | null;
                    public: boolean | null;
                    updated_at: string | null;
                };
                Insert: {
                    allowed_mime_types?: string[] | null;
                    avif_autodetection?: boolean | null;
                    created_at?: string | null;
                    file_size_limit?: number | null;
                    id: string;
                    name: string;
                    owner?: string | null;
                    owner_id?: string | null;
                    public?: boolean | null;
                    updated_at?: string | null;
                };
                Update: {
                    allowed_mime_types?: string[] | null;
                    avif_autodetection?: boolean | null;
                    created_at?: string | null;
                    file_size_limit?: number | null;
                    id?: string;
                    name?: string;
                    owner?: string | null;
                    owner_id?: string | null;
                    public?: boolean | null;
                    updated_at?: string | null;
                };
                Relationships: [];
            };
            migrations: {
                Row: {
                    executed_at: string | null;
                    hash: string;
                    id: number;
                    name: string;
                };
                Insert: {
                    executed_at?: string | null;
                    hash: string;
                    id: number;
                    name: string;
                };
                Update: {
                    executed_at?: string | null;
                    hash?: string;
                    id?: number;
                    name?: string;
                };
                Relationships: [];
            };
            objects: {
                Row: {
                    bucket_id: string | null;
                    created_at: string | null;
                    id: string;
                    last_accessed_at: string | null;
                    metadata: Json | null;
                    name: string | null;
                    owner: string | null;
                    owner_id: string | null;
                    path_tokens: string[] | null;
                    updated_at: string | null;
                    user_metadata: Json | null;
                    version: string | null;
                };
                Insert: {
                    bucket_id?: string | null;
                    created_at?: string | null;
                    id?: string;
                    last_accessed_at?: string | null;
                    metadata?: Json | null;
                    name?: string | null;
                    owner?: string | null;
                    owner_id?: string | null;
                    path_tokens?: string[] | null;
                    updated_at?: string | null;
                    user_metadata?: Json | null;
                    version?: string | null;
                };
                Update: {
                    bucket_id?: string | null;
                    created_at?: string | null;
                    id?: string;
                    last_accessed_at?: string | null;
                    metadata?: Json | null;
                    name?: string | null;
                    owner?: string | null;
                    owner_id?: string | null;
                    path_tokens?: string[] | null;
                    updated_at?: string | null;
                    user_metadata?: Json | null;
                    version?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'objects_bucketId_fkey';
                        columns: ['bucket_id'];
                        isOneToOne: false;
                        referencedRelation: 'buckets';
                        referencedColumns: ['id'];
                    },
                ];
            };
            s3_multipart_uploads: {
                Row: {
                    bucket_id: string;
                    created_at: string;
                    id: string;
                    in_progress_size: number;
                    key: string;
                    owner_id: string | null;
                    upload_signature: string;
                    user_metadata: Json | null;
                    version: string;
                };
                Insert: {
                    bucket_id: string;
                    created_at?: string;
                    id: string;
                    in_progress_size?: number;
                    key: string;
                    owner_id?: string | null;
                    upload_signature: string;
                    user_metadata?: Json | null;
                    version: string;
                };
                Update: {
                    bucket_id?: string;
                    created_at?: string;
                    id?: string;
                    in_progress_size?: number;
                    key?: string;
                    owner_id?: string | null;
                    upload_signature?: string;
                    user_metadata?: Json | null;
                    version?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 's3_multipart_uploads_bucket_id_fkey';
                        columns: ['bucket_id'];
                        isOneToOne: false;
                        referencedRelation: 'buckets';
                        referencedColumns: ['id'];
                    },
                ];
            };
            s3_multipart_uploads_parts: {
                Row: {
                    bucket_id: string;
                    created_at: string;
                    etag: string;
                    id: string;
                    key: string;
                    owner_id: string | null;
                    part_number: number;
                    size: number;
                    upload_id: string;
                    version: string;
                };
                Insert: {
                    bucket_id: string;
                    created_at?: string;
                    etag: string;
                    id?: string;
                    key: string;
                    owner_id?: string | null;
                    part_number: number;
                    size?: number;
                    upload_id: string;
                    version: string;
                };
                Update: {
                    bucket_id?: string;
                    created_at?: string;
                    etag?: string;
                    id?: string;
                    key?: string;
                    owner_id?: string | null;
                    part_number?: number;
                    size?: number;
                    upload_id?: string;
                    version?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 's3_multipart_uploads_parts_bucket_id_fkey';
                        columns: ['bucket_id'];
                        isOneToOne: false;
                        referencedRelation: 'buckets';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 's3_multipart_uploads_parts_upload_id_fkey';
                        columns: ['upload_id'];
                        isOneToOne: false;
                        referencedRelation: 's3_multipart_uploads';
                        referencedColumns: ['id'];
                    },
                ];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            can_insert_object: {
                Args: {
                    bucketid: string;
                    name: string;
                    owner: string;
                    metadata: Json;
                };
                Returns: undefined;
            };
            extension: {
                Args: {
                    name: string;
                };
                Returns: string;
            };
            filename: {
                Args: {
                    name: string;
                };
                Returns: string;
            };
            foldername: {
                Args: {
                    name: string;
                };
                Returns: string[];
            };
            get_size_by_bucket: {
                Args: Record<PropertyKey, never>;
                Returns: {
                    size: number;
                    bucket_id: string;
                }[];
            };
            list_multipart_uploads_with_delimiter: {
                Args: {
                    bucket_id: string;
                    prefix_param: string;
                    delimiter_param: string;
                    max_keys?: number;
                    next_key_token?: string;
                    next_upload_token?: string;
                };
                Returns: {
                    key: string;
                    id: string;
                    created_at: string;
                }[];
            };
            list_objects_with_delimiter: {
                Args: {
                    bucket_id: string;
                    prefix_param: string;
                    delimiter_param: string;
                    max_keys?: number;
                    start_after?: string;
                    next_token?: string;
                };
                Returns: {
                    name: string;
                    id: string;
                    metadata: Json;
                    updated_at: string;
                }[];
            };
            operation: {
                Args: Record<PropertyKey, never>;
                Returns: string;
            };
            search: {
                Args: {
                    prefix: string;
                    bucketname: string;
                    limits?: number;
                    levels?: number;
                    offsets?: number;
                    search?: string;
                    sortcolumn?: string;
                    sortorder?: string;
                };
                Returns: {
                    name: string;
                    id: string;
                    updated_at: string;
                    created_at: string;
                    last_accessed_at: string;
                    metadata: Json;
                }[];
            };
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
};

type PublicSchema = Database[Extract<keyof Database, 'public'>];

export type Tables<
    PublicTableNameOrOptions extends
        | keyof (PublicSchema['Tables'] & PublicSchema['Views'])
        | {schema: keyof Database},
    TableName extends PublicTableNameOrOptions extends {schema: keyof Database}
        ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'] &
              Database[PublicTableNameOrOptions['schema']]['Views'])
        : never = never,
> = PublicTableNameOrOptions extends {schema: keyof Database}
    ? (Database[PublicTableNameOrOptions['schema']]['Tables'] &
          Database[PublicTableNameOrOptions['schema']]['Views'])[TableName] extends {
          Row: infer R;
      }
        ? R
        : never
    : PublicTableNameOrOptions extends keyof (PublicSchema['Tables'] &
            PublicSchema['Views'])
      ? (PublicSchema['Tables'] &
            PublicSchema['Views'])[PublicTableNameOrOptions] extends {
            Row: infer R;
        }
          ? R
          : never
      : never;

export type TablesInsert<
    PublicTableNameOrOptions extends
        | keyof PublicSchema['Tables']
        | {schema: keyof Database},
    TableName extends PublicTableNameOrOptions extends {schema: keyof Database}
        ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
        : never = never,
> = PublicTableNameOrOptions extends {schema: keyof Database}
    ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Insert: infer I;
      }
        ? I
        : never
    : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
      ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
            Insert: infer I;
        }
          ? I
          : never
      : never;

export type TablesUpdate<
    PublicTableNameOrOptions extends
        | keyof PublicSchema['Tables']
        | {schema: keyof Database},
    TableName extends PublicTableNameOrOptions extends {schema: keyof Database}
        ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
        : never = never,
> = PublicTableNameOrOptions extends {schema: keyof Database}
    ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Update: infer U;
      }
        ? U
        : never
    : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
      ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
            Update: infer U;
        }
          ? U
          : never
      : never;

export type Enums<
    PublicEnumNameOrOptions extends
        | keyof PublicSchema['Enums']
        | {schema: keyof Database},
    EnumName extends PublicEnumNameOrOptions extends {schema: keyof Database}
        ? keyof Database[PublicEnumNameOrOptions['schema']]['Enums']
        : never = never,
> = PublicEnumNameOrOptions extends {schema: keyof Database}
    ? Database[PublicEnumNameOrOptions['schema']]['Enums'][EnumName]
    : PublicEnumNameOrOptions extends keyof PublicSchema['Enums']
      ? PublicSchema['Enums'][PublicEnumNameOrOptions]
      : never;

export type CompositeTypes<
    PublicCompositeTypeNameOrOptions extends
        | keyof PublicSchema['CompositeTypes']
        | {schema: keyof Database},
    CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
        schema: keyof Database;
    }
        ? keyof Database[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
        : never = never,
> = PublicCompositeTypeNameOrOptions extends {schema: keyof Database}
    ? Database[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
    : PublicCompositeTypeNameOrOptions extends keyof PublicSchema['CompositeTypes']
      ? PublicSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
      : never;
