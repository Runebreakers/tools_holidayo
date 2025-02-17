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
