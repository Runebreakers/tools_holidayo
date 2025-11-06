<template>
    <main class="container mx-auto p-4">
        <header class="mb-6">
            <h1 class="text-2xl font-bold">Vacation Template Builder</h1>
            <p class="text-sm text-gray-600 mt-1">
                Paste a tour URL to generate a professional, editable vacation template with all the details.
            </p>
        </header>

        <section class="mb-6">
            <div class="rounded-xl border border-base-200 bg-base-100 p-4 shadow-sm">
                <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-3 text-sm">
                        <div class="badge badge-info badge-outline">
                            URL Input
                        </div>
                        <div
                            class="badge"
                            :class="parsedTourId ? 'badge-success' : 'badge-ghost'"
                        >
                            ID found: {{ parsedTourId ? 'Yes' : 'No' }}
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <button class="btn btn-ghost btn-sm" @click="clearInput">
                            Clear
                        </button>
                    </div>
                </div>
                <div class="flex flex-col gap-3">
                    <div class="flex items-center gap-2">
                        <input
                            v-model="urlInput"
                            type="url"
                            placeholder="https://holidayo.com/dovolenka/titanic-palace-resort?tour-id=<tour-id>"
                            class="input input-bordered w-full"
                            @input="reparseInput"
                        />
                    </div>
                </div>
                <div class="mt-4 flex items-center gap-3">
                    <button
                        class="btn btn-secondary"
                        :disabled="!canGenerate"
                        @click="generateTemplate"
                    >
                        <span
                            v-if="loading"
                            class="loading loading-spinner loading-sm mr-2"
                        />
                        {{ loading ? 'Generating…' : 'Generate vacation template' }}
                    </button>
                    <input 
                        v-model="customTitle"
                        type="text"
                        placeholder="Enter custom title (Last minute, Ultra last minute...)"
                        class="input input-bordered w-full"
                    />
                </div>
            </div>
        </section>
        <!-- Template Preview -->
        <div v-if="showTemplate && vacationTemplateData" class="mt-6">
            <div class="rounded-xl border border-base-200 bg-base-100 p-4 shadow-sm">
                <div class="flex gap-2 mb-4">
                    <button class="btn btn-secondary px-10" @click="editContent" :disabled="isEditing">
                        Edit Content
                    </button>
                    <button class="btn btn-primary px-20" @click="printSection">
                        Print
                    </button>
                </div>

                <div id="print-area" class="flex flex-col justify-center w-3/5 mx-auto border border-gray-300 rounded-lg overflow-hidden">
                    <!-- Modra cast -->                  
                    <div class="flex flex-col items-center justify-center text-gray-400 p-4 mb-3">
                        <img src="/favicon.ico" alt="Logo" class="mb-1 w-12 h-12"/>
                        <p class="text-s font-bold mb-3">Holidayo</p>
                        <h1 class="text-4xl font-bold">{{ displayTitle }}</h1>
                    </div>
                    <!-- Info -->
                    <div class="p-4">
                        <!-- Nadpis -->
                        <div class="w-full mb-4">
                            <h2 class="text-xl font-bold text-center underline">
                                {{ vacationTemplateData.title }} {{ vacationTemplateData.rating }}⭐ - {{ vacationTemplateData.country }}, {{ vacationTemplateData.city }}
                            </h2>
                        </div>
                        <!-- Obsah -->
                        <div class="grid grid-cols-2 gap-6">
                            <!-- lava strana -->
                            <div class="flex flex-col items-end">
                                <div class="flex flex-col gap-2 mb-6">
                                    <img 
                                        v-if="vacationTemplateData.photos_urls && vacationTemplateData.photos_urls[0]"
                                        :src="vacationTemplateData.photos_urls[0]" 
                                        alt="Hotel image 1" 
                                        class="w-4/5 h-full object-cover ml-auto"
                                    />
                                    <img 
                                        v-if="vacationTemplateData.photos_urls && vacationTemplateData.photos_urls[1]"
                                        :src="vacationTemplateData.photos_urls[1]" 
                                        alt="Hotel image 2" 
                                        class="w-4/5 h-full object-cover ml-auto"
                                    />
                                </div>
                                <div class="flex flex-col gap-2 w-60 mr-10">
                                    <p class="text-gray-400">
                                        <strong class="text-black">{{ Math.ceil(vacationTemplateData.min_price) }} €</strong>/os.
                                    </p>
                                    <hr class="border-gray-300">
                                    <p>Termín: <strong>{{ formatDates(vacationTemplateData.start_date, vacationTemplateData.end_date) }}</strong></p>
                                    <hr class="border-gray-300">
                                    <p>Osoby: <strong>{{ vacationTemplateData.adults }} osoby</strong></p>
                                    <hr class="border-gray-300">
                                    <p>Izba: <strong>Dvojlôžková izba</strong></p>
                                    <hr class="border-gray-300">
                                    <p>Strava: <strong class="text-gray-400">{{ vacationTemplateData.catering }}</strong></p>
                                    <hr class="border-gray-300">
                                    <p>Odlet: <strong>{{ formatTransportation(vacationTemplateData.transportation) }}</strong></p>
                                    <hr class="border-gray-300">
                                    <p><strong>Spolu: {{ Math.ceil(vacationTemplateData.min_price * vacationTemplateData.adults) }} EUR</strong></p>
                                </div>
                            </div>
                            <!-- prava strana -->
                             <div v-if="isEditing" class="relative">
                                 <Editor
                                    v-model="html"
                                    style="height: 70vh"
                                    api-key="wfvq0rwkgvf0f2b12jcp0d0mqtj3t91vcm6zrqo5cex3qyyv"
                                    :init="{
                                        plugins: 
                                            'lists link image media table code accordion anchor autolink code emoticons advlist table help wordcount searchreplace',
                                        toolbar:
                                            'undo redo | formatselect | h2 h3 | bold italic underline strikethrough | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist | link image media table | code accordion anchor | emoticons | searchreplace | wordcount',
                                    }"
                                 />
                                 <div class="flex gap-2 mt-2">
                                    <button class="btn btn-success" @click="saveContent">Save</button>
                                    <button class="btn btn-ghost" @click="cancelEdit">Cancel</button>
                                 </div>
                             </div>
                             <div v-else class="prose max-w-none" style="height: 70vh; overflow-y: auto;">
                                <div v-html="displayContent"></div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Editor from '@tinymce/tinymce-vue'
