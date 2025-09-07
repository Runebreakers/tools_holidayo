<template>
    <main class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4">Newsletter Builder Tool</h1>
        <p class="mb-6">
            Enter URLs of tours to generate a newsletter. The tool will parse
            the URLs and fetch the necessary data to create a visually appealing
            newsletter.
        </p>

        <button class="btn btn-primary w-40 mb-4" @click="addInput">
                + Add another URL
        </button>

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
                class="btn btn-secondary w-40"
                :disabled="parsedTourIds.length === 0 || loading"
                @click="generateNewsletter"
            >
                {{ loading ? 'Generating...' : 'Generate newsletter' }}
            </button>
        </div>
        <div v-if="newsletterData.length > 0">
            <div class="mt-4">
                <Accordion title="Newsletter preview" unique-id="newsletter-preview">
                    <NewsletterTable
                        :newsletter-data="newsletterDataWithSelectedImages"
                        :newsletter-data-rows="newsletterDataRows"
                        :format-dates="formatDates"
                        :format-transportation="formatTransportation"
                        @open-original-url="openOriginalUrl"
                    />
                </Accordion>
            </div>
            <div class="mt-4">
                <Accordion title="HTML Code Editor" unique-id="html-code-editor">         
                    <ClientOnly>
                        <CodeEditor
                            v-model="htmlCode"
                            :read-only="true"
                            :language="'html'"
                            :height="editorHeight"
                        />
                        <button
                            style="
                                position: absolute;
                                top: 80%;
                                right: 95%;
                                z-index: 10;
                                cursor: pointer;
                                display: flex;
                            "
                            aria-label="Copy HTML"
                            title="Copy HTML"
                            @click="copyToClipboard"
                        >
                            <Icon icon="icon-park:copy-link" class="w-5 h-5" />
                        </button>
        
                        <div
                            style="
                                position: absolute;
                                left: 0;
                                right: 0;
                                bottom: -6px;
                                height: 12px;
                                cursor: ns-resize;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                            "
                            @mousedown="startResize"
                        >
                            <div
                                style="
                                    width: 80px;
                                    height: 4px;
                                    border-radius: 2px;
                                    background: #c7c7c7;
                                "
                            ></div>
                        </div>
                    </ClientOnly>            
                </Accordion>
            </div>
            <div>
                <Accordion title="Image selector" unique-id="image-selector">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 p-4">
                        <Card
                            v-for="(card, index) in newsletterData"
                            :key="index"
                            :title="card.title"
                            :photos-url="card.photos_urls"
                            :selected-photo="getSelectedImage(card.photos_urls)"
                            @photo-selected="(photo) => handlePhotoSelected(card.photos_urls, photo)"
                        />
                    </div>
                </Accordion>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import {toast} from '@steveyuowo/vue-hot-toast';
import {ref, computed, onBeforeUnmount} from 'vue';
import CodeEditor from '~/components/CodeEditor.vue';
import Card from '~/components/Card.vue';
import type {NewsletterData} from '~/types/client/newsletter-tool.ts';

interface UrlInput {
    value: string;
}

const urlInputs = ref<UrlInput[]>([{value: ''}]);
const parsedTourIds = ref<string[]>([]);
const newsletterData = ref<NewsletterData[]>([]);
const loading = ref(false);
const tourTokenToUrlMap = ref<Map<string, string>>(new Map());
const htmlCode = ref('');
const editorHeight = ref('280px');
const selectedImages = ref<Map<string, string>>(new Map());

let isResizing = false;
let startY = 0;
let startHeightPx = 280;

// Helper function to get array key for selectedImages Map
function getArrayKey(photosUrls: string[]): string {
    return photosUrls.join('|');
}

// Helper function to get selected image for a photos array
function getSelectedImage(photosUrls: string[]): string {
    const arrayKey = getArrayKey(photosUrls);
    return selectedImages.value.get(arrayKey) || photosUrls[0] || '';
}

// Computed property to merge newsletter data with selected images
const newsletterDataWithSelectedImages = computed(() => {
    return newsletterData.value.map(card => {
        const selectedImage = getSelectedImage(card.photos_urls);
        return {
            ...card,
            photos_urls: [
                selectedImage,
                ...card.photos_urls.filter(url => url !== selectedImage)
            ]
        };
    });
});

function handlePhotoSelected(photosUrls: string[], photo: string) {
    const arrayKey = getArrayKey(photosUrls);
    selectedImages.value.set(arrayKey, photo);
    // Regenerate HTML code with new image selection
    generateHtmlCode();
}

function pxToNumber(px: string) {
    return Number(px.replace('px', '')) || 0;
}

function startResize(e: MouseEvent) {
    isResizing = true;
    startY = e.clientY;
    startHeightPx = pxToNumber(editorHeight.value);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopResize);
}

function onMouseMove(e: MouseEvent) {
    if (!isResizing) return;
    const delta = e.clientY - startY;
    const next = Math.min(
        Math.max(startHeightPx + delta, 150),
        window.innerHeight * 0.8,
    );
    editorHeight.value = `${Math.round(next)}px`;
}

function stopResize() {
    isResizing = false;
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', stopResize);
}

onBeforeUnmount(() => {
    stopResize();
});

//for 2 cards in 1 row
const newsletterDataRows = computed(() => {
    const rows: NewsletterData[][] = [];
    const dataWithSelectedImages = newsletterDataWithSelectedImages.value;
    for (let i = 0; i < dataWithSelectedImages.length; i += 2) {
        rows.push(dataWithSelectedImages.slice(i, i + 2));
    }
    return rows;
});

function addInput() {
    urlInputs.value.push({value: ''});
}

function removeInput(index: number) {
    urlInputs.value.splice(index, 1);
    reparseAllInputs();
}

