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
const BUILD = "20261209084653";
const A_GARDER = ["./","assets/Abonnements-Bo7GcXAd.js","assets/abonnements-DTRijpgv.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DOoL68vS.js","assets/Acces-PTcvA5jC.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/afaire-DnFAD95T.js","assets/AFaire-DqT3a91W.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-BM3KO8e7.js","assets/agents-donnees-CgWKdKux.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DKZja-iM.js","assets/AlbumDeLaTete-Cn6lKmbu.js","assets/Analytics-COKBy9ja.js","assets/App-BP_iIf3Y.js","assets/Appels-CZqINAe-.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BBl99-Jc.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-KbhIDVEN.js","assets/Audience-8isoOvCy.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-IdUDDiRj.js","assets/Aujourdhui-qIAbdeOq.js","assets/auth-_qRnCKZP.js","assets/avant-le-fauteuil-lecture-Dg1CCOx9.js","assets/AvantLeFauteuil-BLHLh8xt.js","assets/avis-fiches-DSDJaG-T.js","assets/avis-google-pont-DtPna9Xz.js","assets/AvisGoogle--qD2BcK6.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-PlSEc3_c.js","assets/BadgeSuggere-B2pjBox4.js","assets/besoins-Ce8q88l6.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DiIjCmGO.js","assets/bilan-B-bfPYR0.css","assets/bilan-BoBFoJV4.js","assets/BilanMensuel-EVcQWYvy.js","assets/Branches-DareNW7M.js","assets/bridges-CSS-OAOY.js","assets/browser-BzBbrBKd.js","assets/Caisse-B9xBkdVV.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-x5IzVPsg.js","assets/caisse-du-soir-DZ9iXUGD.js","assets/caisse-fluide-pur-BXpjZS6B.js","assets/Caisses-DieocWi-.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-sl6VJBDS.js","assets/campagnes-pur-sbY--38m.js","assets/Carnet-BuiNx5nm.js","assets/carte-CAGfuMeK.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CXwf9DST.js","assets/CartesCadeaux-D9Ka9xfN.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-q4oi1wH8.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-Dz8RrDvM.js","assets/Cercle-BWO_BIUR.js","assets/certificat-CLH2pw2Q.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DGF5pLnM.js","assets/ChiffreDesPrestations-CpCCVLH-.js","assets/classement-Dh_EmXW-.js","assets/Classement-GQFqzbHX.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CfL2t3fX.js","assets/cloture-du-jour-CcfjeJGi.js","assets/ClotureDuTiroir-D4MNsCBD.js","assets/Coffre-CqaF__QW.js","assets/components-BOMXK1FX.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DY63km90.js","assets/Comptes-8gsq4_n6.js","assets/compteur-des-remises-pur-u_aHIjFZ.js","assets/consultation-Ba0DKZdS.js","assets/consultation-CRW6QcWf.css","assets/Consultations-MQQzaOr3.js","assets/ConsultationsVisios-AG3sXvSS.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Cv7gVC2Z.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-aPiERmbe.js","assets/Conversations-BYs3EZV3.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B9wI0HjU.js","assets/currency-Cd0clE4P.js","assets/Customers-B9K09vDV.js","assets/Dashboard-BHQGm53W.js","assets/Dashboard-BTJPE8sY.css","assets/dates-B1ADcBBV.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BowN9R09.js","assets/Demandes-HaHkVpQC.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CaC14eBU.js","assets/Depenses-rpRYElYG.js","assets/depenses-saisie-CHrVKF0o.js","assets/devis-CKwVkdMx.js","assets/devis-D-h_DLBj.css","assets/devis-remis-CszWRkiB.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-zMuX6dTw.js","assets/diagnostics-au-trone-VQnvoHhq.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DUNHlPzq.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BUcHZNEd.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DdR24ztW.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DIuopPmT.js","assets/Encaissements-DOXpzBjn.js","assets/EnDirect-V0tDpCrM.js","assets/enfants-DTnr2EzH.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DQkzfbAn.js","assets/engagements-du-mois-CxunTkft.js","assets/Engagements-NkFeoZo6.js","assets/EntreDeuxSeances-C-V_ssyE.js","assets/es-xzB_VqQx.js","assets/EtoileDeLAvent-B6rZKBwJ.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CaoLI9aO.js","assets/facture-DJZH10_S.js","assets/Factures-DnI-MhPY.js","assets/FenetreDeLAgent-CXDcwbxm.js","assets/FenetreDesCivilites-DKfoJZjB.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BO6VhCCH.js","assets/Fil-CCZw-45G.js","assets/finances-C8x7Mn4-.css","assets/fon-Bsu1rMqX.js","assets/Fournisseurs-B1MEZekQ.js","assets/fournisseurs-VFadX-Oq.js","assets/foyer-GCAb0m4U.js","assets/Gerard-Btq7gDZs.js","assets/gerard-donnees-BkR2OM6V.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C23s2vtg.js","assets/gestes-du-dossier-DsTOIPlX.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-l8pKXron.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-zs7HWjGS.js","assets/ia-centre-CmsltzRw.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CDHehSK7.js","assets/index.es-DAvw_Fbo.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B-ww5eUF.js","assets/jspdf.es.min-EtnfHf0a.js","assets/JustePrix-Db1IlUFT.js","assets/kkiapay-Bi_8ZYJj.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CpDdkhXF.js","assets/Laboratoire-DRcp-Wpn.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DpccCxiI.js","assets/LaMargeReelle-CQlGGvV5.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BC0Kef0i.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-Byyu3K4f.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-gfMf9yPU.js","assets/LePoint-B_HurXA0.css","assets/LePoint-D0x5c7A1.js","assets/les-paiements-pJiXKtV1.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CyZU511o.js","assets/LettresAuDossier-nDTvNTZm.js","assets/LienMndPay-DpDVv8cv.js","assets/Marketing-6ZoaeOD3.js","assets/MarketingBranche-BfMk2qTN.js","assets/Marque-DGw2jHr1.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DpztODy-.js","assets/message-du-foyer-pur-C8UPQ7mK.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-D7cWBMYm.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-C5wnSZdq.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DfzK6SjW.js","assets/objectifs-BRqxrFur.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Cx1MrQPT.js","assets/Occupation-B7J8Waha.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Ctl_jJN_.js","assets/opale-plafond-pur-BByHTiUw.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Dwe_Xu_A.js","assets/PaieParMtn-D5yzzYO6.js","assets/paliers-DANPXJCL.js","assets/Parametres-C9b5RemM.js","assets/parcours-tb_ALn-O.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-HA3c7V-I.js","assets/PassageAvantLeFauteuil-ChuWoTuA.js","assets/pdf-E4cGEiMN.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BhQ2k4Xq.js","assets/Personnel-Bi6vffYZ.js","assets/photo-DuwRDjCo.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CthnDlE9.js","assets/Pourboires-CLoJs93o.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CbIcxoL8.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires--l1x-oV-.js","assets/Prets-BGFhyzZI.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-ERp841_i.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BK2s3owh.js","assets/previsions-pur-DgVxrN-1.js","assets/primes-de-seuil-pur-pLnfdvcb.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BiPDwII7.js","assets/Projets-BmF33C-C.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CaDwimbf.js","assets/purify.es-BwoZCkIS.js","assets/qr-UisCcVxv.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CAuoApCr.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Bw21ONGv.js","assets/Recommandations-DPEdmIL0.js","assets/regler-CFygRTVP.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-BHxSO0gg.js","assets/SalonFoyer-D8yuzljF.js","assets/sceau-BFIaorcq.js","assets/secretariat-admin-CWraWILK.js","assets/Secretariat-C8Vrx4f8.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CbMCvF1l.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DSSlSqi3.js","assets/SignerUnPdf-DAvjh5Fm.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D5xdyF5U.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BrQtB1MF.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BLEQMU5g.js","assets/tableau-de-bord-donnees-4sasJ5Fk.js","assets/temps-9hq2QtXT.js","assets/Textes-CHOpEBNU.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-C9hPYrr4.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cfgb8Lg_.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BjvB84N2.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-BMDLsxej.js","assets/Tresorerie-DX3UaqFL.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cf9QxSu8.js","assets/trone-DBFqutNV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BA6KrCaZ.js","assets/useClotureDuJour-mv1Lvpx_.js","assets/visios-LsKzlPBc.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-pC2hYG1z.js","assets/_admin-Dg8oEWfW.js","assets/_contrat-DwTGCkGn.js","assets/_piece-CTbhIWNV.js","assets/_reuni-BqTHaJ-S.js","assets/_shared-DHSwmmjV.js","assets/_signature-CoFR-Hys.js","assets/_ui-BrUDlmuM.css","assets/_ui-DqFX2YLi.js"];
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
