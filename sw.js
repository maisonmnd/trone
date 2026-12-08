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
const BUILD = "20261208031620";
const A_GARDER = ["./","assets/Abonnements-D3uvuiM_.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-_lA-bO1z.js","assets/Academie-DVBRzCRG.js","assets/Acces-CYrURyxp.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/afaire-BUM-FMNV.js","assets/AFaire-DH3B699l.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-0SHPwwtS.js","assets/agents-donnees-Bu9th1Fk.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cgf5Qcd_.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DWmj0fq1.js","assets/Analytics-BZ38PCr0.js","assets/App-BR8b61sQ.js","assets/Appels-DVaArKnw.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BvdmjOnW.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-BSrGIAfY.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-B1vbf4vr.js","assets/Aujourdhui-C-J-AdgZ.js","assets/Aujourdhui-CZ9wLZK7.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-bstkONtW.js","assets/avant-le-fauteuil-lecture-BJ0Q9l2U.js","assets/AvantLeFauteuil-C7-3WZ1Y.js","assets/avis-fiches-DtgDl_w-.js","assets/avis-google-pont-CRTqZOS5.js","assets/AvisGoogle-CtbXSc_j.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-Bw6C3_kI.js","assets/BadgeSuggere-AgV8ew6o.js","assets/besoins-B6PwUoEJ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Wmt0W7ZM.js","assets/bilan-B-bfPYR0.css","assets/bilan-BAhcEzvE.js","assets/BilanMensuel-CksLsRGK.js","assets/Branches-BcWgAl4O.js","assets/bridges-_H4rjxLP.js","assets/browser-BzBbrBKd.js","assets/Caisse-B6OC14Fx.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DMmqSLZq.js","assets/caisse-du-soir-Bul1ZHCf.js","assets/caisse-fluide-pur-CQy9v4WC.js","assets/Caisses-DQKYL8Ie.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C70D-jrn.js","assets/campagnes-pur-BeefIC-W.js","assets/Carnet-Dgqwzxjk.js","assets/carte-fhZQ4bC3.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BNwcXClN.js","assets/CartesCadeaux-C_LDlnSx.js","assets/Catalogue-27JKeaSG.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-CAzkGcad.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DCU7Kcer.js","assets/certificat-BESsyPwN.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-30Gx8A_C.js","assets/ChiffreDesPrestations-BUxvZYaA.js","assets/classement-BA3sJyeA.js","assets/Classement-DpghvyCr.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-dAqw0Ic5.js","assets/cloture-du-jour-Duhphy4E.js","assets/ClotureDuTiroir-ClTSgd3Q.js","assets/Coffre-BShaU4AR.js","assets/components-BhXIzmzZ.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CbLzeSrN.js","assets/Comptes-debXkwWb.js","assets/compteur-des-remises-pur-Cd0FTeD9.js","assets/consultation-CRW6QcWf.css","assets/consultation-UCO9nQnM.js","assets/Consultations-D9njYIf_.js","assets/ConsultationsVisios-Bw6eoy0g.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DTKC_YaD.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-HtGRJSag.js","assets/Conversations-BF8B5-LL.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-D5IM4dpr.js","assets/currency-Cd0clE4P.js","assets/Customers-B0ExcXN4.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CDpE9ZIR.js","assets/dates-CoSo8Mfo.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BXWYlMbM.js","assets/Demandes-BLDdn-GQ.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DeTY5qU9.js","assets/Depenses-C_UlUMiK.js","assets/depenses-saisie-m9d1ykpe.js","assets/devis-1JPUQBAI.js","assets/devis-D-h_DLBj.css","assets/devis-remis-DprmfIRv.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BswjG8Mk.js","assets/diagnostics-au-trone-BCYPt6Ia.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CdN3Gz4v.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-RsMAO6AS.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DoWO5tC7.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Df9Fr5JD.js","assets/Encaissements-Dwe-FRhf.js","assets/EnDirect-Cy3cWEbA.js","assets/enfants-9GzQh1eB.js","assets/Engagements-BEcsJcfV.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CXYh4-4s.js","assets/engagements-du-mois-CkVuXBpg.js","assets/EntreDeuxSeances-QSKmC5QU.js","assets/es-B-r0FsCm.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CJCnxTU4.js","assets/facture-H88xQQ_6.js","assets/Factures-BHlfABF7.js","assets/FenetreDeLAgent-Dw1Ni-Zc.js","assets/FenetreDesCivilites-c22Dh4e6.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-j6YHkmLk.js","assets/Fil-BgATWuHy.js","assets/finances-C8x7Mn4-.css","assets/fon-DQSFH8oa.js","assets/fournisseurs-DX4FCvZi.js","assets/Fournisseurs-wjvCO2iA.js","assets/foyer-xKcY_WG3.js","assets/Gerard-2ORAhnbn.js","assets/gerard-donnees-BsDPfHhD.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-CxhJ3Xzw.js","assets/gestes-du-dossier-DlPWsmms.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CYZBQDkp.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-iMbyhnjV.js","assets/ia-centre-BEz8ObR8.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BsPE_cNJ.js","assets/index.es-8zpNlRm2.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CVOThu6I.js","assets/jspdf.es.min-SVea5efH.js","assets/JustePrix-Bfok11P_.js","assets/kkiapay-KqQ7QDu6.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BNQdhhD7.js","assets/Laboratoire-C_EpwhNb.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DncNmEgu.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DYW-BzPg.js","assets/le-caissier-pur-P_CSVn3d.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-Bho884gJ.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C6brkXde.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CgwOiDUO.js","assets/les-paiements-BmDWY_aa.js","assets/LesPaiements-Bq2Cs4WV.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-BWt3AVIi.js","assets/LienMndPay-DmPTlClR.js","assets/Marketing-CbCRUstL.js","assets/MarketingBranche-COhVoKuq.js","assets/Marque-CfO7xPCr.js","assets/MesPourboires-BB6O_YYx.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-C6hmmZz6.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DvlTMm9R.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CdCM1HEG.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-xTQT_at5.js","assets/objectifs-D3eSEV6J.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Bd3bIo21.js","assets/Occupation-C-cLgnnf.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BO4o3Enr.js","assets/opale-plafond-pur-DSRyCfcG.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DNrohlQ7.js","assets/PaieParMtn-Deg0ez6z.js","assets/paliers-DgXoG8Jb.js","assets/Parametres-BTo7MXoX.js","assets/parcours-DgR-bOJ5.js","assets/Parrainages-CYWAvroA.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DJj1jHCg.js","assets/pdf-BshNvuvk.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-WbZR_KQW.js","assets/Personnel-Df1SKKkq.js","assets/photo-KtorVNR0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-GGp6um3e.js","assets/Pourboires-C3Vbexkq.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-But5r4IC.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BSCPLsP5.js","assets/Prets-D9x11Bl9.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-Dp8kMCHE.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BpW4R3cg.js","assets/previsions-pur-B2vb5afq.js","assets/primes-de-seuil-pur-CZYI_pkH.js","assets/processus-pur-BQfB0v1T.js","assets/projets---EWs696.js","assets/Projets-BLOqgfGf.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Dm5_dFGN.js","assets/purify.es-BwoZCkIS.js","assets/qr-CacgpDjX.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BMUDTISz.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CPJ_rkGM.js","assets/Recommandations-DkpWWT6G.js","assets/regler-D6lVMcdf.css","assets/regler-Dk9mbMw5.js","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-DMq0OSqo.js","assets/SalonFoyer-D8KHMvHL.js","assets/sceau-DT-tFBAS.js","assets/secretariat-admin-BSwT0Zt8.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Z8NDd2mz.js","assets/seuils-B8X5NTaT.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CPFHsfne.js","assets/SignerUnPdf-5z-Ow47N.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Bpqk78km.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-j6SVN7s_.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B8YHdGpd.js","assets/tableau-de-bord-donnees-CcIlXGRa.js","assets/temps-D6e-5CuX.js","assets/Textes-DbNHcU4d.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CbCngtkP.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CeLBLx9m.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DPz6-y7R.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-rEIXprdz.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-iJ58dQn2.js","assets/trone-DS0ZEW8D.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DJOIvGZX.js","assets/useClotureDuJour-gKgWoLwU.js","assets/visios-DVuM9vqG.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DtXJ909O.js","assets/_admin-D4P7BVZc.js","assets/_contrat-CSr1e268.js","assets/_piece-DLLgCdj5.js","assets/_reuni-CcB_5__p.js","assets/_shared-Bkvd8IBo.js","assets/_signature-atVLbJHQ.js","assets/_ui-BrUDlmuM.css","assets/_ui-DdWgcfn6.js"];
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
