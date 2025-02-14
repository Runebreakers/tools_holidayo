<template>
    <div class="container mx-auto flex flex-col gap-4 lg:p-4 p-0 -mb-8">
        <!-- controls -->
        <div
            class="flex justify-between pb-2 relative items-center lg:items-start px-4 lg:px-0"
        >
            <h1 class="text-xl font-semibold">Holidayo Live Chat</h1>
            <!-- hidden audio input -->
            <audio
                id="notification"
                src="/new-notification.mp3"
                preload="auto"
                class="hidden"
            />
            <!-- Chat status switch -->
            <div className="form-control w-32">
                <label class="label cursor-pointer">
                    <span class="label-text text-lg font-semibold">{{
                        chatStatus === true ? 'Online' : 'Offline'
                    }}</span>
                    <input
                        v-model="chatStatus"
                        type="checkbox"
                        :class="{
                            'toggle toggle-accent': chatStatus === true,
                            'toggle toggle-ghost': chatStatus === false,
                        }"
                        @change="updateChatStatus"
                    />
                </label>
            </div>
        </div>
        <div class="flex h-[80dvh] bg-base-100 rounded-2xl">
            <!-- Left Panel: Chat List (30vw) -->
            <div
                class="lg:w-[30vw] w-16 flex flex-col border-r border-base-300 overflow-y-auto drawer lg:drawer-open no-scrollbar"
            >
                <input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
                <div
                    class="drawer-content flex flex-col lg:hidden overflow-y-auto no-scrollbar"
                >
                    <label
                        for="my-drawer-2"
                        class="btn sticky top-0 z-10 drawer-button lg:hidden bg-base-100 py-10 content-center mb-2 rounded-none"
                    >
                        <svg
                            class="swap-off fill-current"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 512 512"
                        >
                            <path
                                d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z"
                            />
                        </svg>
                    </label>
                    <ul class="">
                        <li
                            v-for="chat in chats"
                            :key="chat.id"
                            class="flex items-center gap-4 p-2 cursor-pointer hover:bg-base-200 my-1 transition-colors relative rounded-xl"
                            :class="{
                                'bg-base-300':
                                    selectedChat && selectedChat.id === chat.id,
                            }"
                            @click="selectChat(chat)"
                        >
                            <!-- Avatar: Display initials inside a circle -->
                            <div
                                class="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white font-bold"
                            >
                                {{ chat.avatar }}
                            </div>
                            <span
                                v-if="chat.unreadCount > 0"
                                class="absolute top-0 right-0 badge badge-error text-xs"
                            >
                                {{ chat.unreadCount }}
                            </span>
                        </li>
                    </ul>
                </div>
                <div class="drawer-side z-10 no-scrollbar">
                    <label
                        for="my-drawer-2"
                        aria-label="close sidebar"
                        class="drawer-overlay"
                    />
                    <div
                        class="bg-base-100 min-h-full w-80 lg:w-full pt-20 lg:pt-0 rounded-tl-xl rounded-bl-xl"
                    >
                        <!-- Header -->
                        <div
                            class="flex sticky z-10 top-20 lg:top-0 border-b border-base-300 bg-base-100 rounded-tl-xl"
                        >
                            <div
                                class="flex gap-4 p-4 bg-base-200/30 w-full rounded-tl-xl"
                            >
                                <label
                                    class="input input-bordered w-full flex items-center gap-2"
                                >
                                    <input
                                        type="text"
                                        class="grow"
                                        placeholder="Hľadať v chatoch"
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 16 16"
                                        fill="currentColor"
                                        class="h-4 w-4 opacity-70"
                                    >
                                        <path
                                            fill-rule="evenodd"
                                            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                                            clip-rule="evenodd"
                                        />
                                    </svg>
                                </label>
                            </div>
                        </div>
                        <!-- Body -->
                        <div class="p-4 overflow-y-auto">
                            <h2 class="text-xl font-medium my-4">Chats</h2>
                            <ul>
                                <li
                                    v-for="chat in chats"
                                    :key="chat.id"
                                    class="flex items-center gap-4 p-2 cursor-pointer hover:bg-base-200 my-1 transition-colors relative rounded-xl"
                                    :class="{
                                        'bg-base-300':
                                            selectedChat &&
                                            selectedChat.id === chat.id,
                                    }"
                                    @click="selectChat(chat)"
                                >
                                    <!-- Avatar: Display initials inside a circle -->
                                    <div
                                        class="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white font-bold"
                                    >
                                        {{ chat.avatar }}
                                    </div>
                                    <div class="flex-1">
                                        <div
                                            class="font-bold flex items-center gap-2"
                                            :title="chat.email || chat.alias"
                                        >
                                            <span class="block lg:hidden">
                                                {{
                                                    (
                                                        chat.email || chat.alias
                                                    ).slice(0, 20)
                                                }}<span
                                                    v-if="
                                                        (
                                                            chat.email ||
                                                            chat.alias
                                                        ).length > 20
                                                    "
                                                    >...</span
                                                >
                                            </span>
                                            <span class="hidden lg:block">
                                                {{ chat.email || chat.alias }}
                                            </span>

                                            <!-- Unread badge -->
                                            <span
                                                v-if="chat.unreadCount > 0"
                                                class="badge badge-error text-xs"
                                            >
                                                {{ chat.unreadCount }}
                                            </span>
                                        </div>
                                        <div
                                            class="text-sm text-gray-500 truncate max-w-[300px]"
                                        >
                                            {{ chat.lastMessage }}
                                        </div>
                                    </div>
                                    <div class="text-xs text-gray-400 truncate">
                                        {{ chat.timestamp }}
                                    </div>
                                </li>
                            </ul>
                            <!-- Load More Button -->
                            <div
                                v-if="currentPage < totalPages"
                                class="text-center mt-4"
                            >
                                <button
                                    class="btn btn-outline btn-sm"
                                    @click="loadMoreChats"
                                >
                                    Load More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Main Container: Chat History & Message Input (70vw) -->
            <div class="lg:w-[70vw] w-full flex flex-col">
                <div
                    ref="chatContainer"
                    class="flex-1 overflow-y-auto mb-4 no-scrollbar"
                >
                    <div
                        v-if="!selectedChat"
                        class="text-center text-gray-500 mt-8 p-4"
                    >
                        Vyberte chat zo zoznamu pre zobrazenie histórie správ.
                    </div>
                    <div v-else>
                        <!-- Header -->
                        <div class="flex sticky top-0 bg-base-100 rounded-r-xl">
                            <div
                                class="flex items-center justify-between w-full h-[81px] border-b border-base-300 p-4 bg-base-200/30"
                            >
                                <div class="flex items-center gap-4">
                                    <!-- Avatar: Display initials inside a circle -->
                                    <div
                                        class="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white font-bold"
                                    >
                                        {{ selectedChat.avatar }}
                                    </div>
                                    <div class="flex-1">
                                        <div
                                            class="font-bold flex items-center gap-2"
                                        >
                                            Name Surname
                                            <!-- Unread badge -->
                                        </div>
                                        <div
                                            class="text-sm text-gray-500 truncate max-w-[300px]"
                                        >
                                            <span class="block lg:hidden">
                                                {{
                                                    (
                                                        selectedChat.email ||
                                                        selectedChat.alias
                                                    ).slice(0, 20)
                                                }}<span
                                                    v-if="
                                                        (
                                                            selectedChat.email ||
                                                            selectedChat.alias
                                                        ).length > 20
                                                    "
                                                    >...</span
                                                >
                                            </span>
                                            <span class="hidden lg:block">
                                                {{
                                                    selectedChat.email ||
                                                    selectedChat.alias
                                                }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    class="text-red-600 disabled:text-gray-500 flex gap-2 cursor-pointer items-center underline disabled:no-underline [&>span]:text-base-content [&>span]:disabled:text-gray-500"
                                    :disabled="isConversationClosed"
                                    @click="closeConversation"
                                >
                                    <span class="hidden lg:flex"
                                        >Ukončiť chat</span
                                    >
                                    <Icon
                                        icon="radix-icons:exit"
                                        class="h-6 w-6"
                                    />
                                </button>
                            </div>
                        </div>
                        <!-- Body -->
                        <div
                            v-for="msg in messages"
                            :key="msg.id"
                            class="mb-2 flex flex-col p-4"
                            :class="
                                msg.sender === 'agent'
                                    ? 'items-end'
                                    : 'items-start'
                            "
                        >
                            <div
                                class="inline-block p-2 rounded-lg max-w-[60%]"
                                :class="
                                    msg.sender === 'agent'
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-gray-200 text-gray-800'
                                "
                            >
                                {{ msg.content }}
                            </div>
                            <span class="text-xs text-gray-500">{{
                                msg.timestamp
                            }}</span>
                        </div>
                    </div>
                </div>

                <!-- Message Input & Send Button -->
                <div
                    v-if="selectedChat"
                    class="flex items-center gap-2 p-2 lg:p-4"
                >
                    <div class="flex rounded-xl border w-full justify-between">
                        <input
                            v-model="newMessage"
                            type="text"
                            placeholder="Správa..."
                            class="input flex-1 rounded-xl px-3 w-full focus:outline-none focus:ring-0 focus:border-transparent"
                            :disabled="isConversationClosed"
                            @keyup.enter="sendMessage"
                        />

                        <!-- Emoji Picker Button -->
                        <div class="relative">
                            <button
                                class="btn btn-square bg-transparent border-0 shadow-none text-2xl"
                                @click="toggleEmojiPicker"
                            >
                                😀
                            </button>

                            <!-- Emoji Picker -->
                            <emoji-picker
                                v-if="isEmojiPickerVisible"
                                class="absolute bottom-14 right-0 z-10"
                                @emoji-click="handleEmojiClick"
                            />
                        </div>
                    </div>
                    <button
                        class="btn btn-square bg-primary p-2"
                        :disabled="isConversationClosed"
                        @click="sendMessage"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                        >
                            <g fill="none">
                                <path
                                    d="m12.594 23.258l-.012.002l-.071.035l-.02.004l-.014-.004l-.071-.036q-.016-.004-.024.006l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.016-.018m.264-.113l-.014.002l-.184.093l-.01.01l-.003.011l.018.43l.005.012l.008.008l.201.092q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.003-.011l.018-.43l-.003-.012l-.01-.01z"
                                />
                                <path
                                    fill="white"
                                    d="M20.235 5.686c.432-1.195-.726-2.353-1.921-1.92L3.709 9.048c-1.199.434-1.344 2.07-.241 2.709l4.662 2.699l4.163-4.163a1 1 0 0 1 1.414 1.414L9.544 15.87l2.7 4.662c.638 1.103 2.274.957 2.708-.241z"
                                />
                            </g>
                        </svg>
                    </button>
                </div>
            </div>
            <!-- disabled overlay if !chatStatus -->
            <div
                v-if="!chatStatus"
                class="absolute h-fill lg:top-[15%] top-[20%] w-full left-0 bottom-0 bg-black bg-opacity-50 flex items-center justify-center"
            >
                <div class="text-white text-2xl font-bold">
                    Chat je momentálne offline.
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, nextTick, onMounted, onUnmounted, watch, computed} from 'vue';
import type {Database} from '~/types/database.types';
import EmojiPicker from 'vue3-emoji-picker';
import 'vue3-emoji-picker/css';

