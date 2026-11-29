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
const BUILD = "20261129123604";
const A_GARDER = ["./","assets/Abonnements-BFjf52hE.js","assets/abonnements-BTaigDTy.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-mOycdCgz.js","assets/Acces-DzYhMcIy.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/AFaire-B95Fg9Zl.js","assets/afaire-CGYAimBS.js","assets/agents-donnees-Bm7i8aHk.js","assets/Agents-DSRU7LA9.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-DQGr_ZNN.js","assets/App-803S2Wxo.js","assets/Appels-DxskHnxI.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BhgS6GNn.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-BWZBuDQ1.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-PSOZcBiQ.js","assets/Aujourdhui-whq5hPRj.js","assets/auth-Df0uZMfg.js","assets/avant-le-fauteuil-lecture-DrLaSnR_.js","assets/AvantLeFauteuil-D4ajS0JF.js","assets/avis-fiches-D2IZWGYq.js","assets/avis-google-pont-B0dzb26p.js","assets/AvisGoogle-CW_DncB6.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-lQ7px7e3.js","assets/BadgeSuggere-CU3ZlWIe.js","assets/besoins-BdymYamc.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CPJhfzMa.js","assets/bilan-B-bfPYR0.css","assets/bilan-PJbYmmAo.js","assets/BilanMensuel-he27kX1B.js","assets/Branches-rlOJIUfw.js","assets/bridges-DL-k6KHU.js","assets/Caisse-DFjRsWHo.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-e7csaecd.js","assets/caisse-du-soir-Bgexyb_p.js","assets/caisse-fluide-pur-DRSXyoMW.js","assets/Caisses-DGrS7sIa.js","assets/Calendrier-CFAB7KTB.js","assets/campagnes-pur-BMQ-sUFM.js","assets/Carnet-DAcCatTJ.js","assets/carte-ya1KKQzn.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CiuhLVqT.js","assets/CartesCadeaux-SoCYA4g-.js","assets/Catalogue-B03dSFKv.js","assets/CentreDeCommande-B0ghRlWB.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CmWoM3iS.js","assets/certificat-DwK7vhDy.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BUlE2ZcP.js","assets/chiffre-du-jour-pur-CezU6nso.js","assets/ChiffreDesPrestations-28T-fs-y.js","assets/classement-CQYW3YGn.js","assets/Classement-Cxqug7kk.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/client-mPveKWU0.js","assets/cloture-du-jour-CQkHIPKv.js","assets/ClotureDuTiroir-CIqWLNKg.js","assets/Coffre-01aRT1cv.js","assets/components-CiJOFRQX.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DV32LEEM.js","assets/Comptes-DlgtU6ZS.js","assets/consultation-CRW6QcWf.css","assets/consultation-RvZEdEzZ.js","assets/Consultations-CWZgDhKE.js","assets/Consultations-DiE-2_mG.css","assets/consultNotes-vMdXjGXD.js","assets/contexte-de-la-reponse-DDRzUSXZ.js","assets/Conversations-C82_LJUX.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B_yi1Dyt.js","assets/currency-Cd0clE4P.js","assets/Customers-QoAGJ67O.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-BWFA1bq8.js","assets/dates-LfAtdN0E.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CdiKRDyC.js","assets/Demandes-B0sX9ext.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BV9kiip7.js","assets/Depenses-DSkIklbC.js","assets/depenses-saisie-C0F3eiqG.js","assets/devis-CdIRAvZk.css","assets/devis-CwPNcc47.js","assets/devis-remis-CX7tfcxJ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-4pmxGrMK.js","assets/diagnostics-au-trone-PFK-uEJT.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CDHC9vfz.js","assets/dictee-pur-CzZLRu6u.js","assets/Discussions-BpsxNPy4.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DFJcou3J.js","assets/Encaissements-CPvq_rt0.js","assets/EnDirect-Bpse3vwr.js","assets/enfants-CVV26JRO.js","assets/Engagements-BmrY3AFi.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B7tPUYvP.js","assets/EntreDeuxSeances-BQqCCnmS.js","assets/es-B55sG2jn.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-CSApSNSt.js","assets/facture-DfJp0RiW.js","assets/Factures-vhnD4MWu.js","assets/FenetreDeLAgent-CvMMG8oC.js","assets/FenetreDesCivilites-BR8ZjidC.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-qhrjT4vT.js","assets/Fil-D1YmJPZi.js","assets/finances-C8x7Mn4-.css","assets/fon-CyMv4bv7.js","assets/fournisseurs-CjpLRX6U.js","assets/Fournisseurs-CPn9f09K.js","assets/foyer-CY4xBZ14.js","assets/gerard-donnees-Bl9Sl6W0.js","assets/Gerard-D_fwtT9b.js","assets/Gerard-lGKehvgG.css","assets/gestes-conversation-Dojvhc0T.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DuvycSDh.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CGXdyEQe.js","assets/ia-centre-DOIP8wtI.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-CQLeDR4p.js","assets/index.es-l2YapJxx.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-JCb5gwRo.js","assets/jspdf.es.min-3Q5sPYBJ.js","assets/JustePrix-DG5WPMOa.js","assets/kkiapay-CWUGddyg.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-C3frqL2A.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-nNtILsfj.js","assets/le-caissier-pur-Cy_amjzr.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-CvOUBWPa.js","assets/LesPaiements-BeCJCCmS.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-BsTR6drC.js","assets/LienMndPay-4A95DS5L.js","assets/Marketing-1OaC5eNo.js","assets/MarketingBranche-CoarTA5H.js","assets/Marque-DqQgm8lv.js","assets/MesPourboires-BK_3tExp.js","assets/MesPourboires-CENjelyb.css","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-jfqafx_Z.js","assets/momo-C2ZVfV9J.js","assets/MonMois-DQ1yn5DL.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D5Ioa4HZ.js","assets/objectifs-CI1WMFH8.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/opale-DtoCoVuL.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-8AaHiOP9.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-BBn_SoMh.js","assets/PaieParMtn-d-yp-WVS.js","assets/paliers-MGD5pghR.js","assets/Parametres-Dbl2nIjC.js","assets/parcours-BYkLpbWK.js","assets/Parrainages-B1IyB4IZ.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DpzY13GH.js","assets/pdf-B2rL41wV.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-Ckgvt4xF.js","assets/Personnel-B_H7lrNk.js","assets/photo-Dd853rYZ.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CBiu_VM2.js","assets/Pourboires-FrDwvxWP.js","assets/Predictions-8p8l_z-l.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CFo_h-2w.js","assets/Prets-Dx0lT6_a.js","assets/PrevisionDuMois-DAqtn9sj.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BErivhhg.js","assets/previsions-pur-IfCPBqjy.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-BfaWS37p.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/projets-Ta3RQaGp.js","assets/protocoles-4EpdtZ7m.js","assets/purify.es-BwoZCkIS.js","assets/qr-D2WdN7vW.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CyV_l6yZ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-C0luAXwg.js","assets/Recommandations-C4UJ_zbD.js","assets/regler-BYS6_QGq.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-bRlBsR51.js","assets/SalonFoyer-O_fEpRd7.js","assets/sceau-Cwm2JERZ.js","assets/secretariat-admin-FA0wkGpT.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Ofe5NNnD.js","assets/Signatures-KkbYVFJP.js","assets/SignerUnPdf-CaliX2wg.js","assets/Synthese-DBSVWTsD.js","assets/SyntheseGraphes-ClkYMc0T.js","assets/systeme-TPy-pF7j.css","assets/Tableau-urXDsr0d.js","assets/temps-D-mMDkYV.js","assets/Textes-D0FHeZyF.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DdWbCJTC.js","assets/tpe--vNPRZiM.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-fEH4H8IR.js","assets/trone-C3eufNNq.css","assets/trone-JcrATQvL.js","assets/useAudiences-BSvK0ccT.js","assets/useClotureDuJour-BffDuXrb.js","assets/visios-DScEPIAK.js","assets/Vitrine-BRbaOk2i.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-CPviy7T4.js","assets/_contrat-DGDZF3Cr.js","assets/_reuni-TclreBhc.js","assets/_shared-Dhyi97Mm.js","assets/_signature-CgcCkaLX.js","assets/_ui-BrUDlmuM.css","assets/_ui-Dkdt9iJ6.js"];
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
