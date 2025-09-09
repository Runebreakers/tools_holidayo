<script setup lang="ts">
import {ref, watch, onMounted, computed} from 'vue';
interface Props {
    modelValue: string;
    readOnly?: boolean;
    language?: string;
    height?: string;
}
interface Emits {
    (e: 'update:modelValue', value: string): void;
}
const props = withDefaults(defineProps<Props>(), {
    readOnly: false,
    language: 'html',
    height: '200px',
    width: '100%',
});
const emit = defineEmits<Emits>();
const textareaRef = ref<HTMLTextAreaElement>();
const highlightedCode = ref('');
// Simple HTML syntax highlighting
const highlight = (code: string) => {
    return (
        code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            // Highlight HTML tags
            .replace(
                /(&lt;\/?[^&gt;]*&gt;)/g,
                '<span style="color: #569cd6; font-weight: bold;">$1</span>',
            )
            // Highlight HTML comments
            .replace(
                /(&lt;!--[\s\S]*?--&gt;)/g,
                '<span style="color: #6a9955; font-style: italic;">$1</span>',
            )
            // Highlight attributes
            .replace(
                /(style|width|height|align|cellpadding|cellspacing|border|class|id|src|alt|href|target|bgcolor)=/g,
                '<span style="color: #92c5f7;">$1</span>=',
            )
            // Highlight attribute values
            .replace(
                /="([^"]*)"/g,
                '=<span style="color: #ce9178;">"$1"</span>',
            )
            // Add line breaks
            .replace(/\n/g, '<br>')
    );
};
const updateHighlight = () => {
    highlightedCode.value = highlight(props.modelValue);
};
const onInput = (event: Event) => {
    const target = event.target as HTMLTextAreaElement;
    emit('update:modelValue', target.value);
};
watch(
    () => props.modelValue,
    () => {
        updateHighlight();
    },
    {immediate: true},
);
onMounted(() => {
    updateHighlight();
});

const containerStyle = computed(
    () => `height: ${props.height}; position: relative; width: 100%;`,
);
</script>

<template>
    <div class="code-editor-container" :style="containerStyle">
        <!-- Read-only mode: render selectable highlighted code only -->
        <template v-if="readOnly">
            <pre
                class="code-highlight read-only"
                :style="`
                position: relative;
                width: 100%;
                height: 100%;
                margin: 0;
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 6px;
                background-color: #f8f9fa;
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                font-size: 14px;
                line-height: 1.5;
                overflow: auto;
                white-space: pre-wrap;
                word-wrap: break-word;
                color: #333;
                z-index: 0;
            `"
                v-html="highlightedCode"
            />
        </template>

        <!-- Editable mode: overlay technique -->
        <template v-else>
            <!-- Highlighted background -->
            <pre
                class="code-highlight"
                :style="`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                margin: 0;
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 6px;
                background-color: #f8f9fa;
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                font-size: 14px;
                line-height: 1.5;
                overflow: auto;
                white-space: pre-wrap;
                word-wrap: break-word;
                pointer-events: none;
                color: #333;
                z-index: 1;
            `"
                v-html="highlightedCode"
            />

            <!-- Textarea for editing (text transparent, caret visible) -->
            <textarea
                ref="textareaRef"
                :value="modelValue"
                :readonly="readOnly"
                :style="`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                margin: 0;
                padding: 10px;
                border: 1px solid #ddd;
                border-radius: 6px;
                background: transparent;
                font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
                font-size: 14px;
                line-height: 1.5;
                resize: none;
                outline: none;
                overflow: auto;
                white-space: pre-wrap;
                word-wrap: break-word;
                color: transparent;
                caret-color: #333;
                z-index: 2;
            `"
                spellcheck="false"
                @input="onInput"
            />
        </template>
    </div>
</template>

<style scoped>
.code-editor-container {
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    width: 100%;
}
textarea {
    background: transparent !important;
}
textarea:focus {
    border-color: #007acc;
    box-shadow: 0 0 0 2px rgba(0, 122, 204, 0.2);
}
/* Custom scrollbar for webkit browsers */
textarea::-webkit-scrollbar,
pre::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}
textarea::-webkit-scrollbar-track,
pre::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
}
textarea::-webkit-scrollbar-thumb,
pre::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
}
textarea::-webkit-scrollbar-thumb:hover,
pre::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}
</style>
