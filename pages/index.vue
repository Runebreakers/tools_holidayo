<template>
    <div class="items-center">
        <div class="flex flex-col justify-center gap-16 items-center h-[50vw]">
            <div class="flex flex-col items-center gap-6">
                <h1 class="text-4xl text-center font-bold">Holidash</h1>
                <p class="text-gray-500 text-center text-lg">
                    Vitajte v administrácii Holidash!
                </p>
            </div>
            <div class="flex justify-center gap-10 items-center flex-wrap">
                <NuxtLink to="/orders">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon icon="noto:books" class="w-16 h-16" />
                        <h2 class="text-3xl text-white font-semibold">
                            Objednávky
                        </h2>
                    </div>
                </NuxtLink>
                <NuxtLink to="/customers">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon
                            icon="noto:people-holding-hands"
                            class="w-16 h-16"
                        />
                        <h2 class="text-3xl text-white font-semibold">
                            Zákazníci
                        </h2>
                    </div>
                </NuxtLink>
                <NuxtLink to="/business-cases">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon icon="noto:briefcase" class="w-16 h-16" />
                        <h2 class="text-3xl text-white font-semibold">
                            Business cases
                        </h2>
                    </div>
                </NuxtLink>
                <NuxtLink to="/chat">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon
                            icon="fluent-color:chat-multiple-24"
                            class="w-16 h-16"
                        />
                        <h2 class="text-3xl text-white font-semibold">Chat</h2>
                    </div>
                </NuxtLink>
                <NuxtLink to="/vacation-search">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon
                            icon="noto:magnifying-glass-tilted-right"
                            class="w-16 h-16"
                        />
                        <h2 class="text-3xl text-white font-semibold">
                            Vacation Search
                        </h2>
                    </div>
                </NuxtLink>
                <NuxtLink to="/tools">
                    <div
                        class="text-center items-center flex flex-col gap-6 rounded-xl border border-gray-700 bg-gray-900 py-12 w-64"
                    >
                        <Icon icon="openmoji:toolbox" class="w-16 h-16" />
                        <h2 class="text-3xl text-white font-semibold">Tools</h2>
                    </div>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>
