import {jwtDecode} from 'jwt-decode';
import {serverSupabaseServiceRole} from '#supabase/server';
import type {NewsletterData} from '~/types/client/newsletter-tool.ts';
import type {Database} from '~/types/database.types';
import {getAppRequestUrl} from '~/utils/getRequestUrl';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole<Database>(event);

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
                            'catering, start_date, end_date, transportation, nights, vacation_id, discounted_price, price, addons',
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
                            'id, HOTELS(title, url_slag, photos_urls, photos_urls_cached, city, country, hotel_stars, min_price)',
                        )
                        .eq('id', Number(vacationDateData.vacation_id))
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

                    // Build app deep link and get a short URL
                    const appBase = getAppRequestUrl();
                    const longUrl = `${appBase}/${hotel.url_slag}?tour-id=${encodeURIComponent(tourId)}`;

                    let shortUrl: string | undefined = undefined;
                    try {
                        const shortenerResp = (await $fetch(
                            '/api/tools/url-shortener',
                            {
                                method: 'PUT',
                                body: {url: longUrl},
                            },
                        )) as {token: string; shortLink: string};
                        shortUrl = shortenerResp?.shortLink || longUrl;
                    } catch (e) {
                        console.warn(
                            'URL shortener failed, falling back to long URL',
                            e,
                        );
                        shortUrl = longUrl;
                    }

                    newsletterData.push({
                        catering: vacationDateData.catering || '',
                        start_date: vacationDateData.start_date || '',
                        end_date: vacationDateData.end_date || '',
                        transportation: vacationDateData.transportation || '',
                        nights: vacationDateData.nights || 0,
                        vacation_id: vacationDateData.vacation_id || 0,
                        title:
                            (hotel.title || '').length > 20
                                ? (hotel.title || '').slice(0, 20) + '...'
                                : hotel.title || '',
                        url_slag: hotel.url_slag || '',
                        short_url: shortUrl,
                        photos_urls: hotel.photos_urls || [],
                        city: hotel.city || '',
                        country: hotel.country || '',
                        rating: hotel.hotel_stars || 4,
                        min_price:
                            vacationDateData.discounted_price ||
                            vacationDateData.price ||
                            hotel.min_price ||
                            0,
                        original_price: Math.floor(
                            (Number(
                                vacationDateData.discounted_price ||
                                    vacationDateData.price ||
                                    hotel.min_price ||
                                    0,
                            ) /
                                75) *
                                100,
                        ),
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
