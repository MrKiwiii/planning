// reçoit les notifications envoyées depuis planning-donnees ; ne garde rien en mémoire et ne touche pas au réseau
onpush=e=>{const {titre,texte,o}=e.data.json();e.waitUntil(registration.showNotification(titre,{body:texte,icon:'icone-192.png',lang:'fr',data:o}))};
onnotificationclick=e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const [page]=await clients.matchAll({type:'window',includeUncontrolled:true});
    if(page){page.postMessage(e.notification.data);await page.focus()}else await clients.openWindow('./?'+e.notification.data);
  })());
};
