<template>
    <main class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4">Tours URL Builder</h1>
        <p class="mb-6">
            Enter one or more URLs below. We'll extract any
            <code>tour-id</code>, <code>tour_ids</code>, <code>tour_id</code>,
            or <code>tour-ids</code>
            query parameters and combine them into a single URL. Then we’ll
            shorten it.
        </p>

        <!-- Input fields -->
        <div class="flex flex-col gap-4 mb-4">
            <div
                v-for="(input, index) in urlInputs"
                :key="index"
                class="flex items-center gap-2"
            >
                <input
                    v-model="input.value"
                    type="text"
                    placeholder="Paste your URL here"
                    class="input input-bordered w-full"
                    @input="reparseAllInputs"
                />
                <button
                    v-if="urlInputs.length > 1"
                    class="btn btn-error"
                    @click="removeInput(index)"
                >
                    Remove
                </button>
            </div>
        </div>

        <div class="mb-4">
            <button class="btn btn-primary" @click="addInput">
                + Add another URL
            </button>
        </div>

        <!-- Display extracted Tour IDs -->
        <div class="mb-4">
            <h2 class="text-lg font-semibold">Extracted Tour IDs:</h2>
            <ul class="list-disc list-inside">
                <li v-for="(id, idx) in allTourIds" :key="idx">
                    {{ id }}
                </li>
            </ul>
            <p v-if="allTourIds.length === 0" class="italic text-gray-500">
                No tour IDs extracted yet.
            </p>
        </div>

        <!-- Generate final + short URL -->
        <button
            class="btn btn-accent mb-4"
            :disabled="allTourIds.length === 0"
            @click="generateAndShortenUrl"
        >
            Generate Short URL
        </button>

        <!-- Output final "short" URL -->
        <div
            v-if="shortUrl"
            class="alert alert-success shadow-lg flex flex-col items-start gap-2"
        >
            <span class="font-bold">Short URL:</span>
            <a
                :href="shortUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="break-all text-blue-600 underline"
            >
                {{ shortUrl }}
            </a>
        </div>

        <!-- Recent URLs container -->
        <section class="mt-8">
            <h2 class="text-xl font-semibold mb-4">Recent Short URLs</h2>

            <div v-if="recentUrls.length === 0" class="text-gray-500 italic">
                Loading recent URLs...
            </div>

            <div v-else class="overflow-x-auto">
                <table class="table w-full">
                    <thead>
                        <tr>
                            <th>Token</th>
                            <th>Hotel</th>
                            <th>Short URL</th>
                            <th>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="(record, idx) in recentUrls"
                            :key="record.id || idx"
                        >
                            <td>
                                {{ record.token }}
                            </td>
                            <td>
                                <div class="flex items-center gap-2">
                                    <img
                                        :src="record.HOTELS.photos_urls[0]"
                                        alt="Hotel photo"
                                        class="w-8 h-8 rounded-full"
                                    />
                                    <span>{{ record.HOTELS.title }}</span>
                                </div>
                            </td>
                            <td>
                                <!-- Format the short URL however you need (e.g. /t/{token}) -->
                                <a
                                    :href="`https://holidayo.com/vyber-dovolenky/${record.token}`"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="text-blue-600 underline"
                                >
                                    {{
                                        `https://holidayo.com/vyber-dovolenky/${record.token}`
                                    }}
                                </a>
                            </td>
                            <td>
                                <!-- If you store created_at in the DB -->
                                {{ formatDate(record.created_at) }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
import {ref, computed} from 'vue';

// This interface just helps with type safety.
interface UrlInput {
    value: string;
}

const urlInputs = ref<UrlInput[]>([{value: ''}]);
const parsedTourIds = ref<string[]>([]);

// The short URL that you get after calling your API endpoint
const shortUrl = ref<string>('');

// Computed convenience for all Tour IDs
const allTourIds = computed(() => parsedTourIds.value);
const currentHotelSlug = ref<string>('');

/**
 * Add a blank input row
 */
function addInput() {
    urlInputs.value.push({value: ''});
}

/**
 * Remove an existing input row
 */
function removeInput(index: number) {
    urlInputs.value.splice(index, 1);
    reparseAllInputs();
}

/**
 * Parse all input fields to extract IDs, update `parsedTourIds`.
 */
function reparseAllInputs() {
    const allIds: string[] = [];

    urlInputs.value.forEach(input => {
        const foundIds = parseTourIdsFromUrl(input.value);
        const foundHotelSlug = parseHotelSlugFromUrl(input.value);
        allIds.push(...foundIds);
        currentHotelSlug.value = foundHotelSlug;
    });

    parsedTourIds.value = allIds;
}

/**
 * Parse a single URL string, returning an array of Tour IDs found.
 */
function parseTourIdsFromUrl(url: string): string[] {
    try {
        const parsed = new URL(url);
        const queryParams = parsed.searchParams;

        const result: string[] = [];

        // Parameter names we care about:
        const paramNames = ['tour-id', 'tour_id', 'tour-ids', 'tour_ids'];
        for (const paramName of paramNames) {
            // check if param is present
            if (!queryParams.has(paramName)) continue;

            // getAll(...) handles repeated parameters
            const values = queryParams.getAll(paramName);
            for (const val of values) {
                // handle comma-separated
                const splitted = val
                    .split(',')
                    .map(entry => entry.trim())
                    .filter(Boolean);
                result.push(...splitted);
            }
        }
        return result;
    } catch (error) {
        console.error('Error parsing URL:', error);
        return [];
    }
}

function parseHotelSlugFromUrl(url: string): string {
    try {
        const parsed = new URL(url);
        const pathname = parsed.pathname;
        const parts = pathname.split('/dovolenka/');
        // return parts 1 without ?
        return parts[1].split('?')[0];
    } catch (error) {
        console.error('Error parsing URL:', error);
        return '';
    }
}

/**
 * Build the "long" URL with ?tour-id=xxx repeated for all IDs.
 * Then call the server to store it under a short token.
 */
async function generateAndShortenUrl() {
    // 1. Build the final "long" URL
    if (!allTourIds.value.length) {
        shortUrl.value = '';
        return;
    }

    // 2. Generate a token (e.g., random string)
    const token = generateRandomToken(6);

    // 3. Call our /api/tools/tours-url-builder endpoint with { token, url }
    try {
        const result = await $fetch('/api/tools/tours-url-builder', {
            method: 'PUT',
            body: {
                token: token,
                tour_ids: allTourIds.value,
                hotel_slug: currentHotelSlug.value,
            },
        });

        // If the endpoint returns 'success', build our short URL
        if (result === 'success') {
            // Format the short link however you like:
            // e.g. yourdomain.com/t/<token>
            // or yourdomain.com/tools/tours-short/<token>, etc.
            shortUrl.value = `https://holidayo.com/vyber-dovolenky/${token}`;
            fetchRecentUrls();
        }
    } catch (error) {
        console.error('Error creating short URL', error);
    }
}

/**
 * Generate a simple random alphanumeric token of given length.
 * You can use any approach you like (crypto, etc.).
 */
function generateRandomToken(length = 6): string {
    const chars =
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        result += chars.charAt(randomIndex);
    }
    return result;
}

type UrlRecord = {
    id?: number;
    token: string;
    tour_ids: string[];
    created_at?: string;
    HOTELS: {
        title: string;
        photos_urls: string[];
    };
};

const recentUrls = ref<UrlRecord[]>([]);

// Called on component mount
onMounted(() => {
    fetchRecentUrls();
});

// GET the last 10 short URLs from our new endpoint
async function fetchRecentUrls() {
    try {
        // Because our new endpoint is the same path (but GET)
        // as the PUT endpoint, we simply call `/api/tools/tours-url-builder`
        // @ts-ignore
        const data: UrlRecord[] = await $fetch(
            '/api/tools/tours-url-builder/recent',
            {
                method: 'GET',
            },
        );
        recentUrls.value = data;
    } catch (error) {
        console.error('Failed to fetch recent URLs:', error);
    }
}

// Simple date formatter (optional)
function formatDate(dateString?: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString();
}
</script>
