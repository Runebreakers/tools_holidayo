import { jwtDecode } from 'jwt-decode';
import { serverSupabaseServiceRole } from '#supabase/server';

export default defineEventHandler(async (event) => {
    const supabase = serverSupabaseServiceRole(event);
    const tourId = getRouterParam(event, 'tour-id');
    console.log(tourId)
    interface NewsletterData {
        title: string;
        url_slag: string;
        photos_urls: string[];
        city: string;
        country: string;
        rating: number;
        min_price: number;
    }

    try {
        const payload = await readBody(event);
        console.log(payload)
        const { tourIds } = payload;

        if (!tourIds || !Array.isArray(tourIds)) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid tourIds provided'
            });
        }

        const newsletterData: NewsletterData[] = [];

        for (const tourId of tourIds) {
            try {                
                const decoded = jwtDecode(tourId) as 
                    { 
                        externalProductId: string,
                        adults: number;
                        children: number;
                        catering: string;
                        roomType: string;
                    };
                
                if (!decoded.externalProductId) {
                    console.warn(`No externalProductId found in JWT: ${tourId}`);
                    continue;
                }

                const { data: hotelData, error: hotelError } = await supabase
                    .from('VACATION_DATES')
                    .select('*')
                    .eq('external_date_id', decoded.externalProductId)

                if (hotelError) {
                    console.error(`Error fetching hotel for externalProductId ${decoded.externalProductId}:`, hotelError);
                    throw hotelError;
                }

                if (hotelData) {
                    hotelData.forEach(hotel => {
                        newsletterData.push({
                            title: hotel.title || hotel.name,
                            url_slag: hotel.url_slag || '',
                            photos_urls: hotel.photos_urls || [],
                            city: hotel.city,
                            country: hotel.country,
                            rating: hotel.rating,
                            min_price: hotel.min_price
                        });
                    });
                }
            } catch (jwtError) {
                console.error(`Error decoding JWT ${tourId}:`, jwtError);
                continue;
            }
        }
        console.log(newsletterData);
        return newsletterData;

    } catch (error) {
        console.error('Newsletter generation error:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error generating newsletter'
        });
    }
});