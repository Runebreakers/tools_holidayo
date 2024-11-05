<template>
    <div class="stats shadow">
        <div class="stat">
            <div
                class="stat-figure p-2 bg-secondary/5 rounded-xl text-secondary"
            >
                <Icon icon="tabler:user" class="w-8 h-8" />
            </div>
            <div class="stat-title">Všetky prípady</div>
            <div class="stat-value">1 226</div>
            <div class="stat-desc">od začiatku</div>
        </div>

        <div class="stat">
            <div class="stat-figure p-2 bg-warning/10 rounded-xl text-warning">
                <Icon icon="tabler:user-exclamation" class="w-8 h-8" />
            </div>
            <div class="stat-title">Otvorené prípady</div>
            <div class="stat-value">
                237
                <span class="text-sm text-success">(+42%)</span>
            </div>
            <div class="stat-desc">Za posledný mesiac</div>
        </div>

        <div class="stat">
            <div class="stat-figure p-2 bg-success/10 rounded-xl text-success">
                <Icon icon="tabler:user-check" class="w-8 h-8" />
            </div>
            <div class="stat-title">Úspešne uzavreté</div>
            <div class="stat-value">
                174
                <span class="text-sm text-error">(-14%)</span>
            </div>
            <div class="stat-desc">Za posledný mesiac</div>
        </div>

        <div class="stat">
            <div class="stat-figure p-2 bg-error/10 rounded-xl text-error">
                <Icon icon="tabler:user-plus" class="w-8 h-8" />
            </div>
            <div class="stat-title">Neúspešne uzavreté</div>
            <div class="stat-value">
                63
                <span class="text-sm text-error">(+18%)</span>
            </div>
            <div class="stat-desc">Za posledný mesiac</div>
        </div>
    </div>
</template>
