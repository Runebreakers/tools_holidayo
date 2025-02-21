export const getHydrotourRequestUrl = () => {
    const vercel = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;

    if (vercel === 'production') {
        return `https://holidayo-hydrotour-api.vercel.app`;
    }

    return 'https://dev-holidayo-hydrotour-api.vercel.app';
};

export const getDerTouristikRequestUrl = () => {
    if (
        process.env.VERCEL_ENV === 'production' ||
        process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
    ) {
        return 'https://beapi.fischer.cz';
    }

    return 'https://beapi-test.fischer.cz';
};

export const getPdfServiceUrl = () => {
    if (
        process.env.VERCEL_ENV === 'production' ||
        process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
    ) {
        return 'https://holidayo-pdf-service.vercel.app';
    }

    return 'https://dev-holidayo-pdf-service.vercel.app';
};

export const getAppRequestUrl = () => {
    const vercel = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;

    if (vercel === 'production') {
        return `https://holidayo-fe-next.vercel.app`;
    }

    return `https://dev-holidayo-fe-next.vercel.app`;
};

export const getDocuments = (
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
