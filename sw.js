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
const BUILD = "20261203145006";
const A_GARDER = ["./","assets/abonnements-BAlRWSM1.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-M9rgalJU.js","assets/Academie-BLhVzpMz.js","assets/Acces-Cx2abOiM.js","assets/accord-des-nouvelles-pur-DUrO6KFs.js","assets/AFaire-BKysVgcP.js","assets/afaire-DPwiCzJ1.js","assets/agenda-pur-CJo2Jgt6.js","assets/agents-donnees-CF3wAe-A.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-qoax8dzw.js","assets/album-Cqgw9zmy.css","assets/album-DX3HTb6_.js","assets/AlbumDeLaTete-okdY9UDD.js","assets/Analytics-CDNpUFVp.js","assets/App-oCkH9Or9.js","assets/Appels-B5wtO4Hn.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C5UpvvFz.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-BUOeOpgC.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Cmlj2612.js","assets/Aujourdhui-D-vG4Mgc.css","assets/Aujourdhui-DqWj4eQi.js","assets/Aujourdhui-g5fHLZQD.js","assets/auth-B1kLr1S0.js","assets/avant-le-fauteuil-lecture-CcZoVGs1.js","assets/AvantLeFauteuil-DJpBBM7y.js","assets/avis-fiches-CW7Rg63L.js","assets/avis-google-pont-CNf7Z8W8.js","assets/AvisGoogle-Cm5PbfYN.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BaOJ90NS.js","assets/BadgeSuggere-uNNjaXTT.js","assets/besoins-miG50F8-.js","assets/BesoinsEtRegles-B5NX7G43.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CfyZdIZF.js","assets/BilanMensuel-BNWOgncU.js","assets/Branches-2eNWIcG0.js","assets/bridges-eKnDIVDP.js","assets/browser-BzBbrBKd.js","assets/Caisse-Dio7dujz.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CZk7kcV_.js","assets/caisse-du-soir--uFVYgq0.js","assets/caisse-fluide-pur-aE3f5o9U.js","assets/Caisses-CxUFxquL.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-w2_OYZrP.js","assets/campagnes-pur-BWt6z211.js","assets/Carnet-m_mqJsRh.js","assets/carte-D4Ev4Dvt.js","assets/carte-_W_-xBPj.css","assets/CarteModal-5ohBfkVU.js","assets/CartesCadeaux-Dr4Cz4hn.js","assets/Catalogue-C3Bu1jYI.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BNGkPJKN.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DZnTfFZY.js","assets/certificat-Cm6a5wrR.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BEY4DPlk.js","assets/ChiffreDesPrestations-B7Et1Wd6.js","assets/Classement-BmmzyasZ.js","assets/classement-DqIY_cx4.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-D84yFX7C.js","assets/cloture-du-jour-Dp6blRxc.js","assets/ClotureDuTiroir-DKoTXN76.js","assets/Coffre-C7ghZ8Jw.js","assets/components-CqPuOlkJ.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DbA-01nn.js","assets/Comptes-Bes78Gth.js","assets/compteur-des-remises-pur-BemafpEC.js","assets/consultation-CRW6QcWf.css","assets/consultation-g6_cjmce.js","assets/Consultations-DhkyJhVn.js","assets/ConsultationsVisios-CqdvTP8A.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Dk9lBtCO.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-OlahiEo1.js","assets/Conversations-CesaK3Cx.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bp_E-PMm.js","assets/currency-Cd0clE4P.js","assets/Customers-BEMj6VCo.js","assets/Dashboard-2EomnhQg.js","assets/Dashboard-BTJPE8sY.css","assets/dates-vAD1B4Bo.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DWIx1GjP.js","assets/Demandes-CFslqCi3.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DDvOZj-2.js","assets/Depenses-C3nJLKTp.js","assets/depenses-saisie-B3aGadUs.js","assets/devis-BLvrClvU.js","assets/devis-D-h_DLBj.css","assets/devis-remis-5vB8RNBo.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-dqwrV1XC.js","assets/diagnostics-au-trone-DfTJH68C.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Ckn6VZU4.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CHVZ4vtR.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-hOnEwv9H.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DV9AX6ma.js","assets/Encaissements-CeLwpj43.js","assets/EnDirect-aGWIoAzJ.js","assets/enfants-CVAlyk7p.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B7KNZPn8.js","assets/engagements-du-mois-BiEmBtar.js","assets/Engagements-xaPSmG_8.js","assets/EntreDeuxSeances-qF3STGC8.js","assets/es-Hk_itCK8.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Be2hO_J3.js","assets/facture-DipKYXLq.js","assets/Factures-DbA6WoJv.js","assets/FenetreDeLAgent-j7z3faIv.js","assets/FenetreDesCivilites-DcEh7M4H.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BU6LuERU.js","assets/Fil-BknWBvZf.js","assets/finances-C8x7Mn4-.css","assets/fon-DWmcHNAw.js","assets/Fournisseurs-B4AimccN.js","assets/fournisseurs-bWjWUFNf.js","assets/foyer-3oYOUzBr.js","assets/gerard-donnees-DS7hA4Cr.js","assets/Gerard-Jb2roa0c.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-CbItgsKC.js","assets/gestes-du-dossier-C5bOgFqE.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-bmfeiTRX.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-SZo4qokr.js","assets/ia-centre-C0IutNEI.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bv1lKQnt.js","assets/index.es-BuahHkbv.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DrqAX-eP.js","assets/jspdf.es.min-BtLS2atP.js","assets/JustePrix-BOQTatgW.js","assets/kkiapay-C0hY7qcz.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CQouUDVK.js","assets/Laboratoire-DRBBI_bQ.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-ByqVYHR9.js","assets/LaMargeReelle-BHZ71toW.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-D5HXrm6q.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-_Bo-e3I-.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DBwLN131.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BZWy7a0h.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-LykIZVGs.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Dos_0c_r.js","assets/LettresAuDossier-DkNmGtNd.js","assets/LienMndPay-XzrNLYo3.js","assets/Marketing-Bu8exuJc.js","assets/MarketingBranche-B00juAKe.js","assets/Marque-CsM-fBJC.js","assets/MesPourboires-C53Kv1kr.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-C5453i3W.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DPsUGNqW.js","assets/momo-C2ZVfV9J.js","assets/MonMois-B678eHpN.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CpK_92vT.js","assets/objectifs-CJ2zl_8r.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CIe355WV.js","assets/Occupation-CDnh5WGo.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BgttJ9WI.js","assets/opale-plafond-pur-DzsSQ5WY.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CF-omtEn.js","assets/PaieParMtn-6iHtuF3H.js","assets/paliers-C7H531aF.js","assets/Parametres-BqKvfqyT.js","assets/parcours-SSLIIK1I.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-On6NHvBh.js","assets/PassageAvantLeFauteuil-DnC7K3Al.js","assets/pdf-D1gXG4G4.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Bw5FE1NX.js","assets/Personnel-SaXRAmPD.js","assets/photo-JuFxXPKh.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BEicP2x_.js","assets/Pourboires-CaqcZCpl.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-eQQ8JKXM.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DRjszsR9.js","assets/Prets-DKySnPvK.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BZhZAd7h.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-C8WANH2I.js","assets/previsions-pur-ebfdCrQQ.js","assets/primes-de-seuil-pur-BZwel0Wa.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-DG_FMSeN.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-uPQru_M-.js","assets/protocoles-Bdii1IDb.js","assets/purify.es-BwoZCkIS.js","assets/qr-BeWAA6bw.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DxQisCZq.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DdPf82fD.js","assets/Recommandations-BhRvvyme.js","assets/regler-BDDoB3q2.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-o5lwQYQW.js","assets/releve-des-avis-7IRBCuX4.js","assets/SalonFoyer-Dc7rSESg.js","assets/sceau-6StXMuoN.js","assets/secretariat-admin-COTJUIrL.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-SFFLjGvz.js","assets/seuils-DeJq-K_U.css","assets/seuils-DW1N9HKS.js","assets/Signatures-C6pqPK9c.js","assets/SignerUnPdf-D60jWUvA.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DJdAxJbW.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BVBZueTR.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BDhrFFuW.js","assets/tableau-de-bord-donnees-BGU15-Ws.js","assets/temps-C42kSOqk.js","assets/Textes-C2mIcy_6.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DXdLJXr-.js","assets/tpe-CispwNsl.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BM6jiqJK.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-C4AiZnhz.js","assets/Tresorerie-Cp1gv9Sq.js","assets/Tresorerie-DZETscyM.css","assets/trone-BwyKJAy-.js","assets/trone-CSN2k7vr.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-B9SCTg33.js","assets/useClotureDuJour-CS5LR32h.js","assets/visios-DTY4X26J.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CiXlS3ja.js","assets/_admin-BBbstNWn.js","assets/_contrat-BhoLzr9Q.js","assets/_piece-BDi-Xaj_.js","assets/_reuni-QfIkuz10.js","assets/_shared-CmexLMG_.js","assets/_signature-y_2Pi5zZ.js","assets/_ui-BFy9PmJE.js","assets/_ui-BrUDlmuM.css"];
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