function reparseAllInputs() {
    const allIds: string[] = [];
    tourTokenToUrlMap.value.clear();
    urlInputs.value.forEach(input => {
        const ids = parseTourIdsFromUrl(input.value);
        if (ids) {
            ids.forEach(id => {
                tourTokenToUrlMap.value.set(id, input.value);
            });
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

function openOriginalUrl(card: NewsletterData) {
    const originalUrl = tourTokenToUrlMap.value.get(card.originalTourToken);
    if (originalUrl) {
        window.open(originalUrl, '_blank');
    }
}

function formatDates(startDate: string, endDate: string): string {
    if (!startDate || !endDate) return '';
    const days = ['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'];
    try {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const startDay = days[start.getDay()];
        const endDay = days[end.getDay()];
        const formatDate = (date: Date) => {
            const day = date.getDate();
            const month = date.getMonth() + 1;
            const year = date.getFullYear();
            return `${day}.${month}.${year}`;
        };
        return `${formatDate(start)} - ${formatDate(end)} - ${startDay}/${endDay}`;
    } catch (error) {
        console.error('Error formatting dates:', error);
        return `${startDate} - ${endDate}`;
    }
}

function formatTransportation(transportation: string): string {
    if (!transportation) return '';
    return transportation
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

async function generateNewsletter() {
    try {
        if (parsedTourIds.value.length === 0) {
            console.error('No valid tour IDs found');
            return;
        }
        loading.value = true;
        const response: NewsletterData[] = await $fetch('/api/tools/newsletter-generator', {
            method: 'POST',
            body: {
                tourIds: parsedTourIds.value,
            },
        });
        newsletterData.value = response;
        // Reset selected images when new data is generated
        selectedImages.value.clear();
        return newsletterData.value;
    } catch (error) {
        console.error('Error generating newsletter:', error);
    } finally {
        generateHtmlCode();
        loading.value = false;
    }
}

function generateHtmlCode() {
    const dataToUse = newsletterDataWithSelectedImages.value;
    const rows: NewsletterData[][] = [];
    for (let i = 0; i < dataToUse.length; i += 2) {
        rows.push(dataToUse.slice(i, i + 2));
    }

    const htmlTemplate = `<table class="row row-6" align="center" width="100%" border="0" cellpadding="0" cellspacing="0" style="mso-table-lspace:0;mso-table-rspace:0;">
            <tbody>
        ${rows
            .map(
                rowCards => `<tr>
                <td>
                    <table align="center" border="0" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;margin:0 auto;color:#000;" width="600">
                        <tbody>
                            <tr>
                                ${rowCards
                                    .map(
                                        card => `<td width="50%" style="width:50%;text-align:left;padding:5px;vertical-align:top;">
                                    <a href="${card.url_slag}" target="_blank" style="text-decoration:none;color:inherit;font-family:Tahoma,Verdana,Segoe,sans-serif;display:block;text-align:center;">
                                    <table width="100%" bgcolor="#ffffff" style="border-radius:16px;width:100%;">
                                        <tr>
                                        <td style="padding:0;">
                                            <img 
                                                src="${card.photos_urls[0]}" 
                                                alt="${card.title || 'hotel_title'}" 
                                                style="border-radius:16px 16px 0 0;width:100%;height:160px;object-fit:cover;display:block;"
                                            >
                                        </td>
                                        </tr>
                                        <tr>
                                        <td style="padding:5px 10px 0;color:#999999;font-size:90%;text-align:left;">📍 ${card.city || ''}, ${card.country || ''}</td>
                                        </tr>
                                        <tr>
                                        <td style="padding:0 10px 5px;">
                                            <p style="font-size:90%;font-weight:bold;margin:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">
                                            <span style="display:inline-block;max-width:80%;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;">${card.title || ''}</span>
                                            ${card.rating ? `<span style="white-space:nowrap;vertical-align:middle;"> ${card.rating}⭐</span>` : ''}
                                            </p>
                                        </td>
                                        </tr>
                                        <tr>
                                        <td style="color:#333;text-align:left;padding:0 10px 5px;font-size:85%;">
                                            <span style="white-space:nowrap;display:inline-block;">
                                            <span style="font-weight:bold;color:#000;">🗓️ ${formatDates(card.start_date, card.end_date)} - ${card.nights} nocí</span> 
                                            </span>
                                        </td>
                                        </tr>
                                        <tr>
                                        <td style="color:#333;text-align:left;padding:0 10px 5px;font-size:85%;">🍴 ${card.catering || ''} <span style="float:right;">✈️ ${formatTransportation(card.transportation)}</span></td>
                                        </tr>
                                        <tr>
                                        <td style="padding:0 10px 10px;">
                                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="font-size:90%;font-weight:bold;color:#18A7B5;text-align:left;">od ${card.min_price || 'min_price'}€/os</td>
                                                <td align="right">
                                                <a href="${tourTokenToUrlMap.value.get(card.originalTourToken) || '#'}" target="_blank" style="background-color:#04cedb;color:white;border-radius:6px;padding:8px 12px;text-decoration:none;font-weight:bold;display:inline-block;border:none;">Zobraziť</a>
                                                </td>
                                            </tr>
                                            </table>
                                        </td>
                                        </tr>
                                    </table>
                                    </a>
                                </td>`,
                                    )
                                    .join('\n')}
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>`,
            )
            .join('\n')}
        </tbody>
    </table>`;
    htmlCode.value = htmlTemplate;
}

async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(htmlCode.value);
        toast.success('HTML code copied to clipboard!', {
            position: 'middle-center',
        });
    } catch (error) {
        console.error('Failed to copy text: ', error);
        toast.error('Failed to copy HTML code. Please try again.');
    }
}
</script>