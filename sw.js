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
const BUILD = "20261201104559";
const A_GARDER = ["./","assets/Abonnements-CvkoYZOO.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-j-uxVuzL.js","assets/Academie-Debd5w2y.js","assets/Acces-DGcnh3T_.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-D2MBXPWC.js","assets/afaire-DPPDmzNs.js","assets/Agents-CPY6bkUz.js","assets/agents-donnees-DWGkx3XJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-bA1ae9dl.js","assets/App-2KP138iO.js","assets/Appels-CNDy0FyR.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bb47n_dO.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-6an1spy4.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DV1bEAp8.js","assets/Aujourdhui-CV47yn5q.js","assets/auth-dyvRI_5l.js","assets/avant-le-fauteuil-lecture-aiDnIvPx.js","assets/AvantLeFauteuil-CyUru2AB.js","assets/avis-fiches-oRRQhTFL.js","assets/avis-google-pont-CDLp7kKR.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-JybMPHy5.js","assets/BadgeEssai-CF7WfdxL.js","assets/BadgeSuggere-ClDXze3S.js","assets/besoins-Coskh5oY.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-MI1WGkDc.js","assets/bilan-B-bfPYR0.css","assets/bilan-B4TtlwNx.js","assets/BilanMensuel-BTv6uLxx.js","assets/Branches--sltN_ld.js","assets/bridges-B1qZ0O9g.js","assets/browser-c3U3mMxj.js","assets/Caisse-DSKbLzC1.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DYEN7-TS.js","assets/caisse-du-soir-C8LkZxr5.js","assets/caisse-fluide-pur-B8KD2ScJ.js","assets/Caisses-u8p6OkQJ.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BxA18_oa.js","assets/campagnes-pur-Di6zTcRO.js","assets/Carnet-DjsiVHTA.js","assets/carte-CJ6KeRXK.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BdHy5aBu.js","assets/CartesCadeaux-BA6QYK3r.js","assets/Catalogue-BhhDp8Y5.js","assets/CentreDeCommande-BdcLVbsx.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C3nRq8--.js","assets/certificat-8JAqcFuo.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-DkeG2dde.js","assets/chiffre-du-jour-pur-DQoLwY-4.js","assets/ChiffreDesPrestations-C9e0O1vj.js","assets/Classement-BStxbeaY.js","assets/classement-BxsRjBlD.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-CBl3sK9O.js","assets/cloture-du-jour-BDJNtoHj.js","assets/ClotureDuTiroir-BoLD2guH.js","assets/Coffre-B2iS4ljW.js","assets/components-lf7wHRQu.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CsxnT_g9.js","assets/Comptes-DzeCveOQ.js","assets/consultation-CpAEcNca.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DiE-2_mG.css","assets/Consultations-DsIyrYei.js","assets/consultNotes-Cle0Up3u.js","assets/contexte-de-la-reponse-05LWY-vd.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DxufkrKj.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DLVcrQ-W.js","assets/currency-Cd0clE4P.js","assets/Customers-DPPOtUCd.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-C633Vg_L.js","assets/dates-7hOnhYTH.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CgooZYen.js","assets/Demandes-CCu-CYD2.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CUPVekpl.js","assets/Depenses-DmFh6TvR.js","assets/depenses-saisie-CjJzLy9D.js","assets/devis-CdIRAvZk.css","assets/devis-Dul4IAYs.js","assets/devis-remis-D37D9-kW.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DRW8JqyX.js","assets/diagnostics-au-trone-onVCZig4.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-wWX0BNBU.js","assets/Dictee-v4z7ig6r.js","assets/Discussions-B_2JQKEb.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CyTRc2lV.js","assets/Encaissements-iDegaGRW.js","assets/EnDirect-BKV2OMO2.js","assets/enfants-DgDLbPNL.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Cvc_nA4V.js","assets/Engagements-DODBBnyb.js","assets/EntreDeuxSeances-CO0Gb8jv.js","assets/es-CUiIRglS.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-DuZiJTns.js","assets/facture-CWqjbynN.js","assets/Factures-DSA4fPRG.js","assets/FenetreDeLAgent-b2GHqJC5.js","assets/FenetreDesCivilites-BdyqIqNp.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-B6aUK0Pa.js","assets/Fil-C5uLyum-.js","assets/finances-C8x7Mn4-.css","assets/fon-Bfpn0vKf.js","assets/Fournisseurs-D1FE7zH-.js","assets/fournisseurs-vZHCKoVg.js","assets/foyer-CDGkE9uP.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-BvMffeFe.js","assets/gerard-donnees-B3T0hrNL.js","assets/gestes-conversation-B9MYvx5r.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-4edP7QVH.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-yEDLxpBh.js","assets/ia-centre-DZ_BvChk.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-HvGvpy5q.js","assets/index.es-DAVHNJsK.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BF4PWBod.js","assets/jspdf.es.min-gamf8Gst.js","assets/JustePrix-Lc3g90hs.js","assets/kkiapay-gEQt8WMC.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-DU4ttxlp.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-fvzuutOM.js","assets/le-caissier-pur-C2TD3kzF.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-CxDCQ8SW.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DrFVjR_S.js","assets/LettresAuDossier-CcxIAxJP.js","assets/LienMndPay-CPIUMuF7.js","assets/Marketing-Ciez2sZy.js","assets/MarketingBranche-Wtd0nR68.js","assets/Marque-CtgSlX28.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-COJEwJaO.js","assets/MesTaches-BUE9q4lU.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-B3gtpPkg.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D11HmM10.js","assets/objectifs-C7qYCeAd.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-B0kJ84pG.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DMaMA8Ry.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-BAnpRykV.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-Bw3PZJdb.js","assets/PaieParMtn-CeETdnw6.js","assets/paliers-DttuHH0N.js","assets/Parametres-Cvapktj1.js","assets/parcours-B7_YDD0C.js","assets/Parrainages-Dd2DWnQS.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BNw_DzkK.js","assets/pdf-DlbQz9IV.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-B3gyu6P9.js","assets/Personnel-CW6Zbr7M.js","assets/photo-y1yqJZ5c.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DndpIczB.js","assets/Pourboires-DldYZVYj.js","assets/Predictions-BBXNKNCI.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CHy3q5QK.js","assets/Prets-COOsrr_u.js","assets/PrevisionDuMois-3nT68jhJ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DzYwiMQh.js","assets/previsions-pur-DOuVhRB5.js","assets/processus-pur-R6U5QcCi.js","assets/projets-CMf-l5hT.js","assets/Projets-COO7WDEE.css","assets/Projets-DzWyDLhC.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-DvJ7nf6E.js","assets/purify.es-BwoZCkIS.js","assets/qr-Cv45lpp3.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B980bVYy.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CtPWdl71.js","assets/Recommandations-CuRic1r2.js","assets/regler-DSw2y8ff.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-DYVsJKAI.js","assets/SalonFoyer-DSZPtZ51.js","assets/sceau-CDOipW3g.js","assets/secretariat-admin-D-yA6Z2e.js","assets/Secretariat-Chxoebcw.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-BJQ5aYHj.js","assets/SignerUnPdf-CqI7mOpm.js","assets/Synthese-P2kdAOLr.js","assets/SyntheseGraphes-Bn0hP-2w.js","assets/systeme-TPy-pF7j.css","assets/Tableau-D2EFqt9R.js","assets/temps-ooVzQOha.js","assets/Textes-DJfEWkLa.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DiZGCHZ2.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-Stk9ztvD.js","assets/TpeDePoche-BvRjgecL.js","assets/trone-Bryv5t9a.js","assets/trone-o1ZIt_G7.css","assets/useAudiences-BvQBUqWx.js","assets/useClotureDuJour-CXkIy1Wn.js","assets/visios-4bqoa6LT.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-eiAgOFMH.js","assets/_admin-CZj-RDMP.js","assets/_contrat-CaTLxa7R.js","assets/_piece-BhX3RSqb.js","assets/_reuni-Dq5_QEN-.js","assets/_shared-CibxYVbV.js","assets/_signature-DuYZJnPN.js","assets/_ui-BrUDlmuM.css","assets/_ui-BvmVoLCS.js"];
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
