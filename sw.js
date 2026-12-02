// Offline cache for the Warm-Up & Cool-Down Builder.
// The first visit stores the page and every demonstration picture, so a routine
// keeps its pictures when the phone loses signal. Bump CACHE whenever index.html
// or a picture changes, so phones replace the old copies.
const CACHE = 'wcb-v2';
const PRECACHE = [
  "./", "index.html", "img/a-skips-1.jpg", "img/a-skips-2.jpg",
  "img/arm-circles-1.jpg", "img/arm-circles-2.jpg", "img/arm-swings-1.jpg", "img/arm-swings-2.jpg",
  "img/backward-jog-1.jpg", "img/bird-dog-1.jpg", "img/build-up-1-1.jpg", "img/build-up-1-2.jpg",
  "img/build-up-2-1.jpg", "img/build-up-2-2.jpg", "img/build-up-fb-1.jpg", "img/build-up-fb-2.jpg",
  "img/butt-kicks-1.jpg", "img/bw-squats-1.jpg", "img/bw-squats-2.jpg", "img/calf-raises-1.jpg",
  "img/change-direction-1.jpg", "img/change-direction-2.jpg", "img/chasse-back-1.jpg", "img/chasse-back-2.jpg",
  "img/deep-breaths-1.jpg", "img/deep-breaths-2.jpg", "img/easy-jog-1.jpg", "img/easy-jog-2.jpg",
  "img/easy-walk-1.jpg", "img/four-corners-1.jpg", "img/four-corners-2.jpg", "img/front-lunges-bad-1.jpg",
  "img/front-lunges-bad-2.jpg", "img/glute-bridges-1.jpg", "img/glute-bridges-2.jpg", "img/heel-digs-1.jpg",
  "img/heel-digs-2.jpg", "img/high-knees-1.jpg", "img/hip-circles-1.jpg", "img/hip-hinge-1.jpg",
  "img/hip-hinge-2.jpg", "img/inchworm-1.jpg", "img/inchworm-2.jpg", "img/incline-pushups-1.jpg",
  "img/incline-pushups-2.jpg", "img/knee-hugs-1.jpg", "img/knee-hugs-2.jpg", "img/knee-lifts-1.jpg",
  "img/knee-lifts-2.jpg", "img/lateral-shuffle-run-1.jpg", "img/lateral-shuffle-run-2.jpg", "img/leg-swings-fb-1.jpg",
  "img/leg-swings-fb-2.jpg", "img/leg-swings-side-1.jpg", "img/leg-swings-side-2.jpg", "img/light-set-1.jpg",
  "img/lunge-twist-1.jpg", "img/lunge-twist-2.jpg", "img/march-1.jpg", "img/open-gate-1.jpg",
  "img/open-gate-2.jpg", "img/passing-swings-1.jpg", "img/passing-swings-2.jpg", "img/practice-round-1.jpg",
  "img/practice-round-2.jpg", "img/reverse-lunges-1.jpg", "img/shadow-clears-1.jpg", "img/shadow-clears-2.jpg",
  "img/side-shuffles-bad-1.jpg", "img/side-shuffles-fb-1.jpg", "img/side-shuffles-fb-2.jpg", "img/side-steps-1.jpg",
  "img/side-steps-2.jpg", "img/slow-climbers-1.jpg", "img/slow-climbers-2.jpg", "img/slow-march-arms-1.jpg",
  "img/slow-march-arms-2.jpg", "img/split-step-1.jpg", "img/st-calf-2.jpg", "img/st-chest-1.jpg",
  "img/st-childpose-2.jpg", "img/st-forearm-1.jpg", "img/st-groin-1.jpg", "img/st-hamstring-1.jpg",
  "img/st-hipflexor-2.jpg", "img/st-quad-1.jpg", "img/st-shoulder-2.jpg", "img/st-triceps-2.jpg",
  "img/step-jacks-1.jpg", "img/step-skaters-1.jpg", "img/trunk-rotations-1.jpg", "img/wall-slides-1.jpg",
  "img/wall-slides-2.jpg", "img/wrist-circles-1.jpg", "img/wrist-circles-2.jpg", "img/zigzag-jog-1.jpg",
  "img/zigzag-jog-2.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The page: network first so updates appear, cached copy when offline.
// Pictures: cache first, since they rarely change.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('index.html', copy));
          return res;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