const isEmojiPickerVisible = ref(false);

const toggleEmojiPicker = () => {
    isEmojiPickerVisible.value = !isEmojiPickerVisible.value;
};

const handleEmojiClick = (emojiObject: {emoji: string}) => {
    newMessage.value += emojiObject.emoji; // Add the selected emoji directly to newMessage
    isEmojiPickerVisible.value = false; // Hide the emoji picker after selection
};

// Create an Audio instance (make sure to have /notification.mp3 in your public folder)
const notificationAudio = new Audio('/new-notification.mp3');

interface ChatItem {
    id: string;
    alias: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
    email: string;
}

interface Message {
    id: number;
    sender: 'agent' | 'customer';
    content: string;
    timestamp: string;
}

const chats = ref<ChatItem[]>([]);
const currentPage = ref(1);
const totalPages = ref(1);
const chatStatus = ref<boolean>(false);

const selectedChat = ref<ChatItem | null>(null);
const messages = ref<Message[]>([]);
const newMessage = ref('');
const chatContainer = ref<HTMLElement | null>(null);
const isConversationClosed = ref(false);

const totalUnread = computed(() =>
    chats.value.reduce((sum, chat) => sum + chat.unreadCount, 0),
);

watch(totalUnread, newVal => {
    document.title = newVal > 0 ? `(${newVal}) New Messages` : 'Chat';
});

