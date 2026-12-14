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
const BUILD = "20261214173307";
const A_GARDER = ["./","assets/abonnements-Cee6caQQ.js","assets/Abonnements-CzAVTQR-.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BLN0l15I.js","assets/Acces-Dcke9Qka.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/AFaire-3SQYZu8G.js","assets/afaire-DPejmJSU.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CGpGtpOM.js","assets/agents-donnees-DpHx5R9g.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DSxoHrJY.js","assets/AlbumDeLaTete-C-DKMt32.js","assets/Analytics-Vck1wFcR.js","assets/App-BxGdXQYd.js","assets/Appels-DonE4kxN.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BHh9BhaM.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-CNanCIs8.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-C80GdQm0.js","assets/Aujourdhui-CaG2TgU1.js","assets/Aujourdhui-DKBPrXQa.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BTjOJwWv.js","assets/avant-le-fauteuil-lecture-Co2VIPiu.js","assets/AvantLeFauteuil-DztFX2yP.js","assets/avis-fiches-HGwmODSe.js","assets/avis-google-pont-GgKFdxiO.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DoZ0MyLo.js","assets/BadgeEssai-C8Kiggv_.js","assets/BadgeSuggere-BdDMZtUM.js","assets/besoins-Vi-wbd-B.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Cts3UO20.js","assets/bilan-B-bfPYR0.css","assets/bilan-yNTcoFUR.js","assets/BilanMensuel-DZAA69lJ.js","assets/Branches-CEnYiykA.js","assets/bridges-Be6oj9Ck.js","assets/browser-BzBbrBKd.js","assets/Caisse-DmBvnbGt.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CRPjD5cL.js","assets/caisse-du-soir-B-DCO-kD.js","assets/caisse-fluide-pur-7J5GQiUU.js","assets/Caisses--Pk80Lln.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DxQhr2gC.js","assets/campagnes-pur-DjA9ef91.js","assets/Carnet-C49x0zHt.js","assets/carte-C-dX7MuM.js","assets/carte-_W_-xBPj.css","assets/CarteModal-B85l5O18.js","assets/CartesCadeaux-D22-blZl.js","assets/Catalogue-BK1PRvhZ.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Cpgg1FRx.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BeiIMIWI.js","assets/certificat-BwCa-WId.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DgoQlm0u.js","assets/ChiffreDesPrestations-DV6KUDCj.js","assets/classement-CFhDllbN.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-PvuoQ-eB.js","assets/classement-T9x-HPwd.css","assets/client-CBsapHrF.js","assets/cloture-du-jour-BarqjQvr.js","assets/ClotureDuTiroir-D2QYgDkL.js","assets/Coffre-p5MdWeWL.js","assets/components-BjiNuoPS.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-xsPt8ZIx.js","assets/Comptes-Ds3a2rfy.js","assets/compteur-des-remises-pur-DMRoIE82.js","assets/consultation-CRW6QcWf.css","assets/consultation-DToeLV76.js","assets/Consultations-bzT6hUex.js","assets/ConsultationsVisios-CBMCDIO8.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DsMwKkLB.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DiLeFsvr.js","assets/Conversations-CKo9Mc9o.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-NHHuR59-.js","assets/currency-Cd0clE4P.js","assets/Customers-w69WRojL.js","assets/Dashboard-BJpOrzXx.js","assets/Dashboard-BTJPE8sY.css","assets/dates-B1V2hSY6.js","assets/DemanderAPerle-BaDPxeb1.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-Bq4ILy8w.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DurRJtIB.js","assets/Depenses-DtsttfDJ.js","assets/depenses-saisie-BSJuIZDm.js","assets/devis-D-h_DLBj.css","assets/devis-remis-BnuGXmvy.js","assets/devis-TNqcFgZp.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Bq4ofZ2-.js","assets/diagnostics-au-trone-DBGdvRMY.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CLxNQJM0.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Bj95G7Bq.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-jtA9ElJI.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CoERxm1h.js","assets/Encaissements-BWlC_pjg.js","assets/EnDirect-Bd2aVoya.js","assets/enfants-kPMRFViz.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre--2Wq-Ibj.js","assets/Engagements-Cs5Pgokc.js","assets/engagements-du-mois-TdgoLjbk.js","assets/EntreDeuxSeances-CSXK4kQ1.js","assets/es-BEKVPvis.js","assets/EtoileDeLAvent-IqJiY741.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-DYiHSpqT.js","assets/facture-BsNh3pSb.js","assets/Factures-DxRv-pGb.js","assets/FenetreDeLAgent-C0Cw2lHE.js","assets/FenetreDesCivilites-DEy_i8Kk.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D_j0NrvF.js","assets/Fil-DrSFivrw.js","assets/finances-C8x7Mn4-.css","assets/fon-io5ZbkiW.js","assets/fournisseurs-72rqfB3X.js","assets/Fournisseurs-CY-d08jV.js","assets/foyer-UjZksSLs.js","assets/Gerard-B6nl8ob3.js","assets/gerard-donnees-BvOv6si0.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CkMdpuMf.js","assets/gestes-du-dossier-BPWPfzJ2.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-lpbExTgg.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DiKcKver.js","assets/ia-centre-__H1n5RC.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DTgT1BxP.js","assets/index.es-C-vL42QI.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DgV9jM9B.js","assets/jspdf.es.min-CTTl_xhK.js","assets/JustePrix-DMWCYe6k.js","assets/kkiapay-O4sf-gr2.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DM_Vsrr8.js","assets/Laboratoire-Cjmq0zi8.js","assets/LaJournee-B3AeaaAP.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-BLLbs3jF.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DUoXO-N8.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BopO-ukQ.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CV9YRq26.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CMnpTskJ.js","assets/les-paiements-Diae5zkU.js","assets/LesPaiements-BPnTKvSo.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-1ACHLsm0.js","assets/LienMndPay-Xb8EUc6B.js","assets/Marketing-D2adnEJW.js","assets/MarketingBranche-v35HtPn7.js","assets/Marque-DOtKtjYC.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DhCsXVVQ.js","assets/message-du-foyer-pur-CHuD1ImC.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CTEfl_T5.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-SUYeCncZ.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-esJMH9cD.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BEy9wkud.js","assets/objectifs-DZcE8DHD.js","assets/Occupation-DdhOU2mY.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BTaxZoLs.js","assets/opale-plafond-pur-DIQ42jfu.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Ctx7lnjt.js","assets/PaieParMtn-BNkGRVG_.js","assets/paliers-Br_EKO8A.js","assets/Parametres-BBm9JwEv.js","assets/parcours-C5Q7pT0L.js","assets/Parrainages-BmNtbEaY.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-2r2mPsL-.js","assets/pdf-BXl1VfEd.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-rk2_w4QO.js","assets/Personnel-DSCYE6_a.js","assets/photo-DOQ8KgQz.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-ZUmKbmQa.js","assets/Pourboires-B2qrxatE.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-ihGF61Oq.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C0xHfsjX.js","assets/Prets-wDqLtxjk.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CpUExejF.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DlEoWJ2B.js","assets/previsions-pur-t318maal.js","assets/primes-de-seuil-pur-Bl2x6OVi.js","assets/processus-pur-BQfB0v1T.js","assets/projets-B5He3ZZO.js","assets/Projets-BwaFWdZu.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-s2vY3DUM.js","assets/purify.es-BwoZCkIS.js","assets/qr-DES4D4NT.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CbIPL6tc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-kbWsYlBK.js","assets/Recommandations-BF6b66eB.js","assets/regler-BuOPSP3g.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-CATQ-Zfk.js","assets/SalonFoyer-D2cJiLjd.js","assets/sceau-CmTk3Whm.js","assets/secretariat-admin-_K2t5hzF.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-T8tpSZqa.js","assets/seuils-CqP6mAvo.js","assets/seuils-DeJq-K_U.css","assets/Signatures-f5HxwSVW.js","assets/SignerUnPdf-C61thlgP.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-ShWmNdQ_.js","assets/SyntheseGraphes-7nTx4WH5.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-cRdq1hHy.js","assets/Tableau-Dn7VYnme.js","assets/temps-BrIfEINW.js","assets/Textes-CSk3QR2V.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Dv3Bt3S4.js","assets/tpe-BrhxX57u.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche--2PDfidy.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DmbHUmVA.js","assets/Tresorerie-Dr-giB-Z.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-gTV73A38.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-C9WRSspd.js","assets/useClotureDuJour-BoHIiLLI.js","assets/visios-DUjQtQsy.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CpNy3SgB.js","assets/_admin-B4f1ac76.js","assets/_contrat-Bocc2udx.js","assets/_piece-BKuA42KR.js","assets/_reuni-D_Sz5lJC.js","assets/_shared-GnicgC4S.js","assets/_signature-B8FhBVb3.js","assets/_ui-CDioztzI.js","assets/_ui-DArw8I-7.css"];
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
