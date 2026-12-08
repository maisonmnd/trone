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
const BUILD = "20261208025344";
const A_GARDER = ["./","assets/Abonnements-Bv2t_Pz7.js","assets/abonnements-CsCBTo70.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Bn97YY7D.js","assets/Acces-CRCBrzEY.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/AFaire-C6ZgfP3v.js","assets/afaire-DtD4ujU_.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-CVQlWwOC.js","assets/Agents-K06uSTj3.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-B5jjPUrf.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DfWizizR.js","assets/Analytics-Cgd8WHX6.js","assets/App-D6JDo_qd.js","assets/Appels-5Iqo6svo.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-K2dPmCZB.js","assets/AtelierDesContenus-CMqR04Ey.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DlYvsZ-G.js","assets/Aujourdhui-B-ub07h6.js","assets/Aujourdhui-DkCoYgcs.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-5_m0L4Ol.js","assets/avant-le-fauteuil-lecture-C6xzjOAn.js","assets/AvantLeFauteuil-Cd6epCH9.js","assets/avis-fiches-Q5CDf5r4.js","assets/avis-google-pont-C-mYqw_B.js","assets/AvisGoogle-CdYpK67d.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-8dgsHB6e.js","assets/BadgeSuggere-CuQuTZXy.js","assets/besoins-UihOgibM.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CF1StnNa.js","assets/bilan-B-bfPYR0.css","assets/bilan-CpaSt4A0.js","assets/BilanMensuel-Bb_gLKLF.js","assets/Branches-C51u2XMw.js","assets/bridges-DYGwN48Y.js","assets/browser-BzBbrBKd.js","assets/Caisse-DsDEyroX.js","assets/caisse-du-jour-pur-Ba1lLrwS.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CInFsOLF.js","assets/caisse-fluide-pur--i2b3AOR.js","assets/Caisses-D2sYKwwy.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C5akdwlk.js","assets/campagnes-pur-umJF9q6D.js","assets/Carnet-Bfe0SvR0.js","assets/carte-Cgif9WIR.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CXbgdOwP.js","assets/CartesCadeaux-BRa6TnQ5.js","assets/Catalogue-CJ8uGYTp.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BFTf6SqE.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CxrwRuTm.js","assets/certificat-B5wJXaBs.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BAI31x0-.js","assets/ChiffreDesPrestations-C2SVW7Qf.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/Classement-TUd0An_J.js","assets/classement-uJHV6kpO.js","assets/client-BG9a2-vZ.js","assets/cloture-du-jour-CQUqGDVx.js","assets/ClotureDuTiroir-BCu-k9fo.js","assets/Coffre-3wA0xAAq.js","assets/components-D0OZKD9D.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BF9j3ktj.js","assets/Comptes-RemrO1uB.js","assets/compteur-des-remises-pur-95R3BQS-.js","assets/consultation-CfwjHgUb.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CQUK2YTa.js","assets/ConsultationsVisios-CkQ9FK28.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CbtnAndX.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-unIkraKG.js","assets/Conversations-BCRT9DsZ.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DxtiTUSb.js","assets/currency-Cd0clE4P.js","assets/Customers-_C3XUZa3.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CV30r6rD.js","assets/dates-BchZq0uF.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-JhBdvuia.js","assets/Demandes-CUuC0yR9.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Y878Q4kS.js","assets/Depenses-O_xelbyN.js","assets/depenses-saisie-DbaIZlN7.js","assets/devis-Bm-lJgnK.js","assets/devis-D-h_DLBj.css","assets/devis-remis-CDHMTY_j.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Ct54-RH9.js","assets/diagnostics-au-trone-b_Ep8S6H.js","assets/Dictee-Buq27aob.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DlVa4oZK.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CFJYgfE5.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C84bG3gN.js","assets/Encaissements-Coda1Bth.js","assets/EnDirect-CzH1j0lH.js","assets/enfants-DOeIGb3x.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CbF2Z4aK.js","assets/Engagements-Dn9G6Ife.js","assets/engagements-du-mois-M6Q4bJDS.js","assets/EntreDeuxSeances-S-tLKQL_.js","assets/es-fDyKE_wI.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CQjRQGFC.js","assets/facture-CFT0VGof.js","assets/Factures-CseGRpdd.js","assets/FenetreDeLAgent-nDdisgMN.js","assets/FenetreDesCivilites-MDY_wR87.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D7N7dpd-.js","assets/Fil-DxsjMYxf.js","assets/finances-C8x7Mn4-.css","assets/fon-Bv5AvkAl.js","assets/Fournisseurs-CbYz7k10.js","assets/fournisseurs-D1qvrEIu.js","assets/foyer-OuO20WxC.js","assets/Gerard-CCdiqivv.js","assets/gerard-donnees-Cqj91r5a.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-Dwc2077q.js","assets/gestes-du-dossier-DUV43y4O.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BSHn9RO9.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B9Gg6IY5.js","assets/ia-centre-DTWbzNt1.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BJRusibS.js","assets/index.es-xt86IYF_.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Hr5noowP.js","assets/jspdf.es.min-B_4ftT5G.js","assets/JustePrix-EOJqLOiI.js","assets/kkiapay-B1ZWJ2Hl.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B3_cMqt_.js","assets/Laboratoire-CO_VK-wh.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CNIiTqvd.js","assets/LaMargeReelle-BKwDTna-.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BRP-Wn2Y.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BiQSjtOp.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-2_z5iDu8.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-HwKFdkwR.js","assets/les-paiements-2pqWewqD.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-jRwv45P7.js","assets/LettresAuDossier-CeH4FCyd.js","assets/LienMndPay-Bmii3GBf.js","assets/Marketing-fSqGaAvO.js","assets/MarketingBranche-CoOROLOn.js","assets/Marque-Bk3ctavE.js","assets/MesPourboires-BwxD6Lkj.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BPQTVyEm.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CIVLQWXd.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Bzuxzp74.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Dwd1Wc3A.js","assets/objectifs-Cwl7IZiG.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-FFhKZa0M.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-ThIzYAyZ.js","assets/opale-CA8Bmhmb.js","assets/opale-plafond-pur-Bea34EXL.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DJomgTVF.js","assets/PaieParMtn-D2iBevqh.js","assets/paliers-1Th1zfB3.js","assets/Parametres-nqiO7PYk.js","assets/parcours-NrdG1Acn.js","assets/Parrainages-B-5ecVdP.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-OxUt4_8O.js","assets/pdf-DRjon7IH.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-ASg4gGFj.js","assets/Personnel-DU652J_x.js","assets/photo-CvHgWj2g.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-C_LgX1ZI.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DlRMIRRm.js","assets/Predictions-DxOmRB-Q.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Kug_uBdi.js","assets/Prets-BXeLS6vb.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DWK5vFnw.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-kkg9lhKr.js","assets/previsions-pur-BWPYv7Tj.js","assets/primes-de-seuil-pur-DXiNwnTn.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-Dv5XMK0k.js","assets/Projets-DXECgNee.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DIDGeMLG.js","assets/purify.es-BwoZCkIS.js","assets/qr-B_Mr6iGN.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-QFf8-U-o.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CUw4AiTx.js","assets/Recommandations-BFlZXRc-.js","assets/regler-BhtmyLnV.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-VlvSzgfG.js","assets/SalonFoyer-BDTK2krL.js","assets/sceau-BXd0UEo8.js","assets/secretariat-admin-D_v7pXzm.js","assets/Secretariat-Be8oii0N.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-PUgBCSAR.js","assets/Signatures-Dk_1qg8s.js","assets/SignerUnPdf-kEPW3u0z.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Bhc4y1tc.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Cr8tzVJD.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-B2U9OX0z.js","assets/Tableau-tIQZbnJ8.js","assets/temps-zYN9OgID.js","assets/Textes-CJzAajKk.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DcQ0Q1cF.js","assets/tpe-Cng6mCJy.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B-ya8lfE.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-Mpjryhoz.js","assets/Tresorerie-C4Rq9pOF.js","assets/Tresorerie-DZETscyM.css","assets/trone-CC1iErvp.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DXZGRec6.js","assets/useClotureDuJour-CgmX-lqZ.js","assets/visios-DE7h5H5O.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Cytmcepw.js","assets/_admin-CZki57Fq.js","assets/_contrat-CQawOp8z.js","assets/_piece-lD4kuhn4.js","assets/_reuni-CYkNnROa.js","assets/_shared-CCG9sKT6.js","assets/_signature-HL1_Hxe4.js","assets/_ui-BrUDlmuM.css","assets/_ui-CmOZxMvI.js"];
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
