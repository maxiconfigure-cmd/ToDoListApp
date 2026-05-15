<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useToDoListOperationsStore } from "../Stores/ToDoListOperationsStore";

const store = useToDoListOperationsStore();
const router = useRouter();

const newListTitle = ref("");

function createList() {
  const title = newListTitle.value.trim();
  if (!title) return;
  store.ListCreating(title);
  newListTitle.value = "";
}

function openCount(listId) {
  return store.ItemArray.filter((i) => i.ListId === listId && !i.Checked).length;
}

function totalCount(listId) {
  return store.ItemArray.filter((i) => i.ListId === listId).length;
}
</script>

<template>
  <div class="min-vh-100" style="background: var(--paper); color: var(--ink)">
    <div class="grain"></div>

    <div class="container py-5" style="max-width: 720px">

      <!-- Header -->
      <div class="d-flex align-items-center gap-3 mb-4">
        <div class="brand-mark">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
            <path d="M2.5 13.5 C 3 8 7 3.5 13.5 2.5 C 13 8 8.5 13 2.5 13.5 Z" />
            <path d="M3 13 C 6 10 9 7 13 3" stroke="var(--paper)" stroke-width="0.8" fill="none" stroke-linecap="round" />
          </svg>
        </div>
        <span class="serif" style="font-size: 20px">Veldnota</span>
        <span class="mono ms-auto" style="font-size: 11px; color: var(--ink-4)">v0.1</span>
      </div>

      <h1 class="editorial mb-4">Mijn lijsten</h1>

      <!-- Nieuwe lijst aanmaken -->
      <div class="input-group qa mb-5">
        <span class="input-group-text">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </span>
        <input
          type="text"
          class="form-control"
          v-model="newListTitle"
          placeholder="Nieuwe lijst aanmaken…"
          @keydown.enter="createList"
        />
        <span class="input-group-text"><span class="kbd">↵</span></span>
      </div>

      <!-- Lege staat -->
      <div v-if="store.ListArray.length === 0" class="empty-page">
        <svg class="ornament" viewBox="0 0 80 80" fill="none">
          <rect x="14" y="10" width="52" height="60" rx="3" stroke="currentColor" stroke-width="1.2" fill="var(--paper-3)" />
          <path d="M22 24 L58 24 M22 34 L52 34 M22 44 L56 44 M22 54 L48 54" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-dasharray="2 3" />
        </svg>
        <div class="mt-3">Een lege bladzijde is een begin.</div>
      </div>

      <!-- Lijsten -->
      <ul v-else class="list-group list-group-flush rail-list">
        <li v-for="l in store.ListArray" :key="l.Id">
          <RouterLink
            :to="`/list/${l.Id}`"
            class="list-group-item list-group-item-action d-flex align-items-center gap-3"
            style="text-decoration: none"
          >
            <span class="flex-grow-1">{{ l.Title }}</span>
            <span class="mono" style="font-size: 12px; color: var(--ink-4)">
              {{ openCount(l.Id) }}/{{ totalCount(l.Id) }}
            </span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" style="color: var(--ink-4)">
              <path d="M6 4 L10 8 L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>
        </li>
      </ul>

    </div>
  </div>
</template>