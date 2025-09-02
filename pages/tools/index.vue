<template>
    <div class="items-center">
        <div class="flex justify-center gap-10 items-center min-h-[75vh]">
            <NuxtLink to="/tools/tours-url-builder">
                <div
                    class="text-center items-center flex flex-col gap-6 rounded-xl border border-base-300 bg-base-300 py-12 px-16"
                >
                    <Icon icon="icon-park:share-one" class="w-16 h-16" />
                    <h2 class="text-3xl font-semibold">Tours URL Builder</h2>
                </div>
            </NuxtLink>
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
                    <Icon icon="icon-park:copy-link" class="w-16 h-16" />
                    <h2 class="text-3xl font-semibold">Newsletter Tool</h2>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>
