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
const BUILD = "20261203171625";
const A_GARDER = ["./","assets/abonnements-Cct3NyJo.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-S_ktjMtU.js","assets/Academie-C4Tu_ZqE.js","assets/Acces-D7ATAnk5.js","assets/accord-des-nouvelles-pur-YOwAH7UV.js","assets/AFaire-DDkH-q6r.js","assets/afaire-F9rjaBVT.js","assets/agenda-pur-CJo2Jgt6.js","assets/Agents-C2VnfJ_0.js","assets/agents-donnees-B07gomI7.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BIvbY7pJ.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-NbuooMvc.js","assets/Analytics-Bnea5K5X.js","assets/App-DB00fPjj.js","assets/Appels-Cw-TVBRS.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C65tAN0e.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-Cgg-XWXp.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BK1yTEod.js","assets/Aujourdhui-Bi59g0ZZ.js","assets/Aujourdhui-Ds6VOCk9.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DWnZJBCM.js","assets/avant-le-fauteuil-lecture-CFl0JAZR.js","assets/AvantLeFauteuil-BWwlETwH.js","assets/avis-fiches-CVgwc2tm.js","assets/avis-google-pont-Dw1hW2FS.js","assets/AvisGoogle-C4GdjdBM.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DKr3f4Zh.js","assets/BadgeSuggere-CsfJc-J8.js","assets/besoins-D3UQfPG7.js","assets/BesoinsEtRegles-BbYoCQGo.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-OyqOwFg5.js","assets/BilanMensuel-DCldJKDg.js","assets/Branches-CiHyMOMn.js","assets/bridges-gGq_FCZY.js","assets/browser-BzBbrBKd.js","assets/Caisse-DL6lfRNw.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-D2Gn2lmT.js","assets/caisse-du-soir-CvyiIT-M.js","assets/caisse-fluide-pur-BULACfX0.js","assets/Caisses-TP1fgBrT.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BthpBthT.js","assets/campagnes-pur-C-CZpCWD.js","assets/Carnet-Bk2_h5-h.js","assets/carte-CP0gRLZI.js","assets/carte-_W_-xBPj.css","assets/CarteModal-onwGXIaX.js","assets/CartesCadeaux-DJMRRSV9.js","assets/Catalogue-90pKf801.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-CftsMRIA.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-528QguCT.js","assets/certificat-qg6H-7HK.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Cr7wPqeT.js","assets/ChiffreDesPrestations-sKzUoW3k.js","assets/Classement-DnLRlTgl.js","assets/classement-Du-Ug6gd.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-DtkLam7s.js","assets/cloture-du-jour-CVKEdU9K.js","assets/ClotureDuTiroir-BM_CFbeD.js","assets/Coffre-BKtMV1Xp.js","assets/components-OSFXX9mC.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-MHW5SQJF.js","assets/Comptes-DPCd6Y8j.js","assets/compteur-des-remises-pur-C2f-X_tx.js","assets/consultation-C0rpHVGA.js","assets/consultation-CRW6QcWf.css","assets/Consultations-BlJLwBv0.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-y4PmIIUS.js","assets/consultNotes-CU-RWBrl.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-Bpraqc1W.js","assets/Conversations-BUnS7Ixi.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DM0Czw9f.js","assets/currency-Cd0clE4P.js","assets/Customers-DZsllnia.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CoggvlSE.js","assets/dates-C0ij-Lpd.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CXMc1rYk.js","assets/Demandes-jDlJXY7w.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C_cBHlMc.js","assets/Depenses-CTybY3Z4.js","assets/depenses-saisie-B4DqONWd.js","assets/devis-Bj7PlU-J.js","assets/devis-D-h_DLBj.css","assets/devis-remis-C2dDNWRZ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CLAZoEx0.js","assets/diagnostics-au-trone-DxhPAypJ.js","assets/Dictee-Bfg2dTnf.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Db3bbsmW.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BVmU_EDY.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C4sXcUdu.js","assets/Encaissements-CierRmgn.js","assets/EnDirect-B_X5NqHN.js","assets/enfants-B7SUsef1.js","assets/Engagements-aNi-CuW9.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CDgi_Ix_.js","assets/engagements-du-mois-DA5BoRFj.js","assets/EntreDeuxSeances-Cbmj8Bkt.js","assets/es-CkEaolWh.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CB3i1XD3.js","assets/facture-CSxXvC1L.js","assets/Factures-DmWqkiVA.js","assets/FenetreDeLAgent-CEcGi08k.js","assets/FenetreDesCivilites-DDOA1_5k.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dd3i9a5f.js","assets/Fil-eHq3cYSY.js","assets/finances-C8x7Mn4-.css","assets/fon-CVqOdDGT.js","assets/fournisseurs-C0MsydQ9.js","assets/Fournisseurs-CdaziRtK.js","assets/foyer-C8Gbg2aA.js","assets/Gerard-BBsPehWA.js","assets/gerard-donnees-BPlOnGma.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DMc1ikx1.js","assets/gestes-du-dossier-CF8rq7n8.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CvdZEjfD.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B8FC_Hw0.js","assets/ia-centre-221O5CyE.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-B3W8Y3M3.js","assets/index.es-BRJ5mcbm.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-wbxhoxvH.js","assets/jspdf.es.min-0h8ZloOo.js","assets/JustePrix-DP1ELp6B.js","assets/kkiapay-Cm8QNSzw.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DoOgaaDQ.js","assets/Laboratoire-H4UMvxBE.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-wWjsE2Gf.js","assets/LaMargeReelle-Cci1hsLn.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CWYouPYG.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-Co-H6EFu.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Cm9fJs3z.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BiDkLYOn.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-Dp8jn78J.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Mk6PZ8tp.js","assets/LettresAuDossier-CnzZX_-v.js","assets/LienMndPay-DtaTPH93.js","assets/Marketing-DsMxyUeQ.js","assets/MarketingBranche-DY1Bbfa7.js","assets/Marque-CMb3QvCH.js","assets/MesPourboires-CbTrSDT5.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-N_3msOJm.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dry8KILP.js","assets/momo-C2ZVfV9J.js","assets/MonMois-B1Z8wLDB.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D_-XzrSl.js","assets/objectifs-Bt6zrLpM.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CAERH6UW.js","assets/Occupation-BQF3S2sa.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BUjkLGGi.js","assets/opale-plafond-pur-BiBJObUt.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-ByyGVjBK.js","assets/PaieParMtn-DD1aiLtR.js","assets/paliers-lYIKtYuQ.js","assets/Parametres-CqKDsvEB.js","assets/parcours-WfMcB4PU.js","assets/Parrainages-BshyTnfs.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DbBDroWZ.js","assets/pdf-Cb_aXrUv.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Dh5FpA7r.js","assets/Personnel-BPQnIp4v.js","assets/photo-Cx1im5pr.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-ColOKIRF.js","assets/Pourboires-CGbOqPuQ.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CtcFfFZh.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dc0mHtuy.js","assets/Prets-BQ4AlIL1.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-B21aP8AP.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B_Ds9scb.js","assets/previsions-pur-C-66uC09.js","assets/primes-de-seuil-pur-By1GkQhN.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BFv0dgEI.js","assets/projets-CBg363tb.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BiaCO2d3.js","assets/purify.es-BwoZCkIS.js","assets/qr-DAyPdxTq.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Cm22U-l2.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Bx3ghXl9.js","assets/Recommandations-BLRMaPOr.js","assets/regler-CfxoHpW9.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-D77OEooY.js","assets/releve-des-avis-CRNWAtu5.js","assets/SalonFoyer-oQMmOevk.js","assets/sceau-DKjCD2nZ.js","assets/secretariat-admin-DdA0QJyW.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D9Jyhxoc.js","assets/seuils-bWcrAtiQ.js","assets/seuils-DeJq-K_U.css","assets/Signatures-YBRenpB6.js","assets/SignerUnPdf-pFGeeeUh.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CYIptoYO.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BNONJ7H5.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BmVHVs7c.js","assets/tableau-de-bord-donnees-DFey1HVe.js","assets/temps-BZMkzhjj.js","assets/Textes-CblNfXOc.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CnLBTQEE.js","assets/tpe-BI7EMss-.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CjnM5TN_.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-CTN9OQZ5.js","assets/Tresorerie-BA5gzO69.js","assets/Tresorerie-DZETscyM.css","assets/trone-BSdbUovI.js","assets/trone-DPv2pZgO.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-CqPzQFgN.js","assets/useClotureDuJour-Babdg3iG.js","assets/visios-CyvkTPQJ.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C9wDRLwY.js","assets/_admin-C5ABK6OG.js","assets/_contrat-DDkV6nbl.js","assets/_piece-DDClM6zk.js","assets/_reuni-BXtvSUzX.js","assets/_shared-C_oqBjuL.js","assets/_signature-cfhiGkAa.js","assets/_ui-BrUDlmuM.css","assets/_ui-CsdAQEIU.js"];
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
