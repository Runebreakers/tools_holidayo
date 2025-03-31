import {defineEventHandler, getQuery, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import {Badges} from '~/types/client/vacations';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    try {
        // ------------------
        // 1) Parse Query
        // ------------------
        const searchParams = getQuery(event);

        // Convert relevant strings to numbers before passing into Zod
        // (since Zod expects number, etc.)
        const parsedQuery = {
            location: searchParams.location?.toString(),
            transportation: searchParams.transportation?.toString(),
            startDate: searchParams.start_date?.toString(),
            endDate: searchParams.end_date?.toString(),
            exact_date: searchParams.exact_date?.toString(),
            adults: searchParams.adults
                ? parseInt(searchParams.adults as string, 10)
                : undefined,
            hotelStars: searchParams.hotel_stars?.toString(),
            minPrice: searchParams.min_price
                ? parseInt(searchParams.min_price as string, 10)
                : undefined,
            maxPrice: searchParams.max_price
                ? parseInt(searchParams.max_price as string, 10)
                : undefined,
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
        };

        // Destructure for convenience
        const {
            location,
            transportation,
            adults,
            hotelStars: hotelStarsStr,
            minPrice,
            maxPrice,
            distanceBeach: distBeach,
            distanceCenter: distCenter,
            distanceAirport: distAirport,
            facilities: facilitiesStr,
            catering,
            vacationType: vacationTypeStr,
            childrenAges,
            exact_date,
            startDate,
            endDate,
            min_nights,
            max_nights,
            hotelSearch,
        } = parsedQuery;

        // Handle basic logic
        const hotelStars = hotelStarsStr ? hotelStarsStr.split(',') : undefined;
        const exactDates = !!exact_date;

        // If childrenAges is provided, parse them into an array
        const childrenAgesArray = childrenAges ? childrenAges.split(',') : [];
        let childrens = childrenAgesArray.length;

        // if there's any child under 2 => treat them as infant
        const infantsCount = childrenAgesArray.filter(
            age => parseInt(age, 10) < 2,
        );
        if (infantsCount.length) {
            childrens = childrens - infantsCount.length;
        }

        // date range logic
        let desiredDates: string[] = [];
        function generateDateRange(start: Date, end: Date) {
            const dates: string[] = [];
            const current = new Date(start);
            while (current <= end) {
                dates.push(current.toISOString().split('T')[0]);
                current.setDate(current.getDate() + 1);
            }
            return dates;
        }

        if (startDate && endDate) {
            if (exactDates) {
                desiredDates = [startDate, endDate];
            } else {
                const s = new Date(startDate);
                const e = new Date(endDate);
                desiredDates = generateDateRange(s, e);
            }
        }

        // Convert distances if under certain thresholds
        let distanceBeach = distBeach;
        let distanceCenter = distCenter;
        let distanceAirport = distAirport;

        // beach => multiply by 10 (makes 100 -> 1000)
        distanceBeach =
            distanceBeach && distanceBeach > 0 && distanceBeach < 100
                ? distanceBeach * 10
                : undefined;

        // center/airport => multiply by 1000
        distanceCenter =
            distanceCenter && distanceCenter > 0 && distanceCenter < 100
                ? distanceCenter * 1000
                : undefined;

        distanceAirport =
            distanceAirport && distanceAirport > 0 && distanceAirport < 100
                ? distanceAirport * 1000
                : undefined;

        // Setup your Supabase client
        const supabase = await serverSupabaseClient<Database>(event);
        // (If you used a cookie-based approach, you might do that differently in Nuxt, but here is the standard usage)

        let query = supabase
            .from('HOTELS')
            .select(
                'country, city, VACATIONS!inner(id, VACATION_DATES_POOLS!inner(id))',
                {
                    count: 'exact',
                },
            )
            .not('min_price', 'is', null);

        // hotelSearch
        if (hotelSearch && hotelSearch.length > 2) {
            const unaccented = hotelSearch
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');
            const preparedString = unaccented
                .split(' ')
                .map(word => `'${word}'`)
                .join(' | ');
            query = query.textSearch('search_vector', preparedString);
        }

        // Transportation filter
        if (transportation) {
            const prepared = [...new Set(transportation.split(','))];
            query = query.in(
                'VACATIONS.VACATION_DATES_POOLS.transportation',
                prepared,
            );
        }

        // Date filters
        if (desiredDates.length > 0) {
            if (exactDates) {
                // exact start & end
                query = query.eq(
                    'VACATIONS.VACATION_DATES_POOLS.start_date',
                    desiredDates[0],
                );
                query = query.eq(
                    'VACATIONS.VACATION_DATES_POOLS.end_date',
                    desiredDates[1],
                );
            } else {
                if (startDate) {
                    query = query.gte(
                        'VACATIONS.VACATION_DATES_POOLS.start_date',
                        startDate,
                    );
                }
                if (endDate) {
                    query = query.lte(
                        'VACATIONS.VACATION_DATES_POOLS.start_date',
                        endDate,
                    );
                }
            }
        }

        // Adult+children pairing
        const adultsPlusChildren = `${adults || 2}+${childrens || 0}`;
        query = query.overlaps(
            'VACATIONS.VACATION_DATES_POOLS.possible_adults_children_pairs',
            [adultsPlusChildren],
        );

        // Stars
        if (hotelStars) {
            query = query.in(
                'hotel_stars',
                hotelStars?.map(val => Number(val)),
            );
        }

        // Catering
        if (catering) {
            const cArr = catering.split(',').map(entry => entry.trim());
            const formattedCatering = cArr.flatMap(entry => [
                entry.toLowerCase(),
                entry
                    .split(' ')
                    .map(
                        word =>
                            word.charAt(0).toUpperCase() +
                            word.slice(1).toLowerCase(),
                    )
                    .join(' '),
                entry.charAt(0).toUpperCase() + entry.slice(1).toLowerCase(),
            ]);
            query = query.overlaps(
                'VACATIONS.VACATION_DATES_POOLS.distinct_catering',
                formattedCatering,
            );
        }

        // Vacation type
        if (vacationTypeStr) {
            const vtArray = vacationTypeStr.split(',').map(val => {
                if (Badges[val as keyof typeof Badges]) {
                    return Badges[val as keyof typeof Badges];
                }
                return val;
            });
            query = query.overlaps('badges', vtArray);
        }

        // minPrice / maxPrice
        if (minPrice) {
            query = query.gte(
                'VACATIONS.VACATION_DATES_POOLS.price_from',
                minPrice,
            );
        }
        if (maxPrice) {
            query = query.lte(
                'VACATIONS.VACATION_DATES_POOLS.price_from',
                maxPrice,
            );
        }

        // Distances
        if (distanceBeach) {
            query = query.lte('distance_beach', distanceBeach);
        }
        if (distanceCenter) {
            query = query.lte('distance_city_center', distanceCenter);
        }
        if (distanceAirport) {
            query = query.lte('distance_airport', distanceAirport);
        }

        // Facilities
        if (facilitiesStr) {
            // e.g. wifi,pool =>  [Wifi,Pool] with capital first letter
            const facArr = facilitiesStr.split(',').map(f => {
                if (!f.length) return f;
                return f[0].toUpperCase() + f.slice(1);
            });
            query = query.overlaps('facilities', facArr);
        }

        // nights
        const minNights = exactDates ? undefined : min_nights;
        const maxNights = exactDates ? undefined : max_nights;
        if (minNights) {
            query = query.gte(
                'VACATIONS.VACATION_DATES_POOLS.nights',
                minNights,
            );
        }
        if (maxNights) {
            query = query.lte(
                'VACATIONS.VACATION_DATES_POOLS.nights',
                maxNights,
            );
        }

        // Finally, fetch
        const {data, error, count} = await query;
        if (error) throw error;

        // Next: aggregate unique {country, city}
        //  This forms a structure: { [countryName]: [city1, city2, ...], ... }
        const aggregatedData: Record<string, any> = {};
        data?.forEach(curr => {
            const {country, city} = curr;
            const key = `${country}-${city}`;
            if (!aggregatedData[key]) {
                aggregatedData[key] = curr;
            }
        });

        const countries: {
            country: string;
            subDestinations: string[];
        }[] = [];

        Object.values(aggregatedData).forEach((obj: any) => {
            const {country, city} = obj;
            const countryIndex = countries.findIndex(
                countryObj => countryObj.country === country,
            );
            if (countryIndex === -1) {
                countries.push({
                    country,
                    subDestinations: [city],
                });
            } else {
                countries[countryIndex].subDestinations.push(city);
            }
        });

        // sort countries and subDestinations alphabetically
        countries.sort((a, b) => a.country.localeCompare(b.country));
        countries.forEach(country => {
            country.subDestinations.sort();
        });

        // numberOfHotelsPerCountry
        const numberOfHotelsPerCountry: Map<string, number> = new Map();
        data.forEach(entry => {
            const country = entry.country;
            if (numberOfHotelsPerCountry.has(country!)) {
                const existingNumber = numberOfHotelsPerCountry.get(country!)!;
                numberOfHotelsPerCountry.set(country!, existingNumber + 1);
            } else {
                numberOfHotelsPerCountry.set(country!, 1);
            }
        });

        const numberOfHotelsPerCountryObject: Record<string, number> = {};
        numberOfHotelsPerCountry.forEach((value, key) => {
            numberOfHotelsPerCountryObject[key] = value;
        });

        const numberOfHotelsPerCity: Map<string, number> = new Map();

        data.forEach(entry => {
            const city = entry.city;
            if (numberOfHotelsPerCity.has(city!)) {
                const existingNumber = numberOfHotelsPerCity.get(city!)!;
                numberOfHotelsPerCity.set(city!, existingNumber + 1);
            } else {
                numberOfHotelsPerCity.set(city!, 1);
            }
        });

        const numberOfHotelsPerCityObject: Record<string, number> = {};
        numberOfHotelsPerCity.forEach((value, key) => {
            numberOfHotelsPerCityObject[key] = value;
        });

        // location query param can be Cities or Countries joined by ,
        // from countries find the countries if countries/cities are hit
        const locationArray = location?.split(',');

        // count the total number of hotels from numberOfHotelsPerCountryObject for countriesHit
        let filteredCount = 0;
        locationArray?.forEach(location => {
            if (numberOfHotelsPerCountryObject[location] > 0) {
                filteredCount += numberOfHotelsPerCountryObject[location];
            }
            if (numberOfHotelsPerCityObject[location] > 0) {
                filteredCount += numberOfHotelsPerCityObject[location];
            }
        });

        // Return the final object
        return {
            countries,
            numberOfHotelsPerCountryObject,
            numberOfHotelsPerCityObject,
            total: filteredCount === 0 ? count : filteredCount,
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