async function loadChats() {
    try {
        const result = await $fetch('/api/chat', {
            params: {page: currentPage.value, pageSize: 20},
        });
        // Map each returned row to our ChatItem interface.
        const loadedChats: ChatItem[] = result.chats.map(chat => ({
            id: chat.id,
            alias: chat.alias || 'Unknown',
            avatar: chat.avatar,
            lastMessage: chat.lastMessage || '',
            timestamp: chat.timestamp || '',
            unreadCount: 0,
            email: chat.email || '',
        }));
        if (currentPage.value === 1) {
            chats.value = loadedChats;
        } else {
            chats.value.push(...loadedChats);
        }
        totalPages.value = result.totalPages;
    } catch (error) {
        console.error('Error loading chats:', error);
    }
}

function loadMoreChats() {
    if (currentPage.value < totalPages.value) {
        currentPage.value++;
        loadChats();
    }
}

async function loadChatStatus() {
    try {
        const result = await $fetch('/api/chat/status');
        chatStatus.value = result.status;
    } catch (error) {
        console.error('Error loading chat status:', error);
    }
}

async function updateChatStatus() {
    try {
        await $fetch('/api/chat/status', {
            method: 'POST',
            body: {status: chatStatus.value === true ? 'online' : 'offline'},
        });
    } catch (error) {
        console.error('Error updating chat status:', error);
    }
}

