<template>
    <main class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4">
            Newsletter Builder Tool
        </h1>
        <p class="mb-6">
            Enter URLs of tours to generate a newsletter. The tool will parse the URLs and fetch the necessary data to create a visually appealing newsletter.
        </p>

        <div class="flex flex-col gap-4 mb-4">
            <div 
                v-for="(input, index) in urlInputs" 
                :key="index"
                class="flex items-center gap-2"
            >
                <input 
                    v-model="input.value" 
                    placeholder="Enter URL" 
                    class="border p-2 rounded flex-1"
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

        <div class="flex flex-col gap-4 mb-4">
            <button
                class="btn btn-primary"
                @click="addInput"
            >
                + Add another URL
            </button>
            <button 
                class="btn btn-secondary" 
                @click="generateNewsletter"
                :disabled="parsedTourIds.length === 0 || loading"
            >
                {{ loading ? 'Generating...' : 'Generate newsletter' }}
            </button>
        </div>

        <!-- Newsletter Preview -->
        <div v-if="newsletterData.length > 0" class="mt-8">
            <h2 class="text-xl font-bold mb-4">Newsletter Preview</h2>
            <table class="row row-6" align="center" width="100%" border="0" cellpadding="0" cellspacing="0" style="mso-table-lspace:0;mso-table-rspace:0;">
                <tbody>
                    <tr v-for="(rowIndex) in Math.ceil(newsletterData.length / 2)" :key="rowIndex">
                        <td>
                            <table align="center" border="0" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;margin:0 auto;color:#000;" width="600">
                                <tbody>
                                    <tr>
                                        <td v-for="(card, index) in newsletterData" :key="index" width="50%" style="width:50%;text-align:left;padding:5px;vertical-align:top;">
                                            <a :href="card.url_slag" target="_blank" style="text-decoration:none;color:inherit;font-family:Tahoma,Verdana,Segoe,sans-serif;display:block;text-align:center;">
                                            <table width="100%" bgcolor="#ffffff" style="border-radius:16px;width:100%;">
                                                <tr>
                                                <td style="padding:0;">
                                                    <img 
                                                        :src="card.photos_urls[0]" 
                                                        :alt="card.title || 'hotel_title'" 
                                                        style="border-radius:16px 16px 0 0;width:100%;height:160px;object-fit:cover;display:block;"
                                                    >
                                                </td>
                                                </tr>
                                                <tr>
                                                <td style="padding:5px 10px 0;color:#999999;font-size:90%;text-align:left;">📍 {{ card.city || 'destination_city' }}, {{ card.country || 'destination_country' }}</td>
                                                </tr>
                                                <tr>
                                                <td style="padding:0 10px 5px;">
                                                    <p style="font-size:90%;font-weight:bold;margin:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">
                                                    <span style="display:inline-block;max-width:80%;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;">{{ card.title || 'hotel_title' }}</span>
                                                    <span v-if="card.rating" style="white-space:nowrap;vertical-align:middle;"> {{ card.rating }}⭐</span>
                                                    </p>
                                                </td>
                                                </tr>
                                                <tr>
                                                <td style="color:#333;text-align:left;padding:0 10px 5px;font-size:85%;">
                                                    <span style="white-space:nowrap;display:inline-block;">
                                                    <span style="font-weight:bold;color:#000;">🗓️ </span> Rôzne termíny
                                                    </span>
                                                </td>
                                                </tr>
                                                <tr>
                                                <td style="color:#333;text-align:left;padding:0 10px 5px;font-size:85%;">🍴 Rôzne stravovanie <span style="float:right;">✈️ Rôzne letiská</span></td>
                                                </tr>
                                                <tr>
                                                <td style="padding:0 10px 10px;">
                                                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                                    <tr>
                                                        <td style="font-size:90%;font-weight:bold;color:#18A7B5;text-align:left;">od {{ card.min_price || 'min_price' }}€/os</td>
                                                        <td align="right">
                                                        <button style="background-color:#04cedb;color:white;border-radius:6px;padding:8px 12px;text-decoration:none;font-weight:bold;display:inline-block;border:none;">Zobraziť</button>
                                                        </td>
                                                    </tr>
                                                    </table>
                                                </td>
                                                </tr>
                                            </table>
                                            </a>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </main>
</template>

<script setup lang="ts">

    import { ref } from 'vue';

    interface UrlInput {
        value: string;
    }

    interface NewsletterData {
        title: string;
        url_slag: string;
        photos_urls: string[];
        city: string;
        country: string;
        rating: number | null;
        min_price: number | null;
    }

    const urlInputs = ref<UrlInput[]>([{ value: '' }]);
    const parsedTourIds = ref<string[]>([]);
    const newsletterData = ref<NewsletterData[]>([]);
    const loading = ref(false);


    function addInput() {
        urlInputs.value.push({ value: '' });
    }

    function removeInput(index: number) {
        urlInputs.value.splice(index, 1);
        reparseAllInputs();
    }

    function reparseAllInputs() {
        const allIds: string[] = [];
        
        urlInputs.value.forEach(input => {
            const ids = parseTourIdsFromUrl(input.value);
            if (ids) {
                allIds.push(...ids);
            }
        });
        parsedTourIds.value = allIds;
    }

    function parseTourIdsFromUrl(url: string): string[] {
        try {
            const parsed = new URL(url);
            const queryParams = parsed.searchParams;

            const result: string[] = [];

            const paramNames = ['tour-id', 'tour_id', 'tour-ids', 'tour_ids'];
            for (const paramName of paramNames) {
               
                if (!queryParams.has(paramName)) continue;

                const values = queryParams.getAll(paramName);
                for (const val of values) {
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

    async function generateNewsletter() {
        try{
            if (parsedTourIds.value.length === 0) {
                console.error('No valid tour IDs found');
                return
            }
            loading.value = true;

            const response = await $fetch('/api/tools/newsletter-generator', {
                method: 'POST',
                body: {
                    tourIds: parsedTourIds.value
                }
            });

            console.log(response)
            return response
        } catch (error) {
            console.error('Error generating newsletter:', error);
        } finally {
            loading.value = false;
        }
    }
</script>