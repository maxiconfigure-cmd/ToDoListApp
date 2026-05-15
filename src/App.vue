<script setup>
import { ref } from "vue";
import { useToDoListOperationsStore } from "./Stores/ToDoListOperationsStore";

const store = useToDoListOperationsStore();
const PopupActive = ref(false);
const CreateItemPopup = ref(false);
const ShowMoreInfo = ref(false);
const ListTitle = ref("");
const ItemTitle = ref("");
const ListInfoTitle = ref("");
const ItemInfoTitle = ref("");
const ActiveListId = ref(null);

function submitList() {
  store.ListCreating(ListTitle.value);
  PopupActive.value = false;
  ListTitle.value = "";
}

function submitItem() {
  store.ItemCreating(ItemTitle.value, ActiveListId.value);
  CreateItemPopup.value = false;
  ItemTitle.value = "";
}

function loadlistinfo(id) {
  const info = store.GetListInfo(id);
  ActiveListId.value = id;
  ListInfoTitle.value = info.Title;
  ShowMoreInfo.value = true;
}

function loaditemsinfo(id) {
  const info = store.GetItemInfo(id);
  ItemInfoTitle.value = info.Title;
}
</script>

<template>
  <body class="bg-light"> 
    <div class="container mt-5" style="max-width: 480px">
      <h4 class="mb-3">Taken</h4>
      <button class="btn btn-primary" @click="PopupActive = !PopupActive">
        Maak een List aan
      </button>
      <br />
      <div class="modal d-block" v-if="PopupActive">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Create an list</h5>
              <button
                class="btn-close"
                data-bs-dismiss="modal"
                @click="PopupActive = !PopupActive"
              ></button>
            </div>
            <div class="mb-3">
              <label class="form-label">Title</label>
              <input type="text" class="form-control" v-model="ListTitle" />
            </div>
            <div class="modal-footer">
              <button
                class="btn btn-secondary"
                data-bs-dismiss="modal"
                @click="PopupActive = !PopupActive"
              >
                Sluiten
              </button>
              <button
                class="btn btn-primary"
                type="submit"
                @click="submitList()"
              >
                Opslaan
              </button>
            </div>
          </div>
        </div>
      </div>
      <ul class="list-group">
        <li
          @click="loadlistinfo(item.Id)"
          v-for="(item, index) of store.ListArray"
          :key="index"
          class="btn list-group-item d-flex justify-content-between align-items-center"
        >
          {{ item.Title }}
        </li>
      </ul>
      <div class="modal d-block" v-if="ShowMoreInfo">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">List Information</h5>
              <button
                class="btn-close"
                data-bs-dismiss="modal"
                @click="ShowMoreInfo = !ShowMoreInfo"
              ></button>
            </div>
            <div class="mb-3">
              <label class="form-label">{{ ListInfoTitle }}</label>
            </div>

            <ul class="list-group">
              <li
                @click="loaditemsinfo(item.Id)"
                v-for="(item, index) of store.ItemArray.filter(
                  (i) => i.ListId === ActiveListId,
                )"
                :key="index"
                class="btn list-group-item d-flex justify-content-between align-items-center"
              >
                <!-- Id = {{ item.Id }} -->
                <input
                  type="checkbox"
                  class="btn-check"
                  :id="'check-' + item.Id"
                  v-model="item.Checked"
                />
                <label
                  class="btn btn-outline-primary w-100"
                  :for="'check-' + item.Id"
                >
                  {{ item.ItemTitle }}
                </label>
                <!-- <button class="btn btn-sm btn-outline-danger" @click="store.DeleteListItem(item.Id)">✕</button> -->
              </li>
            </ul>
            <button
              class="btn btn-primary"
              @click="CreateItemPopup = !CreateItemPopup"
            >
              Maak een Item aan
            </button>
          </div>
        </div>
      </div>
      <div class="modal d-block" v-if="CreateItemPopup">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Create an item</h5>
              <button
                class="btn-close"
                data-bs-dismiss="modal"
                @click="CreateItemPopup = !CreateItemPopup"
              ></button>
            </div>
            <div class="mb-3">
              <input type="text" class="form-control" placeholder="Item Title" v-model="ItemTitle" />
            </div>
            <div class="modal-footer">
              <button
                class="btn btn-secondary"
                data-bs-dismiss="modal"
                @click="CreateItemPopup = !CreateItemPopup"
              >
                Sluiten
              </button>
              <button
                class="btn btn-primary"
                type="submit"
                @click="submitItem()"
              >
                Opslaan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</template>
