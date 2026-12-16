"use strict";

var CACHE_NAME = "echoverse-studio-v3";
var APP_URL = new URL("./EchoVerse%20Studio.html", self.registration.scope).href;
var APP_SHELL = [
  APP_URL,
  new URL("./manifest.webmanifest", self.registration.scope).href,
  new URL("./echoverse-icon.svg", self.registration.scope).href,
  new URL("./echoverse-icon-192.png", self.registration.scope).href,
  new URL("./echoverse-icon-512.png", self.registration.scope).href
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) {
          return key.indexOf("echoverse-studio-") === 0 && key !== CACHE_NAME;
        }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    var navigation = fetch(request).then(function (response) {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME)
        .then(function (cache) { return cache.put(APP_URL, response.clone()); })
        .then(function () { return response; }, function () { return response; });
    });
    event.respondWith(navigation.catch(function () {
      return caches.match(request).then(function (cached) {
        return cached || caches.match(APP_URL);
      });
    }));
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response.ok) {
          var copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.put(request, copy); }));
        }
        return response;
      });
    })
  );
});
