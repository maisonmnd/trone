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
const BUILD = "20261210121402";
const A_GARDER = ["./","assets/abonnements-BgLidTsm.js","assets/Abonnements-CQIKfwiM.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CGa8MbNw.js","assets/Acces-CewFvRWV.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/afaire-OfWu-gTB.js","assets/AFaire-Oy46XOvz.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-BYqdYUo1.js","assets/Agents-Dpt3ZgoI.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CU7x1ubq.js","assets/AlbumDeLaTete-m84yInvP.js","assets/Analytics-BTiBl4yY.js","assets/App-DWPkk7Td.js","assets/Appels-hd8XAqX_.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-Da7cPTeU.js","assets/AtelierDesContenus-Clm4kM7I.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DScauRql.js","assets/Aujourdhui-Do_5Vd1R.js","assets/Aujourdhui-DUI2fc2D.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-C1dKq3AB.js","assets/avant-le-fauteuil-lecture-COSTLHN5.js","assets/AvantLeFauteuil-XlfIiD6x.js","assets/avis-fiches-qKVUtunK.js","assets/avis-google-pont-yZCiTdRi.js","assets/AvisGoogle-B0_5qohd.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-eSe_hZjT.js","assets/BadgeSuggere-CKMxDMUI.js","assets/besoins-icgO8Cug.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C6TgwFPZ.js","assets/bilan-5eQbR_RP.js","assets/bilan-B-bfPYR0.css","assets/BilanMensuel-Azb5Zxuv.js","assets/Branches-CQLsEzOk.js","assets/bridges-_SGLA68E.js","assets/browser-BzBbrBKd.js","assets/Caisse-CihY-RIk.js","assets/caisse-du-jour-pur-C5Qsqs6F.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-D5tiwd9v.js","assets/caisse-fluide-pur-DMq-4Ix1.js","assets/Caisses-BwkwRZMU.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Xin1ByeD.js","assets/campagnes-pur-EaS9Ecge.js","assets/Carnet-C_64bPfX.js","assets/carte-CZCJm1kS.js","assets/carte-_W_-xBPj.css","assets/CarteModal-C2dwNurT.js","assets/CartesCadeaux-uW9cKXG2.js","assets/Catalogue-DMLcoJIh.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Cl07R_5b.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BLM--CTE.js","assets/certificat-DKdKP3WE.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BrveWzKv.js","assets/ChiffreDesPrestations-CzibdV14.js","assets/Classement-D_CZPRhS.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/classement-U3hiZR5M.js","assets/client-DWVpzaXl.js","assets/cloture-du-jour-DucsX7uW.js","assets/ClotureDuTiroir-BUo0ruQQ.js","assets/Coffre-vmFjQZsM.js","assets/components-Cv3Ac2Iv.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-3tvMtahu.js","assets/Comptes-BkAQrVqC.js","assets/compteur-des-remises-pur-DTlcUExT.js","assets/consultation-CRW6QcWf.css","assets/consultation-CW2e9QQe.js","assets/Consultations-Bf20pqLB.js","assets/ConsultationsVisios-B1qafjII.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B3dVTG11.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CaPbfsPn.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-mdZf2vUp.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DPfqqeQ5.js","assets/currency-Cd0clE4P.js","assets/Customers-jQWjBQUn.js","assets/Dashboard-bMCmxUQ_.js","assets/Dashboard-BTJPE8sY.css","assets/dates-BHFKgUXT.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-bj_kyxrC.js","assets/Demandes-zmV5kgoh.js","assets/DepenseEnUnePhrase-6uiuPFWE.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-Cg662k--.js","assets/depenses-saisie-CeN7EFuZ.js","assets/devis-D-h_DLBj.css","assets/devis-DLXzv-ey.js","assets/devis-remis-CSN92sV7.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Bz8Rg0DC.js","assets/diagnostics-au-trone-CHZHl3QB.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DaRbTb64.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Oj8kukip.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CkEW8Wlh.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C_1E3g1E.js","assets/Encaissements-JRheYL1Z.js","assets/EnDirect-YtVXEcPu.js","assets/enfants-BvGBjdol.js","assets/Engagements-BR5V-ZEr.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-R6gewH0J.js","assets/engagements-du-mois-CzCxoRP_.js","assets/EntreDeuxSeances-C5YyUyZO.js","assets/es-Do3MHmyP.js","assets/EtoileDeLAvent-CfgZOoeh.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Bp8VRFIe.js","assets/facture-BIAlaWAY.js","assets/Factures-DEJbv4x6.js","assets/FenetreDeLAgent-DSxHjDvq.js","assets/FenetreDesCivilites-C4E1leLi.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D6dlAfqV.js","assets/Fil-Ck2NPc0w.js","assets/finances-C8x7Mn4-.css","assets/fon-BgBxKOZw.js","assets/fournisseurs-bgNrneJK.js","assets/Fournisseurs-DA8WWaoN.js","assets/foyer-CtcpgWVo.js","assets/Gerard-CRP9RWYu.js","assets/gerard-donnees-Vu3hDJ0d.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BKhuOyPB.js","assets/gestes-du-dossier-BRjbJDpb.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Bn207CbF.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-C5BjpK8w.js","assets/ia-centre-BpYr8lO_.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CgAvaGVn.js","assets/index.es-BSPMyt6m.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-p8zcLMMu.js","assets/jspdf.es.min-C7C6e5DJ.js","assets/JustePrix-DEnPM_iE.js","assets/kkiapay-CdbGJC74.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-sGO9crCo.js","assets/Laboratoire-BRF4WDa8.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DhFxdUL2.js","assets/LaMargeReelle-D6eoelSY.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Bm3IQi_d.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CYQ7ivb4.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CqObgZO5.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-Gy_xoloY.js","assets/les-paiements-CfW-Snsx.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CZrFL1dM.js","assets/LettresAuDossier-A023fdTN.js","assets/LienMndPay-DmgL3cMH.js","assets/Marketing-DftKGQ03.js","assets/MarketingBranche-sgSgOiVU.js","assets/Marque-C8tjoflT.js","assets/MesPourboires-BBwx0o2C.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DwqrlIJx.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-zoBUHC8F.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-C7utva9s.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BZXIObmd.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D-FgVBin.js","assets/objectifs-_P8pdOXY.js","assets/Occupation-C81QS1DG.js","assets/Occupation-DN4LWQ5V.css","assets/opale-fdFX7s5s.js","assets/opale-plafond-pur-CzckLGsS.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B2A84Utz.js","assets/PaieParMtn-DnJYZ4Yf.js","assets/paliers-BSjgjn5E.js","assets/Parametres-CZYOxaVh.js","assets/parcours-DZGN-giY.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-YaD-CBOc.js","assets/PassageAvantLeFauteuil-DbJFuwfw.js","assets/pdf-C6eh3_qY.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BHLFTd3R.js","assets/Personnel-DjGyi-Fr.js","assets/photo-jrIYQKab.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DCnOihhY.js","assets/Pourboires-B6R-RuZO.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BM3GtO2l.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D8iZ-nEl.js","assets/Prets-DbHxSC01.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-B8dmMra8.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BOJAdzV5.js","assets/previsions-pur-kozOQ97-.js","assets/primes-de-seuil-pur-_x-3khq7.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BSreZJT-.js","assets/Projets-COO7WDEE.css","assets/projets-DSfaMljv.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DNMBAz1S.js","assets/purify.es-BwoZCkIS.js","assets/qr-FePUhHpP.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-E-9nwp-N.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BP2tt4iB.js","assets/Recommandations-Dl55ABKv.js","assets/regler-C4NxREp8.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-B5qCXndS.js","assets/SalonFoyer-Pf565nYt.js","assets/sceau-DLKauC_p.js","assets/secretariat-admin-BT-1CmAU.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DSH3RxcK.js","assets/seuils-DeJq-K_U.css","assets/seuils-Dx5NWaog.js","assets/Signatures-pt0ykySy.js","assets/SignerUnPdf-DcuZf-Bm.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-RnvHK1U6.js","assets/SyntheseGraphes-Tu_85H8V.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-B37kyZiK.js","assets/Tableau-DElhep99.js","assets/temps-CyejdCx3.js","assets/Textes-CIMe18jz.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-D2whyjRp.js","assets/tpe-B2V56Kx8.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CtB-4RMA.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-k9wdSpDu.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-xdNu3qdB.js","assets/trone-Cr-mI8cV.css","assets/trone-Dd_RVlT9.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DA2xe-HB.js","assets/useClotureDuJour-DQ6SFn17.js","assets/visios-CzUfel17.js","assets/Vitrine-9f1BI0Lq.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-CM0xX6Dj.js","assets/_contrat-qyAHWxOv.js","assets/_piece-CzrqaM2x.js","assets/_reuni-B5-1CHB7.js","assets/_shared-obCOY06v.js","assets/_signature-CE3p6v_5.js","assets/_ui-DArw8I-7.css","assets/_ui-DH4BZxi2.js"];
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