async function selectChat(chat: ChatItem) {
    selectedChat.value = chat;
    // Mark this chat as read
    chat.unreadCount = 0;
    // Clear existing messages
    messages.value = [];
    // Reset closed state before loading
    isConversationClosed.value = false;

    try {
        const messagesData = await $fetch(`/api/chat/${chat.id}`);

        // Check if any row is closed
        const conversationIsClosed = (
            messagesData as Database['public']['Tables']['CHAT']['Row'][]
        ).some(row => row.closed_by !== null);
        isConversationClosed.value = conversationIsClosed;

        messages.value = (
            messagesData as {
                id: number;
                alias: string;
                text: string;
                created_at: string;
                closed_by: 'agent' | 'user' | null;
            }[]
        ).map(msg => ({
            id: msg.id,
            sender: ['agent', 'bot'].includes(msg.alias) ? 'agent' : 'customer',
            content: msg.text,
            timestamp: msg.created_at
                ? new Date(msg.created_at).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                  })
                : '',
        }));
    } catch (error) {
        console.error('Error fetching chat messages:', error);
        messages.value = [
            {
                id: Date.now(),
                sender: 'customer',
                content: 'Chyba načítania histórie chatu.',
                timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            },
        ];
    }

    nextTick(() => {
        if (chatContainer.value) {
            chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
        }
    });
}

async function closeConversation() {
    if (!selectedChat.value || isConversationClosed.value) return;

    try {
        await $fetch(`/api/chat/${selectedChat.value.id}`, {
            method: 'POST',
            body: {
                text: 'Konverzácia bola ukončená agentom.', // or empty string
                closedBy: 'agent',
            },
        });
        // Mark the conversation as closed in the UI
        isConversationClosed.value = true;
    } catch (err) {
        console.error('Error closing conversation:', err);
    }
}

