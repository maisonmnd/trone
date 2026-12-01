/* Service worker — Web Push (notifications téléphone) pour Ma Couronne & Le Trône,
   ET, depuis le 4 octobre 2026, l'application gardée sur le téléphone (maquette
   « Le Trône hors ligne », temps 2).

   CE QU'IL GARDE. `scripts/build-sites.mjs` remplace les deux repères
   ci-dessous à chaque construction : l'empreinte de la version, et la liste de
   ce qui fait l'application (la page, le code, les styles, les polices, les
   sceaux). Un `sw.js` qui change à chaque construction est ce qui installe la
   nouvelle version au téléphone. En développement, les repères restent tels
   quels et RIEN ne se garde : un poste de travail doit toujours voir le code
   frais.

   COMMENT IL SERT :
   · la page (navigation) : le réseau d'abord, quatre secondes au plus, puis
     la page gardée — en ligne on a toujours la dernière version, sans réseau
     le Trône s'ouvre quand même ;
   · le code et les styles (noms à empreinte, immuables) : ce qui est gardé
     d'abord, le réseau sinon ;
   · les images : gardées à mesure qu'on les voit ;
   · le reste — Supabase, les fonctions, version.json, un autre domaine — ne
     passe JAMAIS par lui : les données ont leur propre file d'attente.

   Uniquement la réception des notifications et le clic, pour le reste. */
