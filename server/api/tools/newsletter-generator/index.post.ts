import {jwtDecode} from 'jwt-decode';
import {serverSupabaseServiceRole} from '#supabase/server';

export interface NewsletterData {
    catering: string;
    start_date: string;
    end_date: string;
    transportation: string;
    nights: number;
    vacation_id: number;
    title: string;
    url_slag: string;
    photos_urls: string[];
    city: string;
    country: string;
    rating: number;
    min_price: number;
    originalTourToken: string;
}

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole(event);

    try {
        const payload = await readBody(event);
        const {tourIds} = payload;

        if (!tourIds || !Array.isArray(tourIds)) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid tourIds provided',
            });
        }

        const newsletterData: NewsletterData[] = [];

        for (const tourId of tourIds) {
            try {
                const decoded = jwtDecode(tourId) as {
                    externalProductId: string;
                    adults: number;
                    children: number;
                    catering: string;
                    roomType: string;
                };

                if (!decoded.externalProductId) {
                    console.warn(
                        `No externalProductId found in JWT: ${tourId}`,
                    );
                    continue;
                }

                const {data: vacationDateData, error: vacationDateError} =
                    await supabase
                        .from('VACATION_DATES')
                        .select(
                            'catering, start_date, end_date, transportation, nights, vacation_id',
                        )
                        .eq('external_date_id', decoded.externalProductId)
                        .eq('adults', decoded.adults)
                        .eq('children', decoded.children)
                        .limit(1)
                        .single();

                if (vacationDateError) {
                    if (
                        vacationDateError.details ===
                        'The result contains 0 rows'
                    ) {
                        console.warn(
                            `No vacation dates found for ${decoded.externalProductId}`,
                        );
                        continue;
                    }
                    throw vacationDateError;
                }

                if (!vacationDateData) {
                    console.warn(
                        `No vacation date data found for ${decoded.externalProductId}`,
                    );
                    continue;
                }

                const {data: vacationData, error: vacationError} =
                    await supabase
                        .from('VACATIONS')
                        .select(
                            'id, HOTELS(title, url_slag, photos_urls, city, country, hotel_stars, min_price)',
                        )
                        .eq('id', vacationDateData.vacation_id)
                        .limit(1)
                        .single();

                if (vacationError) {
                    console.error(
                        `Error fetching vacation data for ${vacationDateData.vacation_id}:`,
                        vacationError,
                    );
                    continue;
                }

                if (vacationData && vacationData.HOTELS) {
                    const hotel = vacationData.HOTELS;

                    newsletterData.push({
                        catering: vacationDateData.catering || '',
                        start_date: vacationDateData.start_date || '',
                        end_date: vacationDateData.end_date || '',
                        transportation: vacationDateData.transportation || '',
                        nights: vacationDateData.nights || 0,
                        vacation_id: vacationDateData.vacation_id || 0,
                        title:
                            hotel.title.length > 20
                                ? hotel.title.slice(0, 20) + '...'
                                : hotel.title || '',
                        url_slag: hotel.url_slag || '',
                        photos_urls: hotel.photos_urls || [],
                        city: hotel.city || '',
                        country: hotel.country || '',
                        rating: hotel.hotel_stars || 4,
                        min_price: hotel.min_price || 0,
                        originalTourToken: tourId,
                    });
                } else {
                    console.warn(
                        `No hotel data found for vacation_id: ${vacationDateData.vacation_id}`,
                    );
                }
            } catch (jwtError) {
                console.error(`Error decoding JWT ${tourId}:`, jwtError);
                continue;
            }
        }
        return newsletterData;
    } catch (error) {
        console.error('Newsletter generation error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error generating newsletter',
        });
    }
});
