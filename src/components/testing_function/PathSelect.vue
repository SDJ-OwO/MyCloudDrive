<template>
    <ul class="breadcrumb">
        <template v-for="(item, index) in pathList" :key="item.id" class="crumb">
            <li @click="goTo(item.id)">{{ item.name }}</li>
            <span v-if="index < pathList.length - 1" class="separator">></span>
        </template>
    </ul>
</template>



<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { id } from 'vuetify/locale';
// import type { Folder } from '@/types/folder';

const pathId = ref([]);
const pathList = [];

const loadFolders = async (parentId = 1) => {
    console.log("Loading folders for parentId:", parentId);


    // console.log("currentParentId:", currenId);
    const res = await axios.get('http://localhost:3000/api/GetItems', {
        params: { parentId }
    });

    pathId.value = res.data.pathId; // 這裡改成 pathId
    console.log(pathId.value);
    // pathList.length = 0; // 清空陣列
    // for(const item of pathId.value) {
    //     pathList.push({ id : item.id, });
    // }
    // pathList.push()

    //console.log("path_id:", pathId.value);
};



// const openFolder = (id) => {
//     loadFolders(id);
// };

onMounted(() => {
    loadFolders();
});



</script>

<style>
.breadcrumb {
    display: flex;
    /* 排成一行 */
    list-style: none;
    /* 去掉圓點 */
    padding: 0;
    margin: 0;


}

.breadcrumb li {
    display: flex;
    align-items: center;
    cursor: pointer;
    border-radius: 4px;
    /* 圓角，看起來柔和 */
    transition: background 0.2s;
    /* 平滑過渡效果 */
}

.breadcrumb li:hover {
    background-color: #f0f0f0;
}

/* 分隔符 */
.breadcrumb li::before {
    /* content: " > "; */
    margin: 0 6px;
    color: #999;
}

/* .breadcrumb li:hover {
    text-decoration: underline;
} */
</style>