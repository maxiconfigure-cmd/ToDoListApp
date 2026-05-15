<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useToDoListOperationsStore } from "../Stores/ToDoListOperationsStore";
import TaskRow from "../components/TaskRow.vue";

const store = useToDoListOperationsStore();
const route = useRoute();
const router = useRouter();

const qa = ref("");
const showDone = ref(true);
const dragState = ref(null);
const sparks = ref([]);
const colEl = ref(null);

// :id uit de URL omzetten naar een nummer om te vergelijken met store Id's
const listId = computed(() => Number(route.params.id));

const list = computed(() =>
  store.ListArray.find((l) => l.Id === listId.value) ?? null
);

const tasks = computed(() => {
  if (!list.value) return [];
  return store.ItemArray.filter((i) => i.ListId === list.value.Id);
});

const active = computed(() => tasks.value.filter((t) => !t.Checked));
const done   = computed(() => tasks.value.filter((t) => t.Checked));
const total  = computed(() => tasks.value.length);
const completed = computed(() => done.value.length);
const pct = computed(() => (total.value ? (completed.value / total.value) * 100 : 0));

const dateLabel = computed(() =>
  new Date()
    .toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })
    .toUpperCase()
);

function submitQa() {
  const t = qa.value.trim().replace(/\s+/g, " ");
  if (!t || !list.value) return;
  store.ItemCreating(t, list.value.Id);
  qa.value = "";
}

function renameList(e) {
  const v = (e.target.value || "").trim();
  if (v && list.value && v !== list.value.Title) {
    list.value.Title = v;
  }
}

function onCheckedFlash(rowEl) {
  if (!rowEl || !colEl.value) return;
  const rect = rowEl.getBoundingClientRect();
  const parentRect = colEl.value.getBoundingClientRect();
  const id = Math.random();
  sparks.value.push({ id, x: rect.left - parentRect.left + 18, y: rect.top - parentRect.top + 10 });
  setTimeout(() => { sparks.value = sparks.value.filter((s) => s.id !== id); }, 600);
}

function onDragStart(id) {
  dragState.value = { draggingId: id, overId: null, position: null };
}
function onDragOver(id, position) {
  if (dragState.value && dragState.value.draggingId !== id) {
    dragState.value = { ...dragState.value, overId: id, position };
  }
}
function onDrop() { dragState.value = null; }
function onDragEnd() { dragState.value = null; }
</script>

