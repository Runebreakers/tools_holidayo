<template>
    <table
        class="row row-6"
        align="center"
        width="100%"
        border="0"
        cellpadding="0"
        cellspacing="0"
    >
        <tbody>
            <tr
                v-for="(rowCards, rowIndex) in newsletterDataRows"
                :key="rowIndex"
            >
                <td>
                    <table
                        align="center"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        style="
                            width: 100%;
                            max-width: 600px;
                            margin: 0 auto;
                            color: #000;
                        "
                        width="600"
                    >
                        <tbody>
                            <tr>
                                <td
                                    v-for="(card, cardIndex) in rowCards"
                                    :key="cardIndex"
                                    width="50%"
                                    style="
                                        width: 50%;
                                        text-align: left;
                                        padding: 5px;
                                        vertical-align: top;
                                    "
                                >
                                    <a
                                        :href="card.url_slag"
                                        target="_blank"
                                        style="
                                            text-decoration: none;
                                            color: inherit;
                                            font-family:
                                                Tahoma, Verdana, Segoe,
                                                sans-serif;
                                            display: block;
                                            text-align: center;
                                        "
                                    >
                                        <table
                                            width="100%"
                                            bgcolor="#ffffff"
                                            style="
                                                border-radius: 16px;
                                                width: 100%;
                                            "
                                        >
                                            <tr>
                                                <td style="padding: 0">
                                                    <img
                                                        :src="
                                                            card.photos_urls[0]
                                                        "
                                                        :alt="
                                                            card.title ||
                                                            'hotel_title'
                                                        "
                                                        style="
                                                            border-radius: 16px
                                                                16px 0 0;
                                                            width: 100%;
                                                            height: 160px;
                                                            object-fit: cover;
                                                            display: block;
                                                        "
                                                    >
                                                </td>
                                            </tr>
                                            <tr>
                                                <td
                                                    style="
                                                        padding: 5px 10px 0;
                                                        color: #999999;
                                                        font-size: 90%;
                                                        text-align: left;
                                                    "
                                                >
                                                    📍
                                                    {{ card.city || '' }},
                                                    {{ card.country || '' }}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 0 10px 5px">
                                                    <p
                                                        style="
                                                            font-size: 90%;
                                                            font-weight: bold;
                                                            margin: 0;
                                                            text-align: left;
                                                            white-space: nowrap;
                                                            overflow: hidden;
                                                            text-overflow: ellipsis;
                                                            max-width: 100%;
                                                        "
                                                    >
                                                        <span
                                                            style="
                                                                display: inline-block;
                                                                max-width: 80%;
                                                                overflow: hidden;
                                                                text-overflow: ellipsis;
                                                                vertical-align: middle;
                                                            "
                                                            >{{
                                                                card.title || ''
                                                            }}</span
                                                        >
                                                        <span
                                                            v-if="card.rating"
                                                            style="
                                                                white-space: nowrap;
                                                                vertical-align: middle;
                                                            "
                                                        >
                                                            {{
                                                                ' ' +
                                                                card.rating
                                                            }}⭐</span
                                                        >
                                                    </p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td
                                                    style="
                                                        color: #333;
                                                        text-align: left;
                                                        padding: 0 10px 5px;
                                                        font-size: 85%;
                                                    "
                                                >
                                                    <span
                                                        style="
                                                            white-space: nowrap;
                                                            display: inline-block;
                                                        "
                                                    >
                                                        <span
                                                            style="
                                                                font-weight: bold;
                                                                color: #000;
                                                            "
                                                            >🗓️
                                                            {{
                                                                formatDates(
                                                                    card.start_date,
                                                                    card.end_date,
                                                                )
                                                            }}
                                                            -
                                                            <span style="font-weight: normal"
                                                                >
                                                            ( {{ card.nights }}
                                                            nocí ) </span>
                                                            
                                                            </span
                                                        >
                                                    </span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td
                                                    style="
                                                        color: #333;
                                                        text-align: left;
                                                        padding: 0 10px 5px;
                                                        font-size: 85%;
                                                    "
                                                >
                                                    🍴
                                                    {{ card.catering || '' }}
                                                    <span style="float: right"
                                                        >✈️
                                                        {{
                                                            formatTransportation(
                                                                card.transportation,
                                                            )
                                                        }}</span
                                                    >
                                                </td>
                                            </tr>
                                            <tr>
                                                <td
                                                    style="padding: 0 10px 10px"
                                                >
                                                    <table
                                                        width="100%"
                                                        cellpadding="0"
                                                        cellspacing="0"
                                                        border="0"
                                                    >
                                                        <tr>
                                                            <td
                                                                style="
                                                                    font-size: 90%;
                                                                    font-weight: bold;
                                                                    color: #18a7b5;
                                                                    text-align: left;
                                                                "
                                                            >
                                                                od
                                                                <span
v-if="card.original_price && card.original_price > card.min_price"
                                                                    style="
                                                                        text-decoration: line-through;
                                                                        color: red;
                                                                        font-weight: bold;
                                                                    "
                                                                    >{{ card.original_price }}€&nbsp;</span
                                                                >
                                                                {{
                                                                    card.min_price ||
                                                                    'min_price'
                                                                }}€/os
                                                            </td>
                                                            <td align="right">
                                                                <button
                                                                    style="
                                                                        background-color: #04cedb;
                                                                        color: white;
                                                                        border-radius: 6px;
                                                                        padding: 8px
                                                                            12px;
                                                                        text-decoration: none;
                                                                        font-weight: bold;
                                                                        display: inline-block;
                                                                        border: none;
                                                                    "
                                                                    @click.prevent="
                                                                        $emit(
                                                                            'openOriginalUrl',
                                                                            card,
                                                                        )
                                                                    "
                                                                >
                                                                    Zobraziť
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>
                                        </table>
                                    </a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup lang="ts">
import type {NewsletterData} from '~/types/client/newsletter-tool';

defineProps<{
    newsletterData: NewsletterData[];
    newsletterDataRows: NewsletterData[][];
    formatDates: (startDate: string, endDate: string) => string;
    formatTransportation: (transportation: string) => string;
}>();

defineEmits<{
    openOriginalUrl: [card: NewsletterData];
}>();
</script>
