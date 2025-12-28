<template>
    <ul>
        <!-- <div @click="openFolder(parentfolder[0].parent_id)"> 📁back to / {{ parentfolder[0]?.parent_name }}</div> -->
        <li v-for="f in subfolders" :key="f.id" @click="openFolder(f.id, f.name)">
            📁 {{ f.name }}
        </li>
        <input type="button" value="Add Folder" @click="AddFolder" />
        <!-- <li v-for="f in files" :key="f.id">
            📄 {{ f.name }}
        </li> -->
    </ul>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useFolderContextStore } from '@/stores/folderContext';







const store = useFolderContextStore();
const subfolders = ref([]);
const parentfolder = ref([]);
const files = ref([]);
const path_id = ref([]);

const AddFolder = () => {
    // Add folder logic here
    const Path_id = store.getCurrentFolderId();
    const Path_name = store.getCurrentFolderName() + "/{{folderName}}";
    const folderName = prompt("Enter new folder name:");


};
const loadFolders = async (currentId = 1) => {
    store.setCurrentFolderId(currentId);
    console.log("Loading folders for parentId:", currentId);


    // console.log("currentParentId:", currenId);
    const res = await axios.get('http://localhost:3000/api/GetItems', {
        params: { parentId: currentId }
    });
    subfolders.value = res.data.subfolders; // 這裡改成 subfolders


};



const openFolder = (id) => {
    loadFolders(id);
};

onMounted(() => {
    loadFolders();
});
</script>
