import { mkdir,copyFile } from 'node:fs/promises';
await mkdir(new URL('./vendor/',import.meta.url),{recursive:true});
for(const [source,target] of [['node_modules/hls.js/dist/hls.min.js','vendor/hls.min.js'],['node_modules/hls.js/LICENSE','vendor/hls-LICENSE']])await copyFile(new URL(source,import.meta.url),new URL(target,import.meta.url));
