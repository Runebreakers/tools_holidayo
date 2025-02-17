// /api/orders.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import type {OrderItem} from '~/types/client/orders';
import type {Database} from '~/types/database.types';
import {getPdfServiceUrl, getAppRequestUrl} from '~/utils/getRequestUrl';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);

    const bookingCode = getRouterParam(event, 'booking_code');

    if (!bookingCode) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing order ID',
        });
    }

    const {data: order, error} = await supabase
        .from('ORDERS')
        .select(
            '*, ORDER_ACTIVITY (*), PAYMENTS_LOG (*), ORDER_PAYMENTS (*), ORDER_DETAILS(*), BUSINESS_CASES (*), ORDERING_PERSON (*, ACCOUNTS (*)), TRAVELERS (*)',
        )
        .eq('booking_code', bookingCode)
        .limit(1)
        .single();

    if (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: error.message,
        });
    }

    if (!order) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Order not found',
        });
    }

    const productsFromPayments: OrderItem['products'] =
        order.ORDER_PAYMENTS.map(payment => ({
            id: payment.id.toString(),
            name: payment.external_id === 'per-adult' ? 'Dospelý' : 'Dieťa',
            price: Number(payment.discounted_price || payment.price),
            quantity: Number(payment.count),
            total:
                (Number(payment.discounted_price) || Number(payment.price)) *
                Number(payment.count),
        }));

    const insuranceProduct: OrderItem['products'][0] | undefined =
        order.external_insurance_id
            ? {
                  id: order.external_insurance_id,
                  name: order.insurance || '',
                  price: order.insurance_price,
                  quantity: order.ORDER_DETAILS[0].adults || 0,
                  total: order.full_price,
              }
            : undefined;

    const orderDocuments = Object.values(
        getDocuments(
            order.travel_office as 'hydrotour' | 'fischersk' | 'kartagosk',
        ),
    ).map(url => {
        return {
            type: 'pdf',
            name: url.split('/')[url.split('/').length - 1],
            createdAt: order.created_at,
            url: url,
        };
    }) as OrderItem['documents'];
    const mappedData: OrderItem = {
        id: order.id.toString(),
        date: order.created_at,
        paymentStatus: order.payment_status || 'pending',
        status: order.status,
        hotelData: {
            id:
                order.ORDER_DETAILS[0].hotel_id?.toString() ||
                order.ORDER_DETAILS[0].id?.toString(),
            name: order.ORDER_DETAILS[0].vacation_name || '',
            image: order.ORDER_DETAILS[0].vacation_thumbnail || '',
            roomType: order.ORDER_DETAILS[0].room_type || '',
            startDate: order.ORDER_DETAILS[0].date_from || '',
            endDate: order.ORDER_DETAILS[0].date_to || '',
            catering: order.ORDER_DETAILS[0].catering || '',
            vacationCity: order.ORDER_DETAILS[0].vacation_city || '',
            vacationCountry: order.ORDER_DETAILS[0].vacation_country || '',
        },
        products: productsFromPayments,
        price: (order.full_price + order.insurance_price).toString(),
        businessCase: order.BUSINESS_CASES[0]?.id?.toString() || '',
        customer: {
            id: order.ORDERING_PERSON[0]?.id,
            name: `${order.ORDERING_PERSON[0]?.first_name || ''} ${order.ORDERING_PERSON[0]?.last_name || ''}`.trim(),
            email: order.ORDERING_PERSON[0]?.email || '',
            phone: order.ORDERING_PERSON[0]?.phone || '',
            avatar: order.ORDERING_PERSON[0]?.ACCOUNTS?.avatar || '',
            street: order.ORDERING_PERSON[0]?.street || '',
            zip: order.ORDERING_PERSON[0]?.zip || '',
            city: order.ORDERING_PERSON[0]?.city || '',
            country: order.ORDERING_PERSON[0]?.country || '',
            sb_user_id: order.sb_user_id || '',
        },
        payments: order.PAYMENTS_LOG.map(payment => ({
            method: payment.source,
            status: payment.status,
            date: payment.created_at,
            vs: payment.booking_code.toString(),
            amount: payment.amount,
        })),
        travelOffice: order.travel_office as OrderItem['travelOffice'],
        travelers: order.TRAVELERS.map(traveler => ({
            name: `${traveler.first_name} ${traveler.last_name}`,
            isOrderingPerson: false, // TODO: Implement in API and Supabase
            nationality: traveler.nationality,
            dateOfBirth: traveler.date_of_birth,
            avatar: '',
        })),
        documents: order.ORDERING_PERSON[0]?.email
            ? [
                  ...orderDocuments,
                  {
                      type: 'pdf',
                      name: `Faktura-${order.ORDERING_PERSON[0]?.first_name}_${order.ORDERING_PERSON[0]?.last_name}.pdf`,
                      createdAt: order.created_at,
                      url: `${getPdfServiceUrl()}/holidayo-invoice/${order.session_id}?apiKey=cfa5ab92-6ddc-4cfc-85b5-34a49c116f04`,
                  },
                  {
                      type: 'pdf',
                      name: `Kontrakt-${order.ORDERING_PERSON[0]?.first_name}_${order.ORDERING_PERSON[0]?.last_name}.pdf`,
                      createdAt: order.created_at,
                      url:
                          order.travel_office === 'hydrotour'
                              ? `${getPdfServiceUrl()}/contract-hydrotour/${order.external_id}?apiKey=cfa5ab92-6ddc-4cfc-85b5-34a49c116f04`
                              : `${getPdfServiceUrl()}/contract-dt/${order.session_id}?apiKey=cfa5ab92-6ddc-4cfc-85b5-34a49c116f04`,
                  },
              ]
            : [],
        activity: order.ORDER_ACTIVITY.map(activity => ({
            date: activity.created_at,
            message: activity.order_activity,
        })),
        bookingCode: order.booking_code!,
        sessionId: order.session_id,
        agentStatus: order.agent_status || 'idle',
    };

    if (insuranceProduct) {
        mappedData.products.push(insuranceProduct);
    }

    return {
        orderDetail: mappedData,
    };
});

