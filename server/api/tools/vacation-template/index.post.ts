import {jwtDecode} from 'jwt-decode';
import {serverSupabaseServiceRole} from '#supabase/server';
import type {Database} from '~/types/database.types';
import type {VacationTemplate} from '~/types/client/vacation-template';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole<Database>(event);

    try {
        const payload = await readBody(event);
        const {tourId} = payload;

        if (!tourId) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid tourId provided',
            });
        }

        const vacationTemplateData: VacationTemplate[] = [];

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
                throw createError({
                    statusCode: 400,
                    statusMessage: 'No externalProductId found in JWT',
                });
            }

            const {data: vacationDateData, error: vacationDateError} =
                await supabase
                    .from('VACATION_DATES')
                    .select(
                        'catering, start_date, end_date, transportation, vacation_id, discounted_price',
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
                    throw createError({
                        statusCode: 404,
                        statusMessage: 'No vacation dates found',
                    });
                }
                throw vacationDateError;
            }

            if (!vacationDateData) {
                console.warn(
                    `No vacation date data found for ${decoded.externalProductId}`,
                );
                throw createError({
                    statusCode: 404,
                    statusMessage: 'No vacation date data found',
                });
            }

            const {data: vacationData, error: vacationError} =
                await supabase
                    .from('VACATIONS')
                    .select(
                        'id, HOTELS(title, photos_urls, photos_urls_cached, city, country, hotel_stars, min_price, description, html_meta_description)',
                    )
                    .eq('id', Number(vacationDateData.vacation_id))
                    .limit(1)
                    .single();

            if (vacationError) {
                console.error(
                    `Error fetching vacation data for ${vacationDateData.vacation_id}:`,
                    vacationError,
                );
                throw createError({
                    statusCode: 500,
                    statusMessage: 'Error fetching vacation data',
                });
            }

            if (vacationData && vacationData.HOTELS) {
                const hotel = vacationData.HOTELS;

                if (
                    hotel.photos_urls_cached &&
                    hotel.photos_urls_cached.length > 0
                ) {
                    // get supabase bucket URL
                    const {data: bucketData} = supabase.storage
                        .from('hotel-images')
                        .getPublicUrl(hotel.photos_urls_cached[0]);

                    if (bucketData && bucketData.publicUrl) {
                        // replace the first part of each URL with the bucket URL
                        const newUrls = hotel.photos_urls_cached.map(
                            url => {
                                const publicUrlWithoutLastPart =
                                    bucketData.publicUrl
                                        .split('/')
                                        .slice(0, -1)
                                        .join('/');
                                return publicUrlWithoutLastPart + '/' + url;
                            },
                        );

                        const newUrlsWithoutTrailingSlash = newUrls.map(
                            url => url.replace(/\/+$/, ''),
                        );
                        hotel.photos_urls = newUrlsWithoutTrailingSlash;
                    }
                }

                vacationTemplateData.push({
                    catering: vacationDateData.catering || '',
                    start_date: vacationDateData.start_date || '',
                    end_date: vacationDateData.end_date || '',
                    transportation: vacationDateData.transportation || '',
                    vacation_id: vacationDateData.vacation_id || 0,
                    title: hotel.title || '',
                    photos_urls: hotel.photos_urls || [],
                    city: hotel.city || '',
                    country: hotel.country || '',
                    rating: hotel.hotel_stars || 4,
                    min_price: vacationDateData.discounted_price || hotel.min_price || 0,
                    originalTourToken: tourId,
                    description: hotel.description || '',
                    adults: decoded.adults || 0, 
                });
            } else {
                console.warn(
                    `No hotel data found for vacation_id: ${vacationDateData.vacation_id}`,
                );
                throw createError({
                    statusCode: 404,
                    statusMessage: 'No hotel data found',
                });
            }
        } catch (jwtError) {
            console.error(`Error decoding JWT ${tourId}:`, jwtError);
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid JWT token',
            });
        }
        return vacationTemplateData;
    } catch (error) {
        console.error('Vacation template generation error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error generating vacation template',
        });
    }
});