const BUILD = "20261201091524";
const A_GARDER = ["./","assets/Abonnements-CeZxYm7Z.js","assets/abonnements-DjCsoXDV.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DGeY1vH0.js","assets/Acces-BerlRWHT.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-Bga48bAY.js","assets/afaire-D1JMJc4m.js","assets/Agents-Cy-aryQO.js","assets/agents-donnees-x5hZ4qwI.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-Cgx-aPUI.js","assets/App-DJpW6f71.js","assets/Appels-DH9cPTVP.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BmO0MTgk.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-CoSFh7qk.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CxId47CU.js","assets/Aujourdhui-DEh9qf8E.js","assets/auth-BaicrpVH.js","assets/avant-le-fauteuil-lecture-BHTNe9FG.js","assets/AvantLeFauteuil-Bd6Vn9rd.js","assets/avis-fiches-v6FYrtK4.js","assets/avis-google-pont-B2KDr3oX.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-xD-y6806.js","assets/BadgeEssai-BMY6L7BV.js","assets/BadgeSuggere-DAl0uo3h.js","assets/besoins-BFZ2RbJj.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Lx7U-lxI.js","assets/bilan-B-bfPYR0.css","assets/bilan-Bb0C7UL4.js","assets/BilanMensuel-DMYyfq1V.js","assets/Branches-CNhb1DC5.js","assets/bridges-T-cqOq2y.js","assets/browser-c3U3mMxj.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DGJCAisx.js","assets/caisse-du-soir-N6qaCHzN.js","assets/caisse-fluide-pur-klh0VF_F.js","assets/Caisse-t2hxH58A.js","assets/Caisses-C7VjqzUZ.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Cwh4vwOU.js","assets/campagnes-pur-DaVkqVwv.js","assets/Carnet-iROdAnSE.js","assets/carte-8RfzpLgw.js","assets/carte-_W_-xBPj.css","assets/CarteModal-P-UoK3Rz.js","assets/CartesCadeaux-DAYfcdQ2.js","assets/Catalogue-B3pFh8Yi.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-foz-1X--.js","assets/Cercle-CGzZFfEK.js","assets/certificat-DIMz47T0.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BW2Ztcj5.js","assets/chiffre-du-jour-pur-CM2RgIwo.js","assets/ChiffreDesPrestations-BR9_Lymj.js","assets/Classement-DHqTYxh4.js","assets/classement-MQEqm4fW.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-CahlROtN.js","assets/cloture-du-jour-BlY7A-Zu.js","assets/ClotureDuTiroir-DOhv_P4_.js","assets/Coffre-DZWNQHyu.js","assets/components-w62ALBXs.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Bdv7Kfwo.js","assets/Comptes-BImaZ7Ta.js","assets/consultation-CRW6QcWf.css","assets/consultation-D8NhfU3Q.js","assets/Consultations-CbvRYz60.js","assets/Consultations-DiE-2_mG.css","assets/consultNotes-BHoWUEJ0.js","assets/contexte-de-la-reponse-C0gz9ce-.js","assets/Conversations-Cmq10xbi.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-GquvPdon.js","assets/currency-Cd0clE4P.js","assets/Customers-B9VkLTJD.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-C4KeyqgY.js","assets/dates-DqRVtBHx.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BeNGwVPZ.js","assets/Demandes-xJRnQPY_.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-i6d3Y9yH.js","assets/Depenses-CYP6ONaO.js","assets/depenses-saisie-CpcxAHiy.js","assets/devis-CdIRAvZk.css","assets/devis-DkVLdVgC.js","assets/devis-remis-BerN21OM.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Cb4O8XJE.js","assets/diagnostics-au-trone-iYvNCfS1.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Dkv-6iYY.js","assets/dictee-pur-BHYZob01.js","assets/Discussions-JGIosNej.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Nb4Fbiwt.js","assets/Encaissements-CJixgmMj.js","assets/EnDirect-B5vcbl64.js","assets/enfants-DJza7IHl.js","assets/Engagements-BS9SRTEm.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C8g88A8M.js","assets/EntreDeuxSeances-B3xuhxiV.js","assets/es-C4T1vMXn.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-BPmMov5n.js","assets/facture-B-MY59eT.js","assets/Factures-TMmj1mZr.js","assets/FenetreDeLAgent-C79UfCSw.js","assets/FenetreDesCivilites-Bt0FVuV4.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DmwPMMts.js","assets/Fil-C8dUt9VC.js","assets/finances-C8x7Mn4-.css","assets/fon-CNAqPBxI.js","assets/fournisseurs-CSil7Njq.js","assets/Fournisseurs-DDGoPEES.js","assets/foyer-BXmHiA1T.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-Cvv8FxGc.js","assets/gerard-donnees-BQJii3kM.js","assets/gestes-conversation-DlwkgaFc.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CwkN4laN.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DFPZTNlL.js","assets/ia-centre-DvkeJBrg.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-DQDtv2Sa.js","assets/index.es-BEvL10pp.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DWb3JGLz.js","assets/jspdf.es.min-1aTXolaM.js","assets/JustePrix-DCV0fyVj.js","assets/kkiapay-BbhCSJox.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-DIDJ4MWg.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-kX3t1Pv8.js","assets/le-caissier-pur-BwNmEKEY.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B514K9u5.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-_cIjretV.js","assets/LettresAuDossier-BM0MrXI3.js","assets/LienMndPay-FmdpKODV.js","assets/Marketing-Z7Bx7Qn4.js","assets/MarketingBranche-CtZeOumI.js","assets/Marque-BwYHf414.js","assets/MesPourboires-BOsu5lg7.js","assets/MesPourboires-CENjelyb.css","assets/MesTaches-Bvfj5cEc.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-Dj0fGikB.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-I0TYq-6N.js","assets/objectifs-BtlWFVco.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-Cr1bnwwm.js","assets/Occupation-DN4LWQ5V.css","assets/opale-jNhP_jn-.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-B6MH9NjJ.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-CKdUJ0Wn.js","assets/PaieParMtn-BIt72go_.js","assets/paliers-tLiBw3wU.js","assets/Parametres-CutXmD_n.js","assets/parcours-1B0baSqy.js","assets/Parrainages-AWY-m1Q1.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-_WXEH8PA.js","assets/pdf-DGPvGfGk.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-T0yz_W_K.js","assets/Personnel-CgPol9aI.js","assets/photo-CJxT815T.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D4Iz_Vuq.js","assets/Pourboires-Bx5xhCvp.js","assets/Predictions-Ch2h8eiQ.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C3z-mdFO.js","assets/Prets-BNFD_XlS.js","assets/PrevisionDuMois-BpiUrbJ7.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DyTEEzZv.js","assets/previsions-pur-7zD-FTVh.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-Bo_qxxqP.js","assets/projets-CN7g7gix.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-DTQH0Ie1.js","assets/purify.es-BwoZCkIS.js","assets/qr-CfA1ght6.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-o_D3GNvH.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B4jt6_cm.js","assets/Recommandations-Cd_gSQ01.js","assets/regler-DrC1YObK.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-C01kohE1.js","assets/SalonFoyer-DY2fGx4u.js","assets/sceau-DGFJ5J3X.js","assets/secretariat-admin-DTROoc9V.js","assets/Secretariat-CSH1XK86.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-DEspHmiv.js","assets/SignerUnPdf-D_zLAH1U.js","assets/Synthese-CA4SB5PE.js","assets/SyntheseGraphes-BKlqHigg.js","assets/systeme-TPy-pF7j.css","assets/Tableau-BbP62IQ_.js","assets/temps-D6Nf5IF0.js","assets/Textes-DLpOzRbT.css","assets/Textes-DxIl3smF.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-S0tleHC9.js","assets/tpe-BRsQ5hya.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-CEVU8hVo.js","assets/trone-DENxSqiq.js","assets/trone-DxSYFLkY.css","assets/useAudiences-DYUeXXjQ.js","assets/useClotureDuJour-BwCL1U49.js","assets/visios-B1R1CyZS.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Cwapivd5.js","assets/_admin-puCgni7S.js","assets/_contrat-doY4QVOO.js","assets/_piece-CnMGjAa2.js","assets/_reuni-BvF4vM6C.js","assets/_shared-INQOUbcZ.js","assets/_signature-DjOy-F0g.js","assets/_ui-BrUDlmuM.css","assets/_ui-DggI_FZh.js"];
const ACTIF = !BUILD.startsWith('__');
const CACHE_APP = `mnd-app-${BUILD}`;
const CACHE_IMAGES = 'mnd-images';
const DELAI_PAGE_MS = 4000;

