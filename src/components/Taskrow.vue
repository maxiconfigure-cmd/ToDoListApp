<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";
import { useToDoListOperationsStore } from "../Stores/ToDoListOperationsStore";

const props = defineProps({
  task: { type: Object, required: true },
  dragState: { type: Object, default: null },
});
const emit = defineEmits(["dragstart", "dragover", "drop", "checked"]);

const store = useToDoListOperationsStore();

const editing = ref(false);
const draft = ref(props.task.ItemTitle);
const menuOpen = ref(false);
const rowEl = ref(null);
const menuWrap = ref(null);
const editInput = ref(null);

watch(() => props.task.ItemTitle, (v) => { draft.value = v; });
watch(editing, async (v) => {
  if (v) { await nextTick(); editInput.value?.focus(); editInput.value?.select(); }
});

const dropClass = computed(() => {
  const d = props.dragState;
  if (d && d.overId === props.task.Id && d.draggingId !== props.task.Id) {
    return d.position === "above" ? "drop-above" : "drop-below";
  }
  return "";
});
const isDragging = computed(() => props.dragState?.draggingId === props.task.Id);

function commitEdit() {
  editing.value = false;
  const t = draft.value.trim();
  if (t && t !== props.task.ItemTitle) {
    // Store heeft geen updateTask, titel direct aanpassen
    props.task.ItemTitle = t;
  } else {
    draft.value = props.task.ItemTitle;
  }
}
function cancelEdit() { draft.value = props.task.ItemTitle; editing.value = false; }

function onCheck(e) {
  e.stopPropagation();
  store.CheckListItem(props.task.Id);
  if (!props.task.Checked) emit("checked", rowEl.value);
}

function onDelete() {
  store.DeleteListItem(props.task.Id);
  menuOpen.value = false;
}

function startEdit() { editing.value = true; menuOpen.value = false; }

function onDragStart(e) {
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", String(props.task.Id));
  emit("dragstart", props.task.Id);
}
function onDragOver(e) {
  e.preventDefault();
  if (!rowEl.value) return;
  const rect = rowEl.value.getBoundingClientRect();
  const position = e.clientY - rect.top < rect.height / 2 ? "above" : "below";
  emit("dragover", props.task.Id, position);
}
function onDrop(e) {
  e.preventDefault();
  emit("drop", props.task.Id);
}

function onDocClick(e) {
  if (menuOpen.value && menuWrap.value && !menuWrap.value.contains(e.target)) {
    menuOpen.value = false;
  }
}
onMounted(() => document.addEventListener("mousedown", onDocClick));
onUnmounted(() => document.removeEventListener("mousedown", onDocClick));
</script>

<template>
  <li
    ref="rowEl"
    class="list-group-item"
    :class="[task.Checked ? 'done' : '', task.removing ? 'crumple' : '', dropClass, isDragging ? 'dragging' : '']"
    draggable="true"
    @dragstart="onDragStart"
    @dragover="onDragOver"
    @drop="onDrop"
  >
    <span class="grip" aria-hidden>⋮⋮</span>

    <button
      type="button"
      class="check-circle"
      :class="task.Checked ? 'checked' : ''"
      @click="onCheck"
      :aria-pressed="task.Checked"
      :aria-label="task.Checked ? 'Mark incomplete' : 'Mark complete'"
    >
      <svg v-if="task.Checked" viewBox="0 0 16 16" width="12" height="12" fill="none">
        <path d="M3 8.5 L6.5 12 L13 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div class="d-flex align-items-center flex-wrap gap-2 min-w-0">
      <input
        v-if="editing"
        ref="editInput"
        v-model="draft"
        class="ie flex-grow-1"
        style="font-size: 14.5px"
        @blur="commitEdit"
        @keydown.enter="commitEdit"
        @keydown.escape="cancelEdit"
      />
      <span v-else class="title" @dblclick="editing = true">{{ task.ItemTitle }}</span>
    </div>

    <div class="d-flex align-items-center gap-1 position-relative" ref="menuWrap">
      <button type="button" class="btn btn-ghost" @click.stop="menuOpen = !menuOpen" aria-label="More">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
          <circle cx="3" cy="8" r="1.3" /><circle cx="8" cy="8" r="1.3" /><circle cx="13" cy="8" r="1.3" />
        </svg>
      </button>
      <div v-if="menuOpen" class="pop-menu" style="right: 0; top: 32px">
        <button @click="startEdit">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
            <path d="M3 13 L3 10 L10.5 2.5 L13.5 5.5 L6 13 Z M9.5 3.5 L12.5 6.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
          </svg>
          Hernoemen
        </button>
        <button class="danger" @click="onDelete">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
            <path d="M3 4 H13 M6 4 V2.5 H10 V4 M4.5 4 L5 13 H11 L11.5 4" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
          </svg>
          Verwijderen
        </button>
      </div>
    </div>
  </li>
</template>