async function sendMessage() {
    if (!newMessage.value.trim() || !selectedChat.value) return;

    const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });
    const message: Message = {
        id: -Date.now(),
        sender: 'agent',
        content: newMessage.value,
        timestamp: time,
    };
    messages.value.push(message);

    // Optionally update the chat preview in the chat list.
    const chatIndex = chats.value.findIndex(
        c => c.id === selectedChat.value?.id,
    );
    if (chatIndex !== -1) {
        chats.value[chatIndex].lastMessage = newMessage.value;
        chats.value[chatIndex].timestamp = time;
    }

    // Send the message to the server
    await $fetch(`/api/chat/${selectedChat.value.id}`, {
        method: 'POST',
        body: {text: newMessage.value},
    });

    newMessage.value = '';
    nextTick(() => {
        if (chatContainer.value) {
            chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
        }
    });
}

const supabase = useSupabaseClient<Database>();
let chatChannel: ReturnType<typeof supabase.channel> | null = null;

function handleNewChatInsert(payload: {
    new: Database['public']['Tables']['CHAT']['Row'];
}) {
    if (!payload.new) return;

    const newRow = payload.new;
    console.log('Realtime INSERT: ', newRow);

    // Determine the sender for the new message.
    const sender = !['agent', 'bot'].includes(newRow.alias || '')
        ? 'customer'
        : 'agent';

    if (sender === 'customer') {
        // Play the notification sound for a new chat.
        notificationAudio.play().catch(err => console.error(err));
    }

    // Format the timestamp.
    const insertedTime = new Date(newRow.created_at).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });

    // Try to find the chat in the list by its chat_id.
    const existingChatIndex = chats.value.findIndex(
        c => c.id === newRow.chat_id,
    );

    if (existingChatIndex !== -1) {
        // Update the existing chat's last message and timestamp.
        chats.value[existingChatIndex].lastMessage = newRow.text;
        chats.value[existingChatIndex].timestamp = insertedTime;

        // If the chat is not currently selected, increment unread count.
        if (!selectedChat.value || selectedChat.value.id !== newRow.chat_id) {
            chats.value[existingChatIndex].unreadCount =
                (chats.value[existingChatIndex].unreadCount || 0) + 1;
        } else {
            const newMessages = messages.value.filter(msg => msg.id > 0);
            // If this chat is open, append the new message.
            messages.value = [
                ...newMessages,
                {
                    id: newRow.id,
                    sender,
                    content: newRow.text,
                    timestamp: insertedTime,
                },
            ];
            nextTick(() => {
                if (chatContainer.value) {
                    chatContainer.value.scrollTop =
                        chatContainer.value.scrollHeight;
                }
            });
        }
        // Re-sort the chat list so that the updated chat appears at the top.
        const updatedChat = chats.value.splice(existingChatIndex, 1)[0];
        chats.value.unshift(updatedChat);
    } else {
        // If the chat is not in our list, add it.
        const newChat: ChatItem = {
            id: newRow.chat_id,
            alias: newRow.alias || 'Unknown',
            avatar: computeAvatar(newRow.email, newRow.alias),
            lastMessage: newRow.text,
            timestamp: insertedTime,
            unreadCount: 1,
            email: newRow.email || '',
        };
        chats.value.unshift(newChat);
    }
}

/**
 * Compute avatar initials from the email or alias.
 */
function computeAvatar(email: string | null, alias: string | null): string {
    if (email) {
        const localPart = email.split('@')[0];
        const parts = localPart.split('.');
        return parts.map(part => part.charAt(0).toUpperCase()).join('');
    }
    if (alias) {
        const parts = alias.split('_');
        return parts.map(part => part.charAt(0).toUpperCase()).join('');
    }
    return '';
}

/* ──────────────────────────────────────────────── */
/*              Lifecycle Hooks                    */
/* ──────────────────────────────────────────────── */
onMounted(() => {
    loadChats();
    loadChatStatus();

    // Create and subscribe to the realtime channel.
    chatChannel = supabase.channel('chatbox-channel');
    chatChannel
        .on(
            'postgres_changes',
            {event: 'INSERT', schema: 'public', table: 'CHAT'},
            handleNewChatInsert,
        )
        .subscribe();
});

onUnmounted(() => {
    if (chatChannel) {
        supabase.removeChannel(chatChannel);
        chatChannel = null;
    }
});
</script>

<style>
.v3-search,
.v3-spacing,
.v3-footer {
    display: none !important;
}
</style>
