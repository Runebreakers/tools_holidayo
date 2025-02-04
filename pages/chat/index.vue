<template>
    <div>
        <!-- controls -->
        <div
            class="w-screen flex justify-end items-center py-2 px-8 relative z-10"
        >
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
        <div class="flex h-[80dvh]">
            <!-- Left Panel: Chat List (30vw) -->
            <div class="w-[30vw] border-r border-gray-300 p-4 overflow-y-auto">
                <h2 class="text-xl font-bold mb-4">Chats</h2>
                <ul>
                    <li
                        v-for="chat in chats"
                        :key="chat.id"
                        class="flex items-center gap-4 p-2 cursor-pointer hover:bg-gray-100 transition-colors relative"
                        :class="{
                            'bg-gray-200':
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
                        <div class="flex-1">
                            <div class="font-bold flex items-center gap-2">
                                {{ chat.email || chat.alias }}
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
                <div v-if="currentPage < totalPages" class="text-center mt-4">
                    <button
                        class="btn btn-outline btn-sm"
                        @click="loadMoreChats"
                    >
                        Load More
                    </button>
                </div>
            </div>

            <!-- Main Container: Chat History & Message Input (70vw) -->
            <div class="w-[70vw] flex flex-col p-4">
                <div
                    ref="chatContainer"
                    class="flex-1 overflow-y-auto mb-4 no-scrollbar"
                >
                    <div
                        v-if="!selectedChat"
                        class="text-center text-gray-500 mt-8"
                    >
                        Vyberte chat zo zoznamu pre zobrazenie histórie správ.
                    </div>
                    <div v-else>
                        <div
                            v-for="msg in messages"
                            :key="msg.id"
                            class="mb-2 flex flex-col"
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
                <div v-if="selectedChat" class="flex items-center gap-2">
                    <input
                        v-model="newMessage"
                        type="text"
                        placeholder="Zadajte správu..."
                        class="input input-bordered flex-1"
                        :disabled="isConversationClosed"
                        @keyup.enter="sendMessage"
                    />
                    <button
                        class="btn btn-primary"
                        :disabled="isConversationClosed"
                        @click="sendMessage"
                    >
                        Odoslať
                    </button>
                    <button
                        class="btn btn-error"
                        :disabled="isConversationClosed"
                        @click="closeConversation"
                    >
                        Ukončiť konverzáciu
                    </button>
                </div>
            </div>
            <!-- disabled overlay if !chatStatus -->
            <div
                v-if="!chatStatus"
                class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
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
//   import { useSupabaseClient } from '#supabase/useSupabaseClient';
import type {Database} from '~/types/database.types';

// Create an Audio instance (make sure to have /notification.mp3 in your public folder)
const notificationAudio = new Audio('/notification.mp3');

/* ──────────────────────────────────────────────── */
/*               TypeScript Interfaces             */
/* ──────────────────────────────────────────────── */
interface ChatItem {
    id: string; // chat_id from the grouping RPC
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

/* ──────────────────────────────────────────────── */
/*                Reactive State                   */
/* ──────────────────────────────────────────────── */
const chats = ref<ChatItem[]>([]);
const currentPage = ref(1);
const totalPages = ref(1);
const chatStatus = ref<boolean>(false);

const selectedChat = ref<ChatItem | null>(null);
const messages = ref<Message[]>([]);
const newMessage = ref('');
const chatContainer = ref<HTMLElement | null>(null);
const isConversationClosed = ref(false);

/* ──────────────────────────────────────────────── */
/*     Update Tab Title with Unread Messages         */
/* ──────────────────────────────────────────────── */
const totalUnread = computed(() =>
    chats.value.reduce((sum, chat) => sum + chat.unreadCount, 0),
);

watch(totalUnread, newVal => {
    document.title = newVal > 0 ? `(${newVal}) New Messages` : 'Chat';
});

/* ──────────────────────────────────────────────── */
/*           Chat List Endpoint Integration          */
/* ──────────────────────────────────────────────── */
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

/* ──────────────────────────────────────────────── */
/*             Methods / Functions                 */
/* ──────────────────────────────────────────────── */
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

/* ──────────────────────────────────────────────── */
/*       Realtime Subscription Integration         */
/* ──────────────────────────────────────────────── */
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
            // Play the notification sound.
            notificationAudio.play().catch(err => console.error(err));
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
        // Play the notification sound for a new chat.
        notificationAudio.play().catch(err => console.error(err));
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