const getDocuments = (
    travelOffice: 'hydrotour' | 'fischersk' | 'kartagosk',
) => {
    if (travelOffice === 'hydrotour') {
        return {
            ckVop: `${getAppRequestUrl()}/documents/01-HDT-Vseobecne_podmienky.pdf`,
            holidayoVop: `${getAppRequestUrl()}/obchodne-podmienky`,
            certificatInsPoist: `${getAppRequestUrl()}/documents/02HDT-CPI2024.pdf`,
            ecpInfoDoc: `${getAppRequestUrl()}/documents/01-ECP_Informacny-dokument.pdf`,
            ecpKompletPoist: `${getAppRequestUrl()}/documents/02-ECP_Komplexne-cestovne-poistenie-k-zajazdom.pdf`,
            ecpVpp: `${getAppRequestUrl()}/documents/03-ECP_Vseobecne-poistne-podmienky.pdf`,
            ecpGdpr: `${getAppRequestUrl()}/documents/04-ECP_GDPR.pdf`,
        };
    }

    return {
        ckVop: `${getAppRequestUrl()}/documents/01-DT-Vseobecne_podmienky.pdf`,
        holidayoVop: `${getAppRequestUrl()}/obchodne-podmienky`,
        certificatInsPoist: `${getAppRequestUrl()}/documents/02DT-CPI2024.pdf`,
        ecpInfoDoc: `${getAppRequestUrl()}/documents/01-ECP_Informacny-dokument.pdf`,
        ecpKompletPoist: `${getAppRequestUrl()}/documents/02-ECP_Komplexne-cestovne-poistenie-k-zajazdom.pdf`,
        ecpVpp: `${getAppRequestUrl()}/documents/03-ECP_Vseobecne-poistne-podmienky.pdf`,
        ecpGdpr: `${getAppRequestUrl()}/documents/04-ECP_GDPR.pdf`,
    };
};
