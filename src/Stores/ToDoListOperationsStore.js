import { defineStore } from "pinia";

export const useToDoListOperationsStore = defineStore(
  "ToDoListOperationStore",
  {
    state: () => ({
      ListArray: [],
      ItemArray: [],
      ListId: 0,
      ItemId: 0,
      activeListId: null,

    }),

    getters: {},

    actions: {
      ListCreating(ListTitle) {
        if (ListTitle !== "") {
          this.ListId++;
          this.ListArray.push({
            Id: this.ListId,
            Title: ListTitle,
          });
        }
        return;
      },

      ItemCreating(ItemTitle, ActiveListId) {
        if (ItemTitle !== "") {
            this.ItemId++;
            this.ItemArray.push({
                Id: this.ItemId,
                ListId: ActiveListId,
                Checked: false,
                ItemTitle: ItemTitle,
            });
        }
        return
      },

      // voor db straks
      GetListInfo(id) {
        const index = this.ListArray.findIndex((item) => item.Id === id);
        return this.ListArray[index];
      },

      // voor db straks
      GetItemInfo(id) {
        const index = this.ItemArray.findIndex((item) => item.Id === id);
        return this.ItemArray[index];
      },

      CheckListItem() {},

      DeleteListItem(Id) {},
    },
  },
);
