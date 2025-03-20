import {defineEventHandler, getQuery, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';
import {Badges} from '~/types/client/vacations';

export default defineEventHandler(async event => {
    try {
        // 1. Grab query parameters from the incoming request
        const searchParams = getQuery(event);

        // 2. Parse & validate using Zod
        const queryParams = {
            location: searchParams.location?.toString(),
            transportation: searchParams.transportation?.toString(),
            startDate: searchParams.start_date?.toString(),
            endDate: searchParams.end_date?.toString(),
            exact_date: searchParams.exact_date,
            adults: searchParams.adults
                ? parseInt(searchParams.adults as string, 10)
                : 2,
            sortBy:
                searchParams.sort_by?.toString() ||
                searchParams.sortBy?.toString() ||
                'price-asc',
            hotelStars: searchParams.hotel_stars?.toString(),
            minPrice: searchParams.min_price
                ? parseInt(searchParams.min_price as string, 10)
                : undefined,
            maxPrice: searchParams.max_price
                ? parseInt(searchParams.max_price as string, 10)
                : undefined,
            page: searchParams.page?.toString(),
            hotelSearch: searchParams.hotel_search?.toString(),
            distanceBeach: searchParams.distance_beach
                ? parseInt(searchParams.distance_beach as string, 10)
                : undefined,
            distanceCenter: searchParams.distance_center
                ? parseInt(searchParams.distance_center as string, 10)
                : undefined,
            distanceAirport: searchParams.distance_airport
                ? parseInt(searchParams.distance_airport as string, 10)
                : undefined,
            facilities: searchParams.facilities?.toString(),
            catering: searchParams.catering?.toString(),
            vacationType: searchParams.vacation_type?.toString(),
            childrenAges: searchParams.children_ages?.toString(),
            min_nights: searchParams.min_nights
                ? parseInt(searchParams.min_nights as string, 10)
                : undefined,
            max_nights: searchParams.max_nights
                ? parseInt(searchParams.max_nights as string, 10)
                : undefined,
            travel_office: searchParams.travel_office?.toString(),
            view: searchParams.view,
        };

        // Destructure for convenience
        const {
            location,
            transportation,
            adults,
            sortBy,
            minPrice,
            maxPrice,
            page,
            // hotelSearch,
            distanceBeach,
            distanceCenter,
            distanceAirport,
            facilities,
            catering,
            vacationType,
            childrenAges,
            min_nights,
            max_nights,
            startDate: startDateQuery,
            endDate: endDateQuery,
            view,
            travel_office,
        } = queryParams;

        // 3. Handle start/end dates logic
        let startDate =
            startDateQuery || new Date().toISOString().split('T')[0];
        let endDate = endDateQuery;
        const isTravelOffice = !!travel_office || travel_office !== 'undefined';
        const desiredFutureDays = isTravelOffice ? 720 : 365;

        if (!endDate) {
            console.log('end date not provided, calculating...');

            // set end date to 120 days from start date
            const newEndDate = new Date(
                new Date(startDate).getTime() +
                    desiredFutureDays * 24 * 60 * 60 * 1000,
            );
            endDate = newEndDate.toISOString().split('T')[0];
        }

        if (startDate && endDate) {
            const startDateObj = new Date(startDate);
            const endDateObj = new Date(endDate);
            const diffDays =
                (endDateObj.getTime() - startDateObj.getTime()) /
                (1000 * 3600 * 24);

            if (diffDays > desiredFutureDays) {
                const newEndDate = new Date(
                    startDateObj.getTime() +
                        desiredFutureDays * 24 * 60 * 60 * 1000,
                );
                endDate = newEndDate.toISOString().split('T')[0];
            }
        }

        // "last-minute" view
        if (view === 'last-minute') {
            startDate = new Date().toISOString().split('T')[0];
            const newEndDate = new Date(
                new Date().getTime() + 30 * 24 * 60 * 60 * 1000,
            );
            endDate = newEndDate.toISOString().split('T')[0];
        }

        // "first-moment" view
        if (view === 'first-moment') {
            const newStartDate = new Date(
                new Date().getTime() + 5 * 30 * 24 * 60 * 60 * 1000,
            );
            startDate = newStartDate.toISOString().split('T')[0];

            const newEndDate = new Date(
                new Date().getTime() + 365 * 24 * 60 * 60 * 1000,
            );
            endDate = newEndDate.toISOString().split('T')[0];
        }

        // 4. Pagination
        const currentPage = parseInt(page ?? '1', 10) || 1;
        const limit = 20;
        const offset = (currentPage - 1) * limit;

        // 5. Handle child ages
        let childrens = 0;
        let infantCount = 0;
        if (childrenAges) {
            const ages = childrenAges.split(',').map(a => Number(a));
            infantCount = ages.filter(age => age < 2).length;
            childrens = ages.length - infantCount;
        }

        // 6. Get your Supabase client
        //    If you’re using the Nuxt Supabase module:
        //       const supabase = serverSupabaseClient(event)
        //    or if you have your own util:
        const supabase = await serverSupabaseClient(event);

        // Handle hotel text search early if given
        // if (hotelSearch && hotelSearch.length > 2) {
        //   const unaccented = hotelSearch.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        //   const preparedString = unaccented
        //     .split(' ')
        //     .map(word => `'${word}'`)
        //     .join(' | ')

        //   const { data: searchResults, error: searchError } = await supabase
        //     .from('HOTELS')
        //     .select(`*`)
        //     .textSearch('search_vector', preparedString, {
        //       config: 'english',
        //     })

        //   if (searchError) throw searchError

        //   if (!searchResults || searchResults.length === 0) {
        //     return {
        //       vacations: [],
        //       total: 0,
        //       nextVdpOffset: 0,
        //     }
        //   }

        //   return {
        //     vacations: searchResults,
        //     total: searchResults.length,
        //     nextVdpOffset: 0,
        //   }
        // }

        const exactDates = !!queryParams.exact_date;
        const hotelStars = queryParams.hotelStars
            ? queryParams.hotelStars.split(',')
            : undefined;

        let vacationTypeStr = vacationType;

        if (vacationTypeStr) {
            const vtArray = vacationTypeStr.split(',').map(val => {
                if (Badges[val as keyof typeof Badges]) {
                    return Badges[val as keyof typeof Badges];
                }
                return val;
            });

            vacationTypeStr = vtArray.join(',');
        }

        if (process.env.NODE_ENV === 'development') {
            console.log('debug data');
            console.log(queryParams.view);
            console.log({
                _location: location ? location.split(',') : undefined,
                _transportation: transportation
                    ? transportation.split(',')
                    : undefined,
                _adults: adults || 2,
                _children: childrens || 0,
                _min_price: minPrice || undefined,
                _max_price: maxPrice || undefined,
                _start_date: startDate || undefined,
                _end_date: endDate || undefined,
                _hotel_stars: hotelStars ? hotelStars.map(Number) : undefined,
                _distance_beach: distanceBeach
                    ? Number(distanceBeach)
                    : undefined,
                _distance_center: distanceCenter
                    ? Number(distanceCenter)
                    : undefined,
                _distance_airport: distanceAirport
                    ? Number(distanceAirport)
                    : undefined,
                _facilities: facilities ? facilities.split(',') : undefined,
                _catering: catering ? catering.split(',') : undefined,
                _vacation_type:
                    vacationTypeStr && vacationTypeStr.length > 0
                        ? vacationTypeStr.split(',')
                        : undefined,
                _min_nights: min_nights ? Number(min_nights) : undefined,
                _max_nights: max_nights ? Number(max_nights) : undefined,
                _travel_office: travel_office
                    ? travel_office.split(',')
                    : undefined,
                _sort_by: sortBy || 'best-selling',
                _exact_dates: exactDates,
                _limit: limit,
                _offset: offset,
            });
        }

        // 7. Call your Postgres function or query
        const {data: resData, error: datePoolsError} = await supabase.rpc(
            'get_filtered_vacation_date_pools',
            {
                _location: location ? location.split(',') : undefined,
                _transportation: transportation
                    ? transportation.split(',')
                    : undefined,
                _adults: adults || 2,
                _children: childrens || 0,
                _min_price: minPrice || undefined,
                _max_price: maxPrice || undefined,
                _start_date: startDate || undefined,
                _end_date: endDate || undefined,
                _hotel_stars: hotelStars ? hotelStars.map(Number) : undefined,
                _distance_beach: distanceBeach
                    ? Number(distanceBeach)
                    : undefined,
                _distance_center: distanceCenter
                    ? Number(distanceCenter)
                    : undefined,
                _distance_airport: distanceAirport
                    ? Number(distanceAirport)
                    : undefined,
                _facilities: facilities ? facilities.split(',') : undefined,
                _catering: catering ? catering.split(',') : undefined,
                _vacation_type:
                    vacationTypeStr && vacationTypeStr.length > 0
                        ? vacationTypeStr.split(',')
                        : undefined,
                _min_nights: min_nights ? Number(min_nights) : undefined,
                _max_nights: max_nights ? Number(max_nights) : undefined,
                _travel_office: travel_office
                    ? travel_office.split(',')
                    : undefined,
                _sort_by: sortBy || 'best-selling',
                _exact_dates: exactDates,
                _limit: limit,
                _offset: offset,
            },
        );
        if (datePoolsError) throw datePoolsError;

        if (!resData || resData.length === 0) {
            return {
                vacations: [],
                total: 0,
            };
        }

        const data = resData as RpcResult[];

        // collect all hotel IDs and get their data from HOTELS table
        const hotelIds = data.map(({hotel}) => hotel.hotel_id);
        const {data: hotelsData, error: hotelsError} = await supabase
            .from('HOTELS')
            .select('*')
            .in('id', hotelIds);

        if (hotelsError) throw hotelsError;

        // replace hotels data in date pools
        const vacations = data.map(({vacation_id, hotel, date_pools}) => {
            const enrichedHotel = hotelsData.find(h => h.id === hotel.hotel_id);
            const minPriceFromDatePools = Math.min(
                ...date_pools.map(dp => dp.price_from),
            );
            enrichedHotel.min_price = minPriceFromDatePools;
            return {
                vacation_id,
                hotel: enrichedHotel,
                date_pools,
            };
        });

        const transformedVacations = vacations.map(vacation => {
            return {
                hotel: transformDbDataToVacationsList(vacation.hotel, supabase),
                vacation_id: vacation.vacation_id,
                date_pools: vacation.date_pools,
            };
        });

        // 8. Return the data
        return {
            vacations: transformedVacations,
            total: vacations.length,
        };
    } catch (err) {
        console.error('[vacations-search] Error:', err);
        // Throw an H3 error so Nuxt can handle it gracefully
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});

type RpcResult = {
    vacation_id: number;
    hotel: {
        hotel_id: number;
        badges: string[];
        hotel_stars: number;
        recommended: boolean;
        storefront_order: number;
        distance_beach: number;
        distance_airport: number;
        distance_city_center: number;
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

type Hotel = Database['public']['Tables']['HOTELS']['Row'];

const transformDbDataToVacationsList = (inputData: Hotel, supabase: any) => {
    if (
        inputData.photos_urls_cached &&
        inputData.photos_urls_cached.length > 0
    ) {
        const photosUrlsCached = inputData.photos_urls_cached?.map(val => {
            const res = supabase.storage.from('hotel-images').getPublicUrl(val);
            return res.data.publicUrl;
        });

        inputData = {
            ...inputData,
            photos_urls: photosUrlsCached?.length
                ? photosUrlsCached
                : inputData.photos_urls || [],
            min_price: inputData.min_price,
        };
    }

    return {
        name: inputData.title || '',
        rating: inputData.rating?.toString() || '',
        country: inputData.country || '',
        city: inputData.city || '',
        photos: inputData.photos_urls || [],
        startingPrice: inputData.min_price?.toString() || '',
        hotelStars: inputData.hotel_stars?.toString() || '',
        latitude: inputData.latitude?.toString() || '',
        longitude: inputData.longitude?.toString() || '',
        id: inputData.id.toString(),
        urlSlug: inputData.url_slag,
        status: inputData.status,
        facilities: inputData.facilities || [],
        description: inputData.description || '',
        nearby: [
            {
                name: 'Letisko',
                distance: inputData.distance_airport?.toString() || '',
            },
            {
                name: 'Centrum mesta',
                distance: inputData.distance_city_center?.toString() || '',
            },
            {
                name: 'Pláž',
                distance: inputData.distance_beach?.toString() || '',
            },
        ],
    };
};
