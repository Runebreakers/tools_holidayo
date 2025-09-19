<template>
    <main class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4">URL Shortener</h1>

        <!-- Input to shorten -->
        <div class="form-control mb-4">
            <label class="label">
                <span class="label-text">Enter a long URL to shorten</span>
            </label>
            <input
                v-model="longUrl"
                type="text"
                placeholder="https://example.com/very-long-url"
                class="input input-bordered w-full"
            />
        </div>

        <button class="btn btn-primary mb-6" @click="shortenUrl">
            Shorten
        </button>

        <!-- Display shortened result -->
        <div
            v-if="shortLink"
            class="alert alert-success flex flex-col gap-2 mb-6"
        >
            <span class="font-semibold">Short URL Created:</span>
            <a
                :href="shortLink"
                target="_blank"
                rel="noopener noreferrer"
                class="underline text-blue-600 break-all"
            >
                {{ shortLink }}
            </a>
        </div>

        <!-- Recent URLs -->
        <section>
            <h2 class="text-xl font-semibold mb-4">Recent Short URLs</h2>

            <div v-if="recentUrls.length === 0" class="text-gray-500 italic">
                Loading recent URLs...
            </div>
            <div v-else class="overflow-x-auto">
                <table class="table w-full">
                    <thead>
                        <tr>
                            <th>Token</th>
                            <th>Short URL</th>
                            <th>Long URL</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="record in recentUrls" :key="record.token">
                            <td>{{ record.token }}</td>
                            <td>
                                <a
                                    :href="`https://holidayo.com/share/${record.token}`"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="underline text-blue-600 break-all"
                                >
                                    {{
                                        `https://holidayo.com/share/${record.token}`
                                    }}
                                </a>
                            </td>
                            <td>
                                <a
                                    :href="record.long_url"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="underline text-blue-600 break-all"
                                >
                                    {{
                                        record.long_url.length > 200
                                            ? `${record.long_url.slice(0, 200)}...`
                                            : record.long_url
                                    }}
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue';

// Our local state
const longUrl = ref('');
const shortLink = ref('');

// For the "recent short URLs" listing
interface ShortUrlRecord {
    token: string;
    long_url: string;
    created_at?: string;
    // if you have id or other columns, add them
}

const recentUrls = ref<ShortUrlRecord[]>([]);

// On page load, fetch the recent 10 links
onMounted(() => {
    fetchRecent();
});

/**
 * Calls GET /api/tools/url-shortener to get last 10 short URLs
 */
async function fetchRecent() {
    try {
        const data = await $fetch<ShortUrlRecord[]>(
            '/api/tools/url-shortener/recent',
            {
                method: 'GET',
            },
        );
        recentUrls.value = data;
    } catch (err) {
        console.error('Failed to fetch recent short URLs:', err);
    }
}

/**
 * Shorten the user-provided long URL:
 *  - calls PUT /api/tools/url-shortener
 *  - sets shortLink to the returned short link
 *  - refreshes the "recent" table
 */
async function shortenUrl() {
    if (!longUrl.value) return;

    try {
        // We expect the response: { token, shortLink }
        const {shortLink: returnedLink} = await $fetch<{
            token: string;
            shortLink: string;
        }>('/api/tools/url-shortener', {
            method: 'PUT',
            body: {
                url: longUrl.value,
            },
        });

        shortLink.value = returnedLink;
        // Clear the input or not, up to you
        longUrl.value = '';

        // Refresh the list
        fetchRecent();
    } catch (err) {
        console.error('Failed to shorten URL:', err);
    }
}
</script>
