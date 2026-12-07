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
const BUILD = "20261207220024";
const A_GARDER = ["./","assets/abonnements-C8_0gNNf.js","assets/Abonnements-D9jlRUPC.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-PgXMD_AB.js","assets/Acces-BtZHHkXL.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/afaire-BdLxzOuE.js","assets/AFaire-dxI__cL5.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-CHmQR6vi.js","assets/Agents-hbtegMSY.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CGyHXFQv.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete--PeTSAAl.js","assets/Analytics-BO4J0otn.js","assets/App--Ox-mOyW.js","assets/Appels-C5YAZNCn.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CaoHCUYJ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DdQ9Gpfn.js","assets/Audience-D42T1vhk.js","assets/Aujourdhui-CuyCQ7Bq.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-JyiTJDCm.js","assets/auth-CvJEbg7Z.js","assets/avant-le-fauteuil-lecture-zN6WYHHP.js","assets/AvantLeFauteuil-Cy0Sd4yd.js","assets/avis-fiches-DyRBB2iy.js","assets/avis-google-pont-DwsgSu-k.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-D_lmYbsk.js","assets/BadgeEssai-CG533scF.js","assets/BadgeSuggere-CfufyfpF.js","assets/besoins-DPeHF-np.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BoKSctx_.js","assets/bilan-B-bfPYR0.css","assets/bilan-CnFHy6j_.js","assets/BilanMensuel-DX2z5kbo.js","assets/Branches-BiAAdWqj.js","assets/bridges-DOMHqGz1.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-D3Ip1zPG.js","assets/caisse-du-soir-wi1kei0J.js","assets/caisse-fluide-pur-DCkP3tr5.js","assets/Caisse-usAoipCd.js","assets/Caisses-wEB_5GaD.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-ByW28QM4.js","assets/campagnes-pur-C5qgLvlV.js","assets/Carnet-Ds0EXema.js","assets/carte-CYl5kKCH.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BTF6Qovr.js","assets/CartesCadeaux-D0Uxc3Iv.js","assets/Catalogue-Db_zO0dS.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-DHZvTegy.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-HQQNRy0O.js","assets/certificat-D-z2gfUc.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B6jbwV2t.js","assets/ChiffreDesPrestations-DXaXfUaY.js","assets/classement-aAi7hA04.js","assets/Classement-DGUMbLwP.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-DdRPGorT.js","assets/cloture-du-jour-QTaGqG91.js","assets/ClotureDuTiroir-Bt5tuoos.js","assets/Coffre-Cfn7QAUs.js","assets/components-CC6tjo5E.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-D4GZ7HXH.js","assets/Comptes-DbB3X6dU.js","assets/compteur-des-remises-pur-BdF6bM1h.js","assets/consultation-C3tEkc6p.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DS0Yyfc7.js","assets/ConsultationsVisios-DCgJKcwx.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-6X9VaFvJ.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-iNG0vjDQ.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-XuEuTUor.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BsqFm0LD.js","assets/currency-Cd0clE4P.js","assets/Customers-6OiqWDQo.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DeudDlUn.js","assets/dates-CNlkLETI.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Q2ZktMcq.js","assets/Demandes-BaRjfaA1.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Bsgw4bP2.js","assets/Depenses-ClN4Mdne.js","assets/depenses-saisie-DAnl6NwT.js","assets/devis-CJvp-l6L.js","assets/devis-D-h_DLBj.css","assets/devis-remis-DJ4O67sA.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-kR8o7ytp.js","assets/diagnostics-au-trone-1JRsYXMS.js","assets/Dictee-3mgaiiCn.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-D3Tbe-iR.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-0i4pm97N.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BHmJE5C5.js","assets/Encaissements-ClMEAlov.js","assets/EnDirect-CC0sPaZ9.js","assets/enfants-zTiCzCdQ.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DjEjr3gq.js","assets/Engagements-CYhCpmc6.js","assets/engagements-du-mois-YVx2pCvw.js","assets/EntreDeuxSeances-Bpj52pRv.js","assets/es-BgchDFzn.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BKxcAZX9.js","assets/facture-C2CCx7WL.js","assets/Factures-BBDDlFAM.js","assets/FenetreDeLAgent-DdMZ0gVh.js","assets/FenetreDesCivilites-D4djBAQP.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BT6-gctg.js","assets/Fil-Ce-9rW3r.js","assets/finances-C8x7Mn4-.css","assets/fon-tSgZ-MmL.js","assets/fournisseurs-BbEVjsxJ.js","assets/Fournisseurs-D9aR4QVY.js","assets/foyer-RMHUnBp9.js","assets/Gerard-Bz0-ng2B.js","assets/gerard-donnees-85XXCsRr.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-ECYU2tBQ.js","assets/gestes-du-dossier-BgqOWUkT.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CS0VJ8iW.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Ls8G7GfE.js","assets/ia-centre-CnxTl-Q5.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-D_CEhHoG.js","assets/index.es-Bw_7pr1X.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BtSD9U5i.js","assets/jspdf.es.min-CTGYNuza.js","assets/JustePrix-B6OxhvKJ.js","assets/kkiapay-CAP23Bqy.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Bcu7GeIV.js","assets/Laboratoire-17nCKEHf.js","assets/LaJournee-7cxPezVQ.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-C64IxmJd.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BYG4mJn1.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-B1cUuXGV.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Cr1vRcz1.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-LJTaJSQs.js","assets/les-paiements-X3ycp4gZ.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-f5AppbhR.js","assets/LettresAuDossier-BFCRFZxO.js","assets/LienMndPay-BqeDHvNi.js","assets/Marketing-C8r-DXm3.js","assets/MarketingBranche-Bk0qJknd.js","assets/Marque-bchIHr9i.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-NPKuw5uY.js","assets/message-du-foyer-pur-DV5dhwoQ.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-ju735KUK.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-g9XS3bev.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DM_5iQ50.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-H7Jrc_Fu.js","assets/objectifs-fDRwOEcz.js","assets/Occupation-BtxDnV_j.js","assets/Occupation-DN4LWQ5V.css","assets/opale-I47_dBjM.js","assets/opale-plafond-pur-R1pyDhqQ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-C8IXnd6G.js","assets/PaieParMtn-bG_2B1JL.js","assets/paliers-4aFB4VAq.js","assets/Parametres-BDG02ztc.js","assets/parcours-xyeOlLE8.js","assets/Parrainages-D1TUlztX.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DgoiWgaq.js","assets/pdf-CU4Go4mX.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-UqM-s5cf.js","assets/Personnel-6XStMr7j.js","assets/photo-BsB72078.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DJHsTcuD.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-PEbrdokI.js","assets/Predictions-Ckl4wZqk.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DMf_Ls9I.js","assets/Prets-CTM98i3r.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-O1FLJu0Y.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-CoBLxZrk.js","assets/Previsions-XX68KdeL.js","assets/primes-de-seuil-pur-CBnHbUnk.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-Btzcoqsj.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/projets-S81gI0sW.js","assets/protocoles-BGtviqDC.js","assets/purify.es-BwoZCkIS.js","assets/qr-B8qpUONe.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DtFdvoOT.js","assets/quiz-5qMPWZVi.js","assets/Rapport-D6xqTT4d.js","assets/Recommandations-CgdhretR.js","assets/regler-CPex62Cu.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-5GU7KlJk.js","assets/SalonFoyer-Z6ZZxcDc.js","assets/sceau-BL91vV8b.js","assets/secretariat-admin--ACfPHhU.js","assets/Secretariat-BdUUhYhY.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-yw6iIR6Y.js","assets/Signatures-BW553c_g.js","assets/SignerUnPdf-BAoozsuf.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D_L7kq_N.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D-chdfQ_.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BJRtgaF5.js","assets/Tableau-DvZ_LnFG.js","assets/temps-Cw4J3HwD.js","assets/Textes-CpfawqX4.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-C0Zvcald.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Dg0KGmGo.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-J8T4jV9p.js","assets/TpeDePoche-DkSsIFdw.js","assets/Tresorerie-BZVfcrya.js","assets/Tresorerie-DZETscyM.css","assets/trone-9eYHi99H.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Curq67Q1.js","assets/useClotureDuJour-DRnP-6Sv.js","assets/visios-DgoaECRA.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Dr3e2U53.js","assets/_admin-TymSQ5rY.js","assets/_contrat-CEsIFk9a.js","assets/_piece-BpLSLzQj.js","assets/_reuni-DsfN6ECO.js","assets/_shared-s9rFfPfB.js","assets/_signature-DRZ-ukzf.js","assets/_ui-BrUDlmuM.css","assets/_ui-COsTkemj.js"];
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
