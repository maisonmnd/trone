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
const BUILD = "20261215103047";
const A_GARDER = ["./","assets/abonnements-BNvX6Ft1.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-flDUJnQH.js","assets/Academie-S-_IY20j.js","assets/Acces-Cd9rWpmJ.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/AFaire-BWcdYIeA.js","assets/afaire-DYAuF9uR.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DghMbiIz.js","assets/agents-donnees-Bn3vOelo.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BTkCFK8j.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-CaZbprVx.js","assets/Analytics-burRoyPE.js","assets/App-BPpPXTLV.js","assets/Appels-Dk-_KtFv.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DsOqpfeT.js","assets/AtelierDesContenus-CbWF-0zo.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Cp0YN6mJ.js","assets/Aujourdhui-BU8TE_ef.js","assets/Aujourdhui-D207twnn.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BZqkv27G.js","assets/avant-le-fauteuil-lecture-BB47jpAs.js","assets/AvantLeFauteuil-D3FkaG50.js","assets/avis-fiches-ByrKrvRx.js","assets/avis-google-pont-DbjtU8CE.js","assets/AvisGoogle-CxBRRHSS.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BmvAFBEz.js","assets/BadgeSuggere-C7-ASuAh.js","assets/besoins-DdtdvBDl.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DbdC617P.js","assets/bilan-B-bfPYR0.css","assets/bilan-BYLrupAJ.js","assets/BilanMensuel-Cr3sLvx5.js","assets/Branches-Cg_p5nxq.js","assets/bridges-Bh4fFGPk.js","assets/browser-BzBbrBKd.js","assets/cagnotte-9aZZxXSR.js","assets/Caisse-BI6Keu9T.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CtSyV5Eo.js","assets/caisse-du-soir-C8A0x38A.js","assets/caisse-fluide-pur-ymQBttWZ.js","assets/Caisses-DbywWlOM.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Cq2eX63y.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-NUUVipX9.js","assets/Carnet-DMtjTG_i.js","assets/carte-DcpjVweg.js","assets/carte-_W_-xBPj.css","assets/CarteModal-D_XXKugK.js","assets/CartesCadeaux-eVBvRuDH.js","assets/Catalogue-Dq-FpegJ.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-C5fLCT-C.js","assets/CentreDeCommande-CgDa8vl4.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Dnv99xwz.js","assets/certificat-B8lh4iUv.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-C2W8Vxqw.js","assets/ChiffreDesPrestations-CXNuPQd3.js","assets/Classement-9nxtUsWJ.js","assets/classement-D1hjz5DH.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C73O3WGr.js","assets/cloture-du-jour-DrYExEOq.js","assets/ClotureDuTiroir-BfZok-rO.js","assets/Coffre-BmigMyhP.js","assets/components-Bshx3Rrk.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-J8nwNFCi.js","assets/Comptes-cVVGoRpY.js","assets/compteur-des-remises-pur-DKYEtlgi.js","assets/consultation-CRW6QcWf.css","assets/consultation-D-JqjId9.js","assets/Consultations-RX5zE0pK.js","assets/ConsultationsVisios-CuYYbj5y.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DaZ6GqKp.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-B3-BM_iu.js","assets/Conversations-C2qgglfM.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-D8rpJIGo.js","assets/currency-Cd0clE4P.js","assets/Customers-HqTyaX_4.js","assets/Dashboard-9t3N1fP5.js","assets/Dashboard-BTJPE8sY.css","assets/dates-BzCVTg32.js","assets/DemanderAPerle-B6DWLjs1.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-CarpxAHy.js","assets/DepenseEnUnePhrase-B4VVrovE.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-DYe5WdqX.js","assets/depenses-saisie-B0Z63bTL.js","assets/devis-D-h_DLBj.css","assets/devis-DO1wmiBY.js","assets/devis-remis-DcnJT4WQ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Bv0Po24h.js","assets/diagnostics-au-trone-CYy9zaA7.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CVzvMECT.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BXie5sc8.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-HsjAMoX9.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BURjimRz.js","assets/Encaissements-BcEuUlQK.js","assets/EnDirect-CWgWwDUG.js","assets/enfants-DVi6emU5.js","assets/Engagements-C7BcVC0e.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-yYPZWGkR.js","assets/engagements-du-mois-D6z1WezP.js","assets/EntreDeuxSeances-qomamvZX.js","assets/Equilibre-c8KV41Bp.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-Bwi7exPj.js","assets/es-DDn_ReFw.js","assets/EtoileDeLAvent-hZUYDkvE.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BzsBEVFz.js","assets/facture-CuDQHHMp.js","assets/Factures-41Mkna91.js","assets/FenetreDeLAgent-DQOxbtAn.js","assets/FenetreDesCivilites-D0pgATE9.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BsqVYTGf.js","assets/Fil-BzPnOXbn.js","assets/finances-C8x7Mn4-.css","assets/fon-DfLHuzSZ.js","assets/Fournisseurs-CsOeELaD.js","assets/fournisseurs-HuQEwHW5.js","assets/foyer-BpYYypqd.js","assets/Gerard-C-QJlraM.js","assets/gerard-donnees-B-LL8o2Y.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CJUvZBl0.js","assets/gestes-du-dossier-CXB4wFom.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DVp-a9iC.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CtWY37a6.js","assets/ia-centre-CdXmTOO5.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BKJMdYBF.js","assets/index.es-C6F3H5uz.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D9KFnEay.js","assets/jspdf.es.min-DVCBnCqN.js","assets/JustePrix-DpDPDRm1.js","assets/kkiapay-BpSF4bK0.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BRyNLEzy.js","assets/la-dime-pur-DXDjT0PP.js","assets/Laboratoire-D24HKX8G.js","assets/LaJournee-BbMnPpNt.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DqPB8C1g.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-B9tUtBTK.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BKJIHqOK.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DpBksqXf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BQNNry2W.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-mvZlE02V.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D3XChLSj.js","assets/LettresAuDossier-Dqn_Jr9W.js","assets/LienMndPay-CJVfv0F-.js","assets/Marketing-hGdyX93M.js","assets/MarketingBranche-D7Ew4SN8.js","assets/Marque-CEufX7rl.js","assets/MesPourboires-B3P08SgA.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-Zt6Luw1F.js","assets/MesTaches-C2amY8OQ.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BGoirq9q.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-3iG8aNyZ.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BeIhgkqS.js","assets/objectifs-DySMvhGO.js","assets/Occupation-CB5VrQk_.js","assets/Occupation-DN4LWQ5V.css","assets/opale-ChryuloA.js","assets/opale-plafond-pur-b3PvcnMZ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CKOfeCGS.js","assets/PaieParMtn-DPnthE1i.js","assets/paliers-CHr-4OC_.js","assets/Parametres-CthYCuv8.js","assets/parcours-BfDrpQ-T.js","assets/Parrainages-CXmt1TeO.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Ca1AQAGi.js","assets/pdf-p9QwNCuU.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BUS-hQI8.js","assets/Personnel-DwkP5JPs.js","assets/photo-Cf8ppYc1.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CGyee_AR.js","assets/Pourboires-CmxcxxC4.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D-O6M0z4.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CBa8bGmY.js","assets/Prets-C9kFS2Df.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-fM82yx-0.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DwnLfCPF.js","assets/previsions-pur-DczcajCf.js","assets/primes-de-seuil-pur-CSGmVMM_.js","assets/processus-pur-BQfB0v1T.js","assets/projets-B4HhkaAn.js","assets/Projets-COO7WDEE.css","assets/Projets-DUFLnmOW.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CNrdF-Qu.js","assets/purify.es-BwoZCkIS.js","assets/qr-aUU7a8D-.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Gfgp9nET.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B-7YYT7n.js","assets/Recommandations-CWhIz534.js","assets/regler-CprQECM2.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-DuGnobpy.js","assets/SalonFoyer-BEYs-gy9.js","assets/sceau-C5NNMfds.js","assets/secretariat-admin-DwF7K2_0.js","assets/Secretariat-CsgzJfWQ.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CueQuz9B.js","assets/seuils-DeJq-K_U.css","assets/Signatures-D2w6nCRB.js","assets/SignerUnPdf-x7FzHBpT.js","assets/supabase-CpPSqsH0.js","assets/Synthese-3AMtVvI3.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CVqYtaWs.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-Ic9Ry9lF.js","assets/Tableau-DkiJHeXW.js","assets/temps-CuXxmv4f.js","assets/Textes-CZv1ONt5.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-tZH2z1zC.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-de-poche-ZRbQ8YxZ.js","assets/tpe-Dgbq2O4_.js","assets/TpeDePoche-DnlPVxl1.js","assets/Tresorerie-0-jmy4Px.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-vtZr9LMz.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BPhC-K7I.js","assets/useClotureDuJour-B6EN99tH.js","assets/visios-DWC2joW9.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DyK7ENGo.js","assets/_admin-D9eexXlK.js","assets/_contrat-b7noZwue.js","assets/_piece-B9buS8lD.js","assets/_reuni-G0txzJax.js","assets/_shared-Du4X4f5x.js","assets/_signature-DXGwCEdi.js","assets/_ui-C5n3_RF8.js","assets/_ui-DArw8I-7.css"];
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
