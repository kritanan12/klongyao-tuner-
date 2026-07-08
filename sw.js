// ชื่อคลังเก็บไฟล์ (แคช) - ถ้าแก้โค้ดแอปเมื่อไร ให้เปลี่ยน v1 เป็น v2, v3 ...
const CACHE_NAME = 'klongyao-tuner-v1';
 
// รายชื่อไฟล์ทั้งหมดที่ต้องเก็บลงเครื่อง เพื่อให้เปิดออฟไลน์ได้
const FILES_TO_CACHE = [
  '.',
  'index.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png'
];
 
// ตอน "ติดตั้ง" : ดาวน์โหลดไฟล์ทุกตัวเก็บลงคลังในเครื่อง
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});
 
// ตอน "เปิดใช้งาน" : ลบคลังเวอร์ชันเก่าทิ้ง ไม่ให้ไฟล์เก่าค้าง
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null))
    ))
  );
  self.clients.claim();
});
 
// ตอนแอป "ขอไฟล์" : หาในคลังก่อน ถ้ามีใช้เลย (เร็ว+ออฟไลน์ได้)
// ถ้าไม่มีค่อยไปโหลดจากอินเทอร์เน็ต
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