<template>
  <div class="min-vh-100 column paper-main" ref="colEl" @dragend="onDragEnd" style="border: none">
    <div class="grain"></div>

    <svg class="foliage" viewBox="0 0 200 200" fill="none" aria-hidden>
      <g stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
        <path d="M40 180 Q 60 110 110 70" />
        <path d="M55 168 Q 50 156 38 152" /><path d="M62 155 Q 58 142 44 138" />
        <path d="M70 142 Q 67 128 52 124" /><path d="M80 128 Q 78 114 62 110" />
        <path d="M90 112 Q 89 98 73 95" />
        <path d="M55 168 Q 64 162 76 162" /><path d="M62 155 Q 72 150 84 149" />
        <path d="M70 142 Q 82 138 94 138" /><path d="M80 128 Q 92 124 104 125" />
        <path d="M90 112 Q 102 110 112 110" />
        <path d="M150 200 Q 145 130 170 80" />
        <path d="M150 180 Q 158 172 168 170" /><path d="M148 162 Q 156 154 166 152" />
        <path d="M148 144 Q 156 136 165 134" /><path d="M150 126 Q 158 118 167 117" />
        <path d="M150 180 Q 142 172 132 170" /><path d="M148 162 Q 140 154 130 152" />
        <path d="M148 144 Q 140 136 130 134" />
      </g>
    </svg>

    <!-- Lijst niet gevonden -->
    <div v-if="!list" class="empty-page" style="margin: auto">
      Lijst niet gevonden.
      <RouterLink to="/" class="d-block mt-2" style="color: var(--accent); font-family: var(--bs-font-sans-serif); font-size: 13px; font-style: normal">
        ← Terug naar overzicht
      </RouterLink>
    </div>

    <template v-else>
      <div class="px-4 pt-4" style="max-width: 720px; width: 100%; margin: 0 auto">

        <!-- Terug knop -->
        <RouterLink to="/" class="d-inline-flex align-items-center gap-1 mb-3 btn btn-ghost px-0" style="font-size: 13px">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path d="M10 4 L6 8 L10 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          Alle lijsten
        </RouterLink>

        <div class="d-flex align-items-center gap-2">
          <span class="micro">{{ dateLabel }}</span>
          <span class="flex-grow-1"></span>
          <span class="mono" style="font-size: 11.5px; color: var(--ink-3)">
            {{ completed }}/{{ total }} <span style="color: var(--ink-4)">voltooid</span>
          </span>
        </div>

        <h1 class="editorial">
          <input
            :key="list.Id"
            class="ie"
            :value="list.Title"
            @blur="renameList"
            @keydown.enter="$event.target.blur()"
            style="font: inherit; flex-grow: 1; min-width: 240px"
          />
          <em>— {{ active.length }} open</em>
        </h1>

        <div class="d-flex align-items-center gap-3 mt-3">
          <div class="progress flex-grow-1">
            <div class="progress-bar" :style="{ width: pct + '%' }"></div>
          </div>
          <span class="mono" style="font-size: 11px; color: var(--ink-3)">{{ Math.round(pct) }}%</span>
        </div>
      </div>

      <div class="px-3 mt-3" style="max-width: 720px; width: 100%; margin: 12px auto 0">
        <div class="input-group qa">
          <span class="input-group-text">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
              <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </span>
          <input
            type="text"
            class="form-control"
            v-model="qa"
            placeholder="Voeg een taak toe…"
            @keydown.enter="submitQa"
          />
          <span class="input-group-text"><span class="kbd">↵</span></span>
        </div>
      </div>

      <div class="scroll-y flex-grow-1 pb-4 pt-2 position-relative" style="max-width: 720px; width: 100%; margin: 0 auto">
        <div v-if="tasks.length === 0" class="empty-page">
          <svg class="ornament" viewBox="0 0 80 80" fill="none">
            <rect x="14" y="10" width="52" height="60" rx="3" stroke="currentColor" stroke-width="1.2" fill="var(--paper-3)" />
            <path d="M22 24 L58 24 M22 34 L52 34 M22 44 L56 44 M22 54 L48 54" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 3" />
          </svg>
          <div class="mt-3">Een lege bladzijde is een begin.</div>
        </div>

        <ul v-else class="list-group list-group-flush task-list">
          <TaskRow
            v-for="t in active"
            :key="t.Id"
            :task="t"
            :drag-state="dragState"
            @dragstart="onDragStart"
            @dragover="onDragOver"
            @drop="onDrop"
            @checked="onCheckedFlash"
          />

          <li
            v-if="done.length > 0"
            class="list-group-item d-flex align-items-center gap-3"
            style="background: transparent; border: 0; padding: 16px 14px 6px"
          >
            <button type="button" class="btn btn-ghost p-0" style="color: var(--ink-3)" @click="showDone = !showDone">
              <span class="label">{{ showDone ? "▾" : "▸" }} Voltooid · {{ done.length }}</span>
            </button>
            <div class="flex-grow-1" style="height: 1px; background: var(--rule)"></div>
          </li>

          <template v-if="showDone">
            <TaskRow
              v-for="t in done"
              :key="'d-' + t.Id"
              :task="t"
              :drag-state="dragState"
              @dragstart="onDragStart"
              @dragover="onDragOver"
              @drop="onDrop"
              @checked="onCheckedFlash"
            />
          </template>
        </ul>

        <span
          v-for="s in sparks"
          :key="s.id"
          class="spark"
          :style="{ left: s.x + 'px', top: s.y + 'px', color: 'var(--accent)' }"
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 2 L13.5 9 L20 10.5 L13.5 12 L12 19 L10.5 12 L4 10.5 L10.5 9 Z" fill="currentColor" opacity=".85" />
          </svg>
        </span>
      </div>
    </template>
  </div>
</template>