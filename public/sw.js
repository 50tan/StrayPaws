// Service Worker for PWA functionality
const CACHE_NAME = 'straypaws-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  // Add other static assets
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});

// Background sync for incident reports
self.addEventListener('sync', (event) => {
  if (event.tag === 'incident-report') {
    event.waitUntil(syncIncidentReports());
  }
});

async function syncIncidentReports() {
  // Get pending incident reports from IndexedDB
  const pendingReports = await getPendingReports();
  
  for (const report of pendingReports) {
    try {
      await fetch('/api/incidents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(report),
      });
      
      // Remove from pending reports after successful sync
      await removePendingReport(report.id);
    } catch (error) {
      console.error('Failed to sync incident report:', error);
    }
  }
}

// Helper functions for IndexedDB operations
async function getPendingReports() {
  return new Promise((resolve) => {
    const request = indexedDB.open('straypaws-db', 1);
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction(['pendingReports'], 'readonly');
      const store = transaction.objectStore('pendingReports');
      const getAllRequest = store.getAll();
      
      getAllRequest.onsuccess = () => {
        resolve(getAllRequest.result);
      };
    };
  });
}

async function removePendingReport(id) {
  return new Promise((resolve) => {
    const request = indexedDB.open('straypaws-db', 1);
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction(['pendingReports'], 'readwrite');
      const store = transaction.objectStore('pendingReports');
      const deleteRequest = store.delete(id);
      
      deleteRequest.onsuccess = () => {
        resolve();
      };
    };
  });
}