const portee = () => self.registration.scope;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  if (!ACTIF) return;
  /* UNE VERSION ENTIÈRE OU PAS DU TOUT — 4 octobre 2026. « Analytics ne
     s'ouvre pas hors ligne » (Yéman) : une copie à trous ne doit jamais
     remplacer une copie entière. Un seul fichier manqué (réseau coupé pendant
     l'installation) et cette version renonce ; l'ancienne reste en service,
     le navigateur réessaiera à la prochaine ouverture. */
  event.waitUntil((async () => {
    const c = await caches.open(CACHE_APP);
    const r = await Promise.allSettled(
      A_GARDER.map((u) => c.add(new Request(new URL(u, portee()).href, { cache: 'reload' }))),
    );
    if (r.some((x) => x.status === 'rejected')) {
      await caches.delete(CACHE_APP);
      throw new Error('copie incomplète, la version en place reste');
    }
  })());
});

/* LES DEUX VERSIONS D'AVANT RESTENT — 4 octobre 2026. Un Trône ouvert AVANT
   une mise en ligne continue de demander les fichiers de SA version pour les
   écrans qu'il n'a pas encore ouverts (Analytics) ; les effacer à l'instant où
   la nouvelle s'installe le laissait, hors ligne, sur « Unexpected error ».
   `caches.match` cherche dans toutes les copies : on garde les deux plus
   récentes en plus de celle-ci, les plus anciennes s'effacent. */
const VERSIONS_GARDEES = 2;
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  if (ACTIF) {
    const autres = (await caches.keys())
      .filter((n) => n.startsWith('mnd-app-') && n !== CACHE_APP)
      .sort()
      .reverse();
    await Promise.all(autres.slice(VERSIONS_GARDEES).map((n) => caches.delete(n)));
  }
  await self.clients.claim();
})()));

const avecDelai = (promesse, ms) => new Promise((ok, ko) => {
  const t = setTimeout(() => ko(new Error('délai')), ms);
  promesse.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); ko(e); });
});

