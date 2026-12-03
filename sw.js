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
const BUILD = "20261203115705";
const A_GARDER = ["./","assets/abonnements-BnAIf-MU.js","assets/Abonnements-CsTOw2jD.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CRyofN8k.js","assets/Acces-CjQtca35.js","assets/accord-des-nouvelles-pur-3IvSMxJV.js","assets/afaire-BoFmGede.js","assets/AFaire-BOqEWUhD.js","assets/Agents-CVvdzZGG.js","assets/agents-donnees-BPbWBBIw.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-C5DRISfu.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-B0DFpFX8.js","assets/Analytics-IRGO7saO.js","assets/App-BwS_RfDE.js","assets/Appels-CDLWj02F.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-0uHQwyum.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-BQH1Nz4D.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CdUahzM5.js","assets/Aujourdhui-7EDFOVul.js","assets/Aujourdhui-CSgNrLlX.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-BWNff2W_.js","assets/avant-le-fauteuil-lecture-CtXcvG_5.js","assets/AvantLeFauteuil-B046Oro_.js","assets/avis-fiches-BvzB2HKH.js","assets/avis-google-pont-B4tsfItq.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DYs7quFF.js","assets/BadgeEssai-DrcHN-Wn.js","assets/BadgeSuggere-DILwWE-5.js","assets/besoins-Ex2wbtD7.js","assets/BesoinsEtRegles-BkA6PjHc.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-C80TAGf3.js","assets/BilanMensuel-BqDsQEtD.js","assets/Branches-DKnn05B4.js","assets/bridges-BUSttIQp.js","assets/browser-BzBbrBKd.js","assets/Caisse-CcpDgyFJ.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DKgqtn6G.js","assets/caisse-du-soir-BHLvLREo.js","assets/caisse-fluide-pur-CLsjjZi0.js","assets/Caisses-DV-2Rss2.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C-pf99RO.js","assets/campagnes-pur-B_TDSkY2.js","assets/Carnet-Cc7GI8d2.js","assets/carte-CWuuE1rR.js","assets/carte-_W_-xBPj.css","assets/CarteModal-THqGCRoW.js","assets/CartesCadeaux-Xj8N3LWR.js","assets/Catalogue-BWXZVwwH.js","assets/CentreDeCommande-CAVYz4G1.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CWv80jR7.js","assets/certificat-CQDGtUMV.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CgM2sXdn.js","assets/chiffre-du-jour-pur-BwAerOsh.js","assets/ChiffreDesPrestations-ChWeUPmG.js","assets/classement-CepEp6PP.js","assets/Classement-CkmNVox8.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-hjlLEQ8Y.js","assets/cloture-du-jour-Cxa6maOV.js","assets/ClotureDuTiroir-DY95bYN3.js","assets/Coffre-D9msr5x6.js","assets/components-BsuaKVpn.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CaEA6Hs6.js","assets/Comptes-5q4QPUVp.js","assets/compteur-des-remises-pur-D5NAqZwz.js","assets/consultation-CC-70NM-.js","assets/consultation-CRW6QcWf.css","assets/Consultations-BxZjiQ6D.js","assets/ConsultationsVisios-Cq6f4lEq.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-e-7rwdvl.js","assets/contexte-de-la-reponse-DNwPozZn.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-Yq8WfNzq.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Cb-Db9tz.js","assets/currency-Cd0clE4P.js","assets/Customers-DvzGWVpj.js","assets/Dashboard-B2H1EEEA.js","assets/Dashboard-BTJPE8sY.css","assets/dates-C5FiPCDg.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CSbHXdO-.js","assets/Demandes-D11rh6p1.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CXL59-KY.js","assets/Depenses-C8pXC2B4.js","assets/depenses-saisie-D1aPhUBL.js","assets/devis-8zJilkyY.js","assets/devis-CdIRAvZk.css","assets/devis-remis-D4mpmzqP.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CH3HOJG2.js","assets/diagnostics-au-trone-KQ2BPPiQ.js","assets/Dictee-BrmFWlYK.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-4sfoiLGf.js","assets/Discussions-Bl-VuHOn.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-ClQPPiMO.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-pBP1duWD.js","assets/Encaissements-DFP3ehdL.js","assets/EnDirect-DU2Skqtl.js","assets/enfants-ITcFzcvb.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DgDl5hM8.js","assets/engagements-du-mois-DGppRyqN.js","assets/Engagements-I60CzbDX.js","assets/EntreDeuxSeances-Vhiy9Z67.js","assets/es-D_S5nxhF.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Bio8ewTX.js","assets/facture-brSDmtx3.js","assets/Factures-D2LI7T__.js","assets/FenetreDeLAgent-CLhfEzen.js","assets/FenetreDesCivilites-C8cPpvqF.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-sfHtPLyi.js","assets/Fil-D_tfeAY3.js","assets/finances-C8x7Mn4-.css","assets/fon-DdjtWGJQ.js","assets/Fournisseurs-4VEe_vLL.js","assets/fournisseurs-BKc-Iiit.js","assets/foyer-BjSXr_qP.js","assets/gerard-donnees-CBvY4XAc.js","assets/Gerard-DrHbnqQ8.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-ncka2Sb-.js","assets/gestes-du-dossier-Bsyda4zI.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BrFb8SBj.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BhM4-NZG.js","assets/ia-centre-CH7KldYU.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-WoQx6aXu.js","assets/index.es-D0SUdb6T.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B8z2Kqvk.js","assets/jspdf.es.min-DZvagFtI.js","assets/JustePrix-BUh0hvg7.js","assets/kkiapay-D9t7ga9j.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-cU-lS4XH.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CCEEvInz.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DwzCdURm.js","assets/le-caissier-pur-DAP8lf-N.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-B2LqBWPW.js","assets/LePoint-B_HurXA0.css","assets/LePoint-NsPOOWS8.js","assets/les-paiements-DV5J1DYa.js","assets/LesPaiements-C982kvw0.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CNKPR-1Y.js","assets/LienMndPay-6c9bpEZB.js","assets/Marketing-BQ-WK6P6.js","assets/MarketingBranche-CPEo2ZAQ.js","assets/Marque-DeB6MJHb.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DzJqgak0.js","assets/message-du-foyer-pur-BDI3xUEQ.js","assets/MesTaches-BonA8Rwr.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-CJbMhr_R.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CXwuL1Zy.js","assets/objectifs-CxGfUf14.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-cng9HJZ2.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Cwex4qT-.js","assets/opale-plafond-pur-Umk7dqsl.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-du-5-rDlejlNt.js","assets/paie-par-mtn-CwYv1ICb.js","assets/PaieParMtn-CtrTnk2R.js","assets/paliers-Bc6JhQrk.js","assets/Parametres-DsLbZLpp.js","assets/parcours-DgKZq5N4.js","assets/Parrainages-C2f8ej01.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-B-L3lIxz.js","assets/pdf-DfMfkpCg.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-D0r4fBDA.js","assets/Personnel-njpI558j.js","assets/photo-gxVc23DR.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BzmVvcX2.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-VUsKJxiO.js","assets/Predictions-C6xb2MzO.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B0HlEFdC.js","assets/Prets-DkPuQbW0.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DyaN4dFb.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DkhuhHPF.js","assets/previsions-pur-DTqXpb9K.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/Projets-Da_VtuXC.js","assets/projets-DnksEYGN.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-B1kVlLuS.js","assets/purify.es-BwoZCkIS.js","assets/qr-DKawJx0G.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C4j3ixyK.js","assets/quiz-5qMPWZVi.js","assets/Rapport-7dmzv-uc.js","assets/Recommandations-B0KuPAVL.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BKq9TiPD.js","assets/regler-Xikhx6jn.js","assets/releve-des-avis-Bw0SYbt4.js","assets/SalonFoyer-QgxHN50T.js","assets/sceau-JA9y3ZiY.js","assets/secretariat-admin-CoBlssSC.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DoWWJulR.js","assets/Signatures-C4XhdfcS.js","assets/SignerUnPdf-DDrbJAjd.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Bamtjf-D.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-C9aSYP2H.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-B9ydx-xn.js","assets/Tableau-XJriS0_D.js","assets/temps-DKsY8xvY.js","assets/Textes-CiAZqdV9.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DSCRGUA0.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-de-poche-wg0OniAl.js","assets/tpe-pxt2h24N.js","assets/TpeDePoche-B8lTnEOp.js","assets/Tresorerie-Cy_gXwLn.js","assets/Tresorerie-DZETscyM.css","assets/trone-Bj8Telee.js","assets/trone-CSN2k7vr.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-CVjN9Hzh.js","assets/useClotureDuJour-mJ2BBlY-.js","assets/visios--5O2Syfc.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Cp51Y14J.js","assets/_admin-C1zMaV7a.js","assets/_contrat-D-TONiOn.js","assets/_piece-DwP5WF-u.js","assets/_reuni-Ddr3XYra.js","assets/_shared-DnoEpDe1.js","assets/_signature-Dc7MwLx_.js","assets/_ui-BrUDlmuM.css","assets/_ui-DC53ohc-.js"];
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
