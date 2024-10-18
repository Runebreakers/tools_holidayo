<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="p-4 grid grid-cols-1 lg:grid-cols-2 justify-between gap-6">
            <!-- Left side -->
            <div class="block space-y-6">
                <div class="card bg-base-100 card-bordered">
                    <div class="card-body gap-0">
                        <div class="card-title items-center flex justify-between">
                            Základné nastavenia
                            <div class="flex gap-4 items-center"/>
                        </div>
                    </div>   
                </div>
                <div class="card bg-base-100 card-bordered">
                    <div class="card-body gap-0">
                        <div class="card-title">Pokročilé nastavenia</div>
                        <div class="mt-1 grid grid-cols-1 gap-5 gap-y-3"/>
                    </div>
                </div>
            </div>
            <!-- Right side -->
            <div class="space-y-4">
                <div class="card bg-base-100 card-bordered">
                    <div class="card-body gap-0">
                        <div class="card-title">Médiá</div>
                        <div class="mt-1 grid grid-cols-1 gap-5 gap-y-3"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