import type { VacationTemplate } from '~/types/client/vacation-template';
const urlInput = ref<string>('');
const parsedTourId = ref<string>('');
const loading = ref(false);
const showTemplate = ref(false);
const customTitle = ref<string>('')
const html = ref<string>('')
const savedHtml = ref<string>('')
const isEditing = ref(false);
const vacationTemplateData = ref<VacationTemplate>();
const canGenerate = computed(() => parsedTourId.value.length > 0 && !loading.value);
const displayTitle = computed(() => {
    return customTitle.value.trim() || 'Last minute';
})
const displayContent = computed(() => {
    return savedHtml.value || vacationTemplateData.value?.description || '';
})
function reparseInput() {
    const id = parseTourIdFromUrl(urlInput.value);
    parsedTourId.value = id || '';
}
function parseTourIdFromUrl(url: string): string {
    try {
        const parsed = new URL(url);
        const queryParams = parsed.searchParams;
        const paramNames = ['tour-id', 'tour_id', 'tour-ids', 'tour_ids'];
        
        for (const paramName of paramNames) {
            if (queryParams.has(paramName)) {
                const value = queryParams.get(paramName);
                if (value) {
                    return value
                }
            }
        }
        return '';
    } catch (error) {
        console.error('Error parsing URL:', error);
        return '';
    }
}
function clearInput() {
    urlInput.value = '';
    parsedTourId.value = '';
    showTemplate.value = false;
    vacationTemplateData.value = undefined;
    customTitle.value = '';
}
function formatTransportation(transportation: string): string {
    if (!transportation) return '';
    return transportation
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        [1] || '';
}
function formatDates(startDate: string, endDate: string): string {
    if (!startDate || !endDate) return '';
    const months = ['jan', 'feb', 'mar', 'apr', 'máj', 'jún', 'júl', 'aug', 'sep', 'okt', 'nov', 'dec'];
    try {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const formatDate = (date: Date) => {
            const day = date.getDate()
            const month = months[date.getMonth()]
            return `${day} ${month}`;
        }
        return formatDate(start) + ' - ' + formatDate(end) + ' ' + end.getFullYear();
    } catch (error) {
        console.error('Error formatting dates:', error);
        return `${startDate} - ${endDate}`;
    }
    
}
function saveContent () {
    savedHtml.value = html.value;
    isEditing.value = false;
}
function editContent () {
    isEditing.value = true;
}
function cancelEdit () {
    html.value = savedHtml.value || vacationTemplateData.value?.description || '';
    isEditing.value = false;
}
function printSection() {
    const content = document.getElementById('print-area')?.innerHTML;
    if (content) {
        const printWindow = window.open('', '', 'height=600,width=800');
        const styles = Array.from(document.styleSheets)
        .map(styleSheet => {
          try {
            return Array.from(styleSheet.cssRules)
              .map(rule => rule.cssText)
              .join("\n")
          } catch (e) {
            return ""
          }
        })
        .join("\n")
        printWindow?.document.write(
            `
            <html>
                <head>
                    <title>Vacation Template</title>
                    <style>${styles}</style>
                </head>
                <body>${content}</body>
            </html>
            `
        )
        printWindow?.document.close();
        printWindow?.print()
    }
}
async function generateTemplate() {
    try {
        loading.value = true;
        
        const response: VacationTemplate[] = await $fetch('/api/tools/vacation-template', {
             method: 'POST',
             body: {
                 tourId: parsedTourId.value,
             },
         });
        vacationTemplateData.value = response[0];
        html.value = vacationTemplateData.value?.description || '';
        savedHtml.value = '';
        isEditing.value = false;
        
        showTemplate.value = true;
        
    } catch (error) {
        console.error('Error generating vacation template:', error);
    } finally {
        loading.value = false;
    }
}
</script>