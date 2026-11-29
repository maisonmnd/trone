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
const BUILD = "20261129150257";
const A_GARDER = ["./","assets/Abonnements-CKDuAX87.js","assets/abonnements-DaU8m_cW.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CeurzN7J.js","assets/Acces-Bwyc5Rt2.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/afaire-BZ6AH83o.js","assets/AFaire-DVBdXr-i.js","assets/Agents-D6nuh3fa.js","assets/agents-donnees-C-YoS9QQ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-CXewBXgk.js","assets/App-CLPwwIYT.js","assets/Appels-BeE_jlYd.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CO2xBToP.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-CHrZW_nJ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-RgDSdrCT.js","assets/Aujourdhui-BZp9maET.js","assets/auth-BiBG9eXv.js","assets/avant-le-fauteuil-lecture-Bgb54rU9.js","assets/AvantLeFauteuil-BFKnKVb7.js","assets/avis-fiches-7rvNuI39.js","assets/avis-google-pont-DZdnxaFO.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DGC0u6aH.js","assets/BadgeEssai-BvjwFR-r.js","assets/BadgeSuggere-BP-ymaVR.js","assets/besoins-B-1gw-nR.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C9DpANYc.js","assets/bilan-B-bfPYR0.css","assets/bilan-CY3k-Cbs.js","assets/BilanMensuel-nM8QIoyT.js","assets/Branches-DvDo9VBM.js","assets/bridges-OlfSXwDT.js","assets/browser-c3U3mMxj.js","assets/Caisse-DQ3LSr9Z.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CaeXPB2W.js","assets/caisse-du-soir-Of7EV0WU.js","assets/caisse-fluide-pur-b3Ha9GUP.js","assets/Caisses-DJJMI2Th.js","assets/Calendrier-BaK-ZZe9.js","assets/campagnes-pur-B27-dUIy.js","assets/Carnet-CAaMkDVJ.js","assets/carte-DrzFy9IZ.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BKymJY5W.js","assets/CartesCadeaux-DV0cPCXf.js","assets/Catalogue-BTFeSdch.js","assets/CentreDeCommande-DdKDTiCN.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DE0DVuuT.js","assets/certificat-BX4n_u2p.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-B3qZo6Os.js","assets/chiffre-du-jour-pur-B4Fi669V.js","assets/ChiffreDesPrestations-BHjMm4KQ.js","assets/classement-BpYRHRQe.js","assets/Classement-CmLCGJTC.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/client-ji97jfo0.js","assets/cloture-du-jour-ByC0FXhs.js","assets/ClotureDuTiroir-Cl3uNvy9.js","assets/Coffre-CwRXN5j0.js","assets/components-BKBwW8Si.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CS-sEOeI.js","assets/Comptes-Bktaf5my.js","assets/consultation-CRW6QcWf.css","assets/consultation-Dy1e5tUj.js","assets/Consultations-DiE-2_mG.css","assets/Consultations-ZzZlbUOJ.js","assets/consultNotes-fY4_hoZH.js","assets/contexte-de-la-reponse-DqwevZKL.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-vzbHxhI1.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-D9X4OQVH.js","assets/currency-Cd0clE4P.js","assets/Customers-1OUwpj3J.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Dt8oDeoT.js","assets/dates-B4aG_2cu.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DoqLKc8H.js","assets/Demandes-CltFrfJp.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Db0NDumS.js","assets/Depenses-Dp4Ta18A.js","assets/depenses-saisie-DFE1GiJm.js","assets/devis-CdIRAvZk.css","assets/devis-LUGCCBuv.js","assets/devis-remis-CXKu59WQ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-cA52a3EY.js","assets/diagnostics-au-trone-DMjgJTna.js","assets/Dictee-BjMKP6Xh.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-Cb858yhr.js","assets/Discussions-BoH47WxG.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DUo029Gc.js","assets/Encaissements-CVCvG7H4.js","assets/EnDirect-sQDFw4ku.js","assets/enfants-iYPFPIVP.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-KqcW2FBe.js","assets/Engagements-CpPuXi-g.js","assets/EntreDeuxSeances-CS9Q3LB5.js","assets/es-B-xiJqMv.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-DjrdYhTp.js","assets/facture-DLaV2Pbc.js","assets/Factures-wSVXQoj3.js","assets/FenetreDeLAgent-4Hq0P77o.js","assets/FenetreDesCivilites-BChDcZSx.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-aR0TWu_Z.js","assets/Fil-DM41AZN6.js","assets/finances-C8x7Mn4-.css","assets/fon-DbvpFVyM.js","assets/Fournisseurs-D33iv4jX.js","assets/fournisseurs-vS3eTOe0.js","assets/foyer-9Q5rEjWb.js","assets/Gerard-B9NeZbOl.js","assets/gerard-donnees-CQlYwFZp.js","assets/Gerard-lGKehvgG.css","assets/gestes-conversation-CPahPKHQ.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-VJGu4Agt.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DC2np_OZ.js","assets/ia-centre-ChKRIOm2.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-Bb0syuO3.js","assets/index.es-Bel8SE-s.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CtOzqUmY.js","assets/jspdf.es.min-CwiYhwO8.js","assets/JustePrix-CXneqSFy.js","assets/kkiapay-DxNXqmqG.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-DhcB8AHD.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Dta2aV2t.js","assets/le-caissier-pur-CHSf2mg4.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B2b7xupZ.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Jw12ov68.js","assets/LettresAuDossier-B03-ZwXe.js","assets/LienMndPay-B5D0gKnk.js","assets/Marketing-BpH9tfog.js","assets/MarketingBranche-DbHJSqgM.js","assets/Marque-C-XGs38P.js","assets/MesPourboires-C1wVVNcy.js","assets/MesPourboires-CENjelyb.css","assets/MesTaches-6FveSoOY.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-CCuFyhY_.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CLuBj4Vh.js","assets/objectifs-CgfLEUuk.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/opale-DkOfi_qa.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-B_ycclft.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-CHfG_V1V.js","assets/PaieParMtn-CqXhvWpu.js","assets/paliers-a7cOeSu7.js","assets/Parametres-BEFfPV_c.js","assets/parcours-CuntnQl9.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-Hd7f8xgx.js","assets/PassageAvantLeFauteuil-BtdNY3M6.js","assets/pdf-BNaNputh.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-CJ3X5SZU.js","assets/Personnel-Cqh5TZ6O.js","assets/photo-ohUVoGYB.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-ybW3GDvJ.js","assets/Pourboires-DMmbhru5.js","assets/Predictions-DoPE9noW.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Bxy50NHz.js","assets/Prets-RQn9hSZH.js","assets/PrevisionDuMois-DaWJDGL0.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-6myJXYZe.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-M9O5Kqp2.js","assets/processus-pur-R6U5QcCi.js","assets/projets-B-62QWGN.js","assets/Projets-COO7WDEE.css","assets/Projets-Df79hwS4.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-BEdIIpOW.js","assets/purify.es-BwoZCkIS.js","assets/qr-CP88SEsk.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B0h5P0kX.js","assets/quiz-5qMPWZVi.js","assets/Rapport-zAslkk-L.js","assets/Recommandations-DQUAlUjF.js","assets/regler-Drg2xDel.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-DK2HQN_U.js","assets/SalonFoyer-LQpj--S-.js","assets/sceau-BLLfqfLQ.js","assets/secretariat-admin-BrqoST3K.js","assets/Secretariat-CHARd7u1.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-Dwz1rjVL.js","assets/SignerUnPdf-9Ej1MFNv.js","assets/Synthese--_-Oit9u.js","assets/SyntheseGraphes-9yS3NffV.js","assets/systeme-TPy-pF7j.css","assets/Tableau-CJ8nv_FK.js","assets/temps-WU_WQTyN.js","assets/Textes-C7SRD8i-.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-zHC55mTK.js","assets/tpe-Cnj9g24r.css","assets/tpe-COAFAGR_.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-h6ixnLYT.js","assets/trone-C-IQzPXk.css","assets/trone-C2WSkqyS.js","assets/useAudiences-DzsHEHEn.js","assets/useClotureDuJour-B_8GbUbM.js","assets/visios-BjMZUzlQ.js","assets/Vitrine-6I7Bed5v.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-Ym4FNtjG.js","assets/_contrat-Cp11EvKo.js","assets/_piece-BdoII9MA.js","assets/_reuni-snz4BmpJ.js","assets/_shared-BEYwUal1.js","assets/_signature-BXmqOZw7.js","assets/_ui-BDbcpnRL.js","assets/_ui-BrUDlmuM.css"];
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
