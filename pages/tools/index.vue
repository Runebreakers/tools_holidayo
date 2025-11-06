<template>
    <div class="items-center">
        <div class="flex justify-center gap-10 items-center min-h-[75vh]">
            <NuxtLink to="/tools/url-shortener">
                <div
                    class="text-center items-center flex flex-col gap-6 rounded-xl border border-base-300 bg-base-300 py-12 px-16"
                >
                    <Icon icon="icon-park:copy-link" class="w-16 h-16" />
                    <h2 class="text-3xl font-semibold">URL Shortener</h2>
                </div>
            </NuxtLink>
            <NuxtLink to="/tools/newsletter-tool">
                <div
                    class="text-center items-center flex flex-col gap-6 rounded-xl border border-base-300 bg-base-300 py-12 px-16"
                >
                    <Icon icon="twemoji:newspaper" class="w-16 h-16" />
                    <h2 class="text-3xl font-semibold">Newsletter Tool</h2>
                </div>
            </NuxtLink>
            <NuxtLink to="/tools/vacation-template">
                <div
                    class="text-center items-center flex flex-col gap-6 rounded-xl border border-base-300 bg-base-300 py-12 px-16"
                >
                    <Icon icon="icon-park:copy-link" class="w-16 h-16" />
                    <h2 class="text-3xl font-semibold">Vacation Template</h2>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>
