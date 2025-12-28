import { defineStore } from 'pinia'
// import { getCurrentInstance } from 'vuetify/lib/util/getCurrentInstance.mjs'
import type { Folder } from '@/type/Folder/Folder'
// import { th } from 'vuetify/locale';

export const useFolderContextStore = defineStore('folderContext', {
  state: () => ({
    currentFolder : <Folder | null>null,
  }),
  actions: {
    setCurrentFolder(Folder : Folder) {
      this.currentFolder = Folder;
    },

    getCurrentFolderId(): number | null {
      return this.currentFolder ? this.currentFolder.id : null;
    },

    getCurrentFolderName(): string {
      return this.currentFolder ? this.currentFolder.name : '';
    },

    getCurrentFolderPathNames(): string[] {
      return this.currentFolder ? this.currentFolder.pathNames : [];
    },

    getCurrentFolderPathIds(): number[] {
      return this.currentFolder ? this.currentFolder.pathIds : [];
    },

    // getParentFolderInfo(): { id: number | null; name: string }[] {
    //   const parentFolders: { id: number | null; name: string }[] = [];
    //   for (let i=0; i<this.currentFolder!.pathIds.length!; i++) {
    //     if (this.currentFolder) {
    //       parentFolders.push({
    //         id: this.currentFolder.pathIds[i]!,
    //         name: this.currentFolder.pathNames[i]!,
    //       });
    //     }
    //   }
    //   return parentFolders;
    // },


  }
})
