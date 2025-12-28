// const express = require('express');
// const mysql = require('mysql2/promise');
// const multer = require('multer');
// const cors = require('cors');
// const path = require('path');
// const fs = require('fs');

import express from 'express';
import mysql from 'mysql2/promise';
// import multer from 'multer';
import cors from 'cors';
// import path from 'path';
// import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json());





// MySQL 連線池
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Aa20284075',
  database: 'cloud_drive'
});

// 設定檔案上傳路徑
// const upload = multer({ dest: 'uploads/' });

// 取得資料夾下的子資料夾與檔案(目前無使用)
app.get('/api/GetItems', async (req, res) => {
  const folderId = req.query.parentId || null;
  console.log("Received request for folder ID:", folderId);

  try {
    // 取得母資料夾資訊
    const [parentFolder] = folderId
      ? await pool.execute(
        ` 
        SELECT 
          p.id as parent_id, p.name as parent_name
        FROM folders c
        LEFT JOIN folders p ON c.parent_id = p.id 
        WHERE c.id = ?;
        `
      , [folderId])
      : [[]];
    console.log("Parent Folder:", parentFolder);

    // 取得當前資料夾路徑
    // const [current] = folderId
    //   ? await pool.execute(
    //     ` 
    //     SELECT c.path_id, c.full_path
    //     FROM folders c 
    //     WHERE c.id = ?;
    //     `
    //   , [folderId])
    //   : [[]];
    // const ids = current[0]?.path_id
    //   .split('/')
    //   .filter(Boolean)
    //   .map(Number);
    // const fullPath = current[0]?.full_path
    // .split('/')
    


    // console.log("path_id:", ids);
    
    



    // 取得子資料夾
    const [subfolders] = folderId
      ? await pool.execute('SELECT id, name FROM folders WHERE parent_id = ?', [folderId])
      : await pool.execute('SELECT id, name FROM folders WHERE parent_id IS NULL');
      console.log("Subfolders:", subfolders);
    


    
    // const [files] = folderId
    //   ? await pool.execute('SELECT id, name, size, url FROM files WHERE folder_id = ?', [folderId])
    //   : await pool.execute('SELECT id, name, size, url FROM files WHERE folder_id IS NULL');
   

    
    // 回傳結果
    res.json({ subfolders, parentFolder });
    console.log("OK");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 取得當前資料夾資訊
app.get('/api/GetCurrentFolder', async (req, res) => {
  // 取得參數parentId
  const folderId = req.query.currentId || null;
  console.log("Received request for current folder ID:", folderId);
  try {
    const [currentFolder] = folderId
      ? await pool.execute(
        ` 
        SELECT *
        FROM myFolder c
        WHERE c.id = ?;
        `
      , [folderId])
      : [[]];
    console.log("Current Folder:", currentFolder);
   // 回傳結果
    res.json({currentFolder});
    console.log("OK");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }     

});
// 取得子資料夾資訊
app.get('/api/GetSubFolders', async (req, res) => {
  try {
    const [subfolders] = await pool.execute(
      `
      SELECT *
      FROM myFolder
      WHERE parentId = ?
      `, [req.query.parentId || null]
    );
    console.log("Subfolders:", subfolders);
    res.json({ subfolders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// app.get('/api/GetParentFolders', async (req, res) => {
//   const folderId = req.query.parentId || null;
//   console.log("Received request for parent folder ID:", folderId);

//   try {
//     const [parentFolders] = folderId
//       ? await pool.execute(
//         ` 
//         SELECT DISTINCT parent.id, parent.name
//         FROM Folders AS child
//         JOIN Folders AS parent ON child.parent_id = parent.id
//         LIMIT 5;
//         `
//       , [folderId])
//       : [[]];
//     console.log("Parent Folders:", parentFolders);

//     res.json({ parentFolders });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// 上傳資料夾
app.post('/api/AddFolder', async (req, res) => {
  try {
    const folder = req.body.Folder;

    const [result] = await pool.execute(
      'INSERT INTO myFolder (name, parentId, pathNames, pathIds) VALUES (?, ?, ?, ?)',
      [
        folder.name,
        folder.parentId,
        JSON.stringify(folder.pathNames),
        JSON.stringify(folder.pathIds)
      ]
    );

    res.json({ message: '資料夾上傳成功', folderId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.listen(3000, () => console.log('Server running on port 3000'));
