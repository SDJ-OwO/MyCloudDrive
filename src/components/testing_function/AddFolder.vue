<template>
    <div style="width: 80vw; height: 10vh; justify-self: center;display: flex; background-color: lightgray;">
        <ul style="display: flex;">
            <li v-for="(item) in pathInfo" :key="item.id!" style="cursor: pointer; list-style: none;"
                @click="openFolder(item.id!)">
                {{ item.name + '/' }}
            </li>
        </ul>
    </div>
    <div
        style="width: 40vw;  flex-direction: column; align-items:start; justify-content: left; justify-self: center; background-color: aqua;">
        <li v-for="f in subForderList" :key="f.id!" @click="openFolder(f.id!)" style="cursor: pointer;">
            📁 {{ f.name }}
        </li>
    </div>
    <div style="height: 2vh; justify-self: center;">
        <!-- 上傳按鈕 -->
        <v-btn color="primary" @click="openDialog">
            上傳
        </v-btn>
        <!-- 上傳視窗 -->
        <v-dialog v-model="showDialog" max-width="400">
            <v-card>
                <v-card-title>輸入名稱</v-card-title>

                <v-card-text>
                    <v-text-field label="資料夾名稱" v-model="folderName" autofocus />
                </v-card-text>

                <v-card-actions>
                    <v-spacer />
                    <v-btn variant="text" @click="showDialog = false">取消</v-btn>
                    <v-btn color="primary" @click="confirmUpload">確認</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>



    </div>
    <!-- <div style=" flex-direction: column; width: 100%;">
        <v-text-field style="width: 20vw; justify-self: center;" v-model="inputValue" :rules="rules" hide-details="auto"
            label="Input Folder Name"></v-text-field>
        <v-btn style="width: 5vw;" @click="addFolder">Add Folder</v-btn>
    </div> -->

</template>



<script setup lang="ts">
import type { Folder } from '@/type/Folder/Folder'
import { useFolderContextStore } from '@/stores/folderContext';
import axios from 'axios';
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
const router = useRouter();
const route = useRoute();

// 上傳button on click
const showDialog = ref(false)
const folderName = ref('')
const pathInfo = ref<Array<{ id: number | null; name: string }>>([])

const openDialog = () => {
    folderName.value = ''
    showDialog.value = true
}

const confirmUpload = () => {
    if (!folderName.value) return

    console.log('輸入的名字：', folderName.value)

    showDialog.value = false
    // 👉 這裡再呼叫你的上傳 API
    addFolder()
}





const store = useFolderContextStore();
const subForderList = ref<Folder[]>([]);
// const rules = [
//     folderName => !!folderName || 'Required.',
//     folderName => (folderName && folderName.length >= 3) || 'Min 3 characters',
// ]
const addFolder = async () => {
    console.log(store.getCurrentFolderPathNames());
    const newFolder: Folder = {
        id: null,
        name: folderName.value,
        parentId: store.getCurrentFolderId(),
        pathNames: [...store.getCurrentFolderPathNames(), ...[store.getCurrentFolderName()]],
        pathIds: [...store.getCurrentFolderPathIds(), store.getCurrentFolderId()!],
        createdAt: null,
        updatedAt: null,
    };
    // Logic to add folder goes here
    console.log("Adding folder:", newFolder);

    // 呼叫AddFolder API
    const res = await axios.post('http://localhost:3000/api/AddFolder', {
        Folder: newFolder
    });
    console.log("AddFolder response:", res.data);


};

// 點擊資料夾名稱或資料夾圖示時開啟資料夾
const openFolder = (id: number) => {
    router.push({
        path: `/AddFolder`,
        query: {
            id: id.toString()
        }
    });
    loadFolders(id);
};


// 載入資料夾，給多個function呼叫
const loadFolders = async (currentId = 1) => {


    // 取得目前資料夾的資訊
    const res_cur = await axios.get('http://localhost:3000/api/GetCurrentFolder', {
        params: { currentId: currentId }
    });
    console.log("GetCurrentFolder response:", res_cur.data.currentFolder[0]);

    // 設定目前資料夾到Store
    store.setCurrentFolder(res_cur.data.currentFolder[0]);
    console.log(store.getCurrentFolderId());

    // 更新路徑資訊
    pathInfo.value = store.getCurrentFolderPathNames().map((name, index) => {
        return {
            id: store.getCurrentFolderPathIds()[index]!,
            name: name
        };
    });
    console.log("Updated pathInfo:", pathInfo.value);

    //使用當前id當作parentId載入子資料夾
    console.log("Loading folders for parentId:", currentId);
    const res = await axios.get('http://localhost:3000/api/GetSubFolders', {
        params: { parentId: currentId }
    });
    console.log("GetSubFolders response:", res.data.subfolders);
    // 不確定是否可以直接使用 !!
    subForderList.value = res.data.subfolders;




};

// 重新整理時載入資料(
onMounted(async () => {
    await loadFolders(parseInt(route.query.id as string) || 1);
});

// 返回、前進按鍵作用
watch(() => route.query.id, async (id) => {
    await loadFolders(parseInt(id as string) || 1);
});


</script>