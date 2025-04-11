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
                                <div class="flex gap-2 items-center flex-row">
                                    <div
                                        class="relative rounded-full text-error bg-opacity-10 h-10 w-10 min-w-10 flex items-center justify-center"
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

                                    <div
                                        class="relative rounded-full bg-opacity-10 h-10 w-10 min-w-10 flex items-center justify-center"
                                        :class="{
                                            'bg-red-500':
                                                event.flow === 'incoming',
                                            'bg-green-500':
                                                event.flow === 'outgoing',
                                        }"
                                    >
                                        <Icon
                                            :icon="
                                                event.flow === 'incoming'
                                                    ? 'tabler:download'
                                                    : 'tabler:upload'
                                            "
                                            class="h-6 w-6"
                                            :class="{
                                                'text-red-500':
                                                    event.flow === 'incoming',
                                                'text-green-500':
                                                    event.flow === 'outgoing',
                                            }"
                                        />
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span
                                    class="text-sm flex gap-2 items-center break-all"
                                    >{{ event.text }}</span
                                >
                            </td>
                            <th>
                                <button
                                    class="btn btn-ghost btn-sm px-2"
                                    @click="onEdit(event)"
                                >
                                    <Icon
                                        icon="tabler:edit"
                                        class="w-5 h-5 text-primary"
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

                <dialog id="edit-modal" class="modal">
                    <div
                        class="modal-box w-11/12 max-4xl text-center px-14 py-10"
                    >
                        <div class="space-y-3 text-sm font-normal">
                            <h3 class="text-2xl font-bold">Nová aktivita</h3>

                            <!-- Activity type selection -->
                            <div class="form-control w-full">
                                <label class="label">
                                    <span class="label-text"
                                        >Vyberte typ aktivity</span
                                    >
                                </label>
                                <select
                                    v-model="editType"
                                    class="select select-bordered w-full"
                                >
                                    <option
                                        value="email"
                                        :selected="editType === 'email'"
                                    >
                                        Email
                                    </option>
                                    <option
                                        value="phone"
                                        :selected="editType === 'phone'"
                                    >
                                        Telefonát
                                    </option>
                                    <option
                                        value="in_person"
                                        :selected="editType === 'in_person'"
                                    >
                                        Osobne
                                    </option>
                                </select>
                            </div>

                            <!-- In / Out selection -->
                            <div
                                class="flex gap-6 items-center text-sm font-normal"
                            >
                                <label class="label cursor-pointer flex gap-2">
                                    <input
                                        v-model="editFlow"
                                        value="incoming"
                                        type="radio"
                                        name="radio-2"
                                        class="radio radio-primary"
                                        :checked="editFlow === 'incoming'"
                                    />
                                    <span class="label-text"
                                        >Prichádzajúca</span
                                    >
                                </label>
                                <label class="label cursor-pointer flex gap-2">
                                    <input
                                        v-model="editFlow"
                                        value="outgoing"
                                        type="radio"
                                        name="radio-2"
                                        class="radio radio-primary"
                                        :checked="editFlow === 'outgoing'"
                                    />
                                    <span class="label-text">Odchádzajúca</span>
                                </label>
                            </div>

                            <!-- Note field -->
                            <div class="form-control">
                                <textarea
                                    v-model="editContent"
                                    placeholder="Poznámka"
                                    class="textarea textarea-bordered w-full"
                                />
                            </div>

                            <!-- Actions -->
                            <div class="modal-action pt-4">
                                <button
                                    class="btn btn-primary"
                                    @click="onSaveBusinessCaseEvent()"
                                >
                                    Uložiť
                                </button>
                                <form method="dialog">
                                    <button id="close-btn" class="btn">
                                        Zrušiť
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </dialog>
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
import {toast} from '@steveyuowo/vue-hot-toast';
const {bcId} = defineProps<{
    bcId: string;
}>();
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const events = ref<BusinessCaseEvent[]>([]);
const selectedEvent = ref<BusinessCaseEvent>();
const editType = ref('');
const editContent = ref('');
const editFlow = ref<'incoming' | 'outgoing'>('incoming');

const onEdit = (event: BusinessCaseEvent) => {
    selectedEvent.value = event;
    editType.value = event.type ?? '';
    editContent.value = event.text ?? '';
    editFlow.value = event.flow ?? 'incoming';
    (document.getElementById('edit-modal') as any)?.showModal();
};

const onSaveBusinessCaseEvent = async () => {
    if (selectedEvent.value) {
        const response = await $fetch(`/api/business-cases-events/`, {
            method: 'PUT',
            body: {
                id: selectedEvent.value.id,
                type: editType.value,
                text: editContent.value,
                flow: editFlow.value,
            },
        });
        if (response !== 'success') {
            toast.error(response);
        } else {
            toast.success('Event updated');
        }
        (document.getElementById('edit-modal') as any)?.close();
        await fetchActivities();
    }
};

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