self.addEventListener('fetch', (event) => {
  if (!ACTIF) return;
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !req.url.startsWith(portee())) return;
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    const page = new URL('./', portee()).href;
    event.respondWith((async () => {
      try {
        const r = await avecDelai(fetch(req), DELAI_PAGE_MS);
        if (r.ok && url.pathname === new URL(page).pathname) {
          /* LA PAGE NE SE GARDE QU'AVEC SON CODE (4 octobre 2026). Une page
             d'une version plus neuve que ce service appelle des fichiers
             qu'il n'a pas : la garder, c'était rouvrir hors ligne une page
             sans ses écrans. On la reconnaît à son script d'entrée. */
          const copie = r.clone();
          void copie.text().then(async (html) => {
            const entree = html.match(/assets\/[^"'?#\s]+\.js/);
            if (entree && !A_GARDER.includes(entree[0])) return;
            const c = await caches.open(CACHE_APP);
            await c.put(page, new Response(html, { headers: copie.headers }));
          }).catch(() => {});
        }
        return r;
      } catch (_e) {
        return (await caches.match(req)) || (await caches.match(page)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(js|css|woff2)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const gardee = await caches.match(req);
      if (gardee) return gardee;
      const r = await fetch(req);
      if (r.ok) { const c = await caches.open(CACHE_APP); void c.put(req, r.clone()); }
      return r;
    })());
    return;
  }

  /* LE PLAN POUR VENIR, LE RÉSEAU D'ABORD (20 novembre 2026). Il part chez les
     clientes : gardé comme les autres images, le plan d'avant une correction
     (l'adresse du 20 novembre) repartait une fois de plus de chaque appareil.
     En ligne, toujours le dernier, sans le cache du navigateur ; sans réseau,
     celui qu'on a. */
  if (url.pathname.includes('/assets/itineraire/')) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      try {
        const r = await avecDelai(fetch(req, { cache: 'no-cache' }), DELAI_PAGE_MS);
        if (r.ok) { void c.put(req, r.clone()); return r; }
        return (await c.match(req)) || r;
      } catch (_e) {
        return (await c.match(req)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(png|jpe?g|webp|svg|gif|ico)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      const gardee = await c.match(req);
      const frais = fetch(req).then((r) => { if (r.ok) void c.put(req, r.clone()); return r; }).catch(() => null);
      return gardee || (await frais) || Response.error();
    })());
  }
});

/* ── LES NOTIFICATIONS ──
   Badge d'icône (Android/Samsung) : le SYSTÈME le dessine d'après le nombre de
   notifications encore dans le tiroir (l'API Badging n'existe pas sur Chrome Android).
   Stratégie : UNE seule notification à la fois (tag constant) → le badge ne dépasse
   jamais 1 ; on ne l'empile pas quand l'app est ouverte ; et on vide le tiroir à
   chaque reprise de l'app. */

const NOTI_TAG = 'mnd';


/* Referme toutes les notifications + efface le badge (desktop/iOS ; no-op Android). */
async function clearAll() {
  try {
    const notifs = await self.registration.getNotifications();
    for (const n of notifs) n.close();
  } catch (_e) { /* ignore */ }
  try { if (self.navigator && self.navigator.clearAppBadge) await self.navigator.clearAppBadge(); } catch (_e) { /* ignore */ }
}

/* Demande de nettoyage émise par l'app (ouverture / focus / reprise). */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'mnd-clear') event.waitUntil(clearAll());
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_e) { data = { body: event.data && event.data.text() }; }
  event.waitUntil((async () => {
    /* App ouverte/visible : ne pas empiler de notification (le badge ne monte pas) —
       juste nettoyer ; l'app affiche déjà l'événement dans sa cloche. */
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.some((w) => w.visibilityState === 'visible')) { await clearAll(); return; }

    const title = data.title || 'Maison MND';
    await self.registration.showNotification(title, {
      body: data.body || '',
      icon: data.icon || '/couronne/assets/monograms/mono-copper.png',
      badge: data.badge || '/couronne/assets/monograms/mono-copper.png',
      tag: NOTI_TAG,      // tag constant → une seule notification dans le tiroir
      renotify: true,
      data: { url: data.url || '/couronne/' },
    });
  })());
});

/* L'URL du clic ne quitte JAMAIS notre origine — défense en profondeur. Un push
   ne s'émet qu'avec la clé VAPID privée (serveur), donc `data.url` n'est pas
   atteignable par un tiers ; mais on ne navigue quand même que vers une adresse
   de même origine, et l'on retombe sinon sur l'accueil de Ma Couronne. */
function urlSure(brut) {
  try {
    const u = new URL(brut, self.location.origin);
    return u.origin === self.location.origin ? u.href : '/couronne/';
  } catch (_e) { return '/couronne/'; }
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = urlSure((event.notification.data && event.notification.data.url) || '/couronne/');
  event.waitUntil((async () => {
    await clearAll();
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if ('focus' in w) { try { w.navigate(url); } catch (_e) { /* ignore */ } return w.focus(); }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});
