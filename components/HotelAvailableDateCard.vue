<template>
    <div class="border rounded-xl shadow-sm p-6 space-y-4">
        <div class="grid grid-cols-2 gap-4">
            <div class="flex gap-2 items-center">
                <Icon
                    icon="tabler:moon"
                    class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                />
                <span class="text-gray-900">8 dní / 7 nocí</span>
            </div>
            <div class="flex gap-2 items-center">
                <Icon
                    icon="tabler:plane-departure"
                    class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                />
                <span class="text-gray-900">Bratislava</span>
            </div>
            <div class="flex gap-2 items-center">
                <Icon
                    icon="tabler:calendar-month-filled"
                    class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                />
                <div>
                    <span class="text-gray-900">12.09.2025 - 19.09.2025</span>
                    <p class="text-gray-400 text-sm">Ut - Ut</p>
                </div>
            </div>
            <div class="flex gap-2 items-center">
                <Icon
                    icon="tabler:building-bank"
                    class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                />
                <span class="text-gray-900">Hydrotour</span>
            </div>
        </div>
        <div class="flex gap-4 items-center">
            <span>Ďalšie termíny (± 7 dní):</span>
            <span
                onclick="my_modal_moredates.showModal()"
                class="text-primary font-medium cursor-pointer"
                >Hydrotour (12)</span
            >
            <span
                onclick="my_modal_moredates.showModal()"
                class="text-primary font-medium cursor-pointer"
                >Čedok (3)</span
            >
        </div>
    </div>
</template>
