<template>
    <div class="card bg-base-100 card-bordered">
        <div>
            <div class="card-title p-6 pb-4 flex items-center justify-between">
                Posledné aktivity
                <div class="flex items-center gap-2">
                    <ModalNewActivity
                        :bc-id="bcId"
                        @create-business-case-event-success="onRefetch"
                    />
                    <button class="btn btn-sm bg-[#e9e7fd] text-[#7367F0]">
                        <Icon
                            icon="tabler:calendar-plus"
                            class="w-4 h-4"
                        />udalosť
                    </button>
                    <!-- <button class="btn btn-sm">
                        <Icon icon="tabler:mail-forward" class="w-4 h-4" />email
                    </button> -->
                </div>
            </div>
            <div class="mt-1">
                <table class="table">
                    <!-- Table head -->
                    <thead>
                        <tr>
                            <th>Agent</th>
                            <th>Typ</th>
                            <th>Poznámka</th>
                            <th />
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="(event, index) in events"
                            :key="event.id"
                            :class="{'bg-warning/10': index === 0}"
                        >
                            <td>
                                <div class="flex gap-2 items-center">
                                    <!-- <div class="avatar">
                                        <div class="mask mask-circle h-9 w-9">
                                            <img
                                                src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/martin.webp"
                                            >
                                        </div>
                                    </div> -->
                                    <div class="items-center">
                                        <p
                                            class="text-sm font-medium text-nowrap"
                                        >
                                            {{ event.agencyName }}
                                        </p>
                                        <span class="text-xs text-nowrap">
                                            {{
                                                dayjs(event.created_at).format(
                                                    'DD.MM.YYYY, HH:mm',
                                                )
                                            }}</span
                                        >
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="flex gap-1 items-center">
                                    <div
                                        class="relative rounded-full text-error bg-opacity-10 h-10 w-10 flex items-center justify-center"
                                        :class="{
                                            'bg-red-500 text-red-500':
                                                event.type === 'email',
                                            'bg-green-500 text-green-500':
                                                event.type === 'phone',
                                            'bg-primary text-primary':
                                                event.type === 'in_person',
                                        }"
                                    >
                                        <Icon
                                            :icon="
                                                businessCaseEventTypeMapping[
                                                    event.type ?? 'email'
                                                ].icon
                                            "
                                            class="h-6 w-6"
                                        />
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span class="text-sm flex gap-2 items-center">{{
                                    event.text
                                }}</span>
                            </td>
                            <th>
                                <button class="btn btn-ghost btn-sm px-2">
                                    <Icon
                                        icon="tabler:dots-vertical"
                                        class="w-5 h-5"
                                    />
                                </button>
                            </th>
                        </tr>
                    </tbody>
                </table>
                <div class="flex justify-between items-center p-6">
                    <span class="text-sm opacity-50"
                        >Zobrazené {{ page * pageSize - (pageSize - 1) }} -
                        {{ page * pageSize }} z {{ total }}</span
                    >
                    <div class="join">
                        <button
                            :disabled="page === 1"
                            class="join-item btn btn-sm"
                            @click="prevPage"
                        >
                            «
                        </button>
                        <button class="join-item btn btn-sm">
                            {{ page }} of {{ totalPages }}
                        </button>
                        <button
                            :disabled="page === totalPages"
                            class="join-item btn btn-sm"
                            @click="nextPage"
                        >
                            »
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import {defineProps, onMounted, ref} from 'vue';
import dayjs from 'dayjs';
import {
    businessCaseEventTypeMapping,
    type BusinessCaseEvent,
} from '~/types/client/business-cases';
const {bcId} = defineProps<{
    bcId: string;
}>();
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const events = ref<BusinessCaseEvent[]>([]);

const fetchActivities = async () => {
    const response = await $fetch(`/api/business-cases-events/`, {
        method: 'GET',
        params: {
            businessCaseId: bcId,
            page: page.value,
            pageSize: pageSize.value,
            order: 'desc',
        },
    });
    total.value = response.total;
    totalPages.value = Math.ceil(response.total / pageSize.value);
    events.value = response.data;
};
onMounted(() => {
    fetchActivities();
});
const nextPage = () => {
    page.value += 1;
    fetchActivities();
};

const prevPage = () => {
    page.value -= 1;
    fetchActivities();
};

const onRefetch = () => {
    page.value = 1;
    fetchActivities();
};
</script>
