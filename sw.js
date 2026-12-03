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
const BUILD = "20261203133724";
const A_GARDER = ["./","assets/Abonnements-1K_pBVYr.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-xJBpMiRm.js","assets/Academie-CQ2eYYPg.js","assets/Acces-DM6Yo9Lx.js","assets/accord-des-nouvelles-pur-DUrO6KFs.js","assets/afaire--_FuPfNG.js","assets/AFaire-CcbFpHYF.js","assets/agenda-pur-CJo2Jgt6.js","assets/Agents-DGTRHP_c.js","assets/agents-donnees-DEPbpw6V.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-C1K9Rr1_.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BsKq1P9k.js","assets/Analytics-f4U5EvJu.js","assets/App-CQLUTGHt.js","assets/Appels-C0h1v3a7.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DByFJ0Rz.js","assets/AtelierDesContenus-CD7C1wG8.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-aHLMdqZd.js","assets/Aujourdhui-BPGv3wlw.js","assets/Aujourdhui-CZJUg8ip.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-Cs3whkD1.js","assets/avant-le-fauteuil-lecture-CCBJ3hHp.js","assets/AvantLeFauteuil-C0uf5Ipy.js","assets/avis-fiches-D7PoZN7s.js","assets/avis-google-pont-BDXVKcC3.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-F112HIvz.js","assets/BadgeEssai-D70UE3OL.js","assets/BadgeSuggere-BzNliNgo.js","assets/besoins-DKMhupe3.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BtJCPw0S.js","assets/bilan-B-bfPYR0.css","assets/bilan-lkKLkXb0.js","assets/BilanMensuel-q1RFan-D.js","assets/Branches-ITPw3mAs.js","assets/bridges-Bntr1ylJ.js","assets/browser-BzBbrBKd.js","assets/Caisse-C2ZXbdfN.js","assets/caisse-du-jour-pur-BZ6QAhD5.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-ByOIDJ6Q.js","assets/caisse-fluide-pur-CsGHVdti.js","assets/Caisses-CpEhppcR.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C0XBRfw_.js","assets/campagnes-pur-DN4B26ig.js","assets/Carnet-kU0TxrfY.js","assets/carte-CGMWqrsp.js","assets/carte-_W_-xBPj.css","assets/CarteModal-eaMysloM.js","assets/CartesCadeaux-BPNWcKXr.js","assets/Catalogue-auIbPYWi.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BadckyKI.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-irBP5tCj.js","assets/certificat-BGV0ekMU.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CajeFmFQ.js","assets/ChiffreDesPrestations-DrdSqmWg.js","assets/Classement-CD7tcvMV.js","assets/classement-DJsjfQez.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-D19pwuyY.js","assets/cloture-du-jour-D1JgLPzX.js","assets/ClotureDuTiroir-CmY8rEuO.js","assets/Coffre-BNyKXseC.js","assets/components-BudVG-Qg.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BLinSWPv.js","assets/Comptes-19YjRRsY.js","assets/compteur-des-remises-pur-Da2ZR1XG.js","assets/consultation-CRW6QcWf.css","assets/consultation-D6wi_ZHH.js","assets/Consultations-DH7Zr8xM.js","assets/ConsultationsVisios-3Kw2c9wl.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-C6sst19k.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-DA4DhKHy.js","assets/Conversations-C4qtQ5De.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C5qxyNw2.js","assets/currency-Cd0clE4P.js","assets/Customers-EQyS0QP7.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D81YqaAU.js","assets/dates-BVqpBYbd.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-VQMfv0zL.js","assets/Demandes-Cj1C0Srp.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C3JlzoZD.js","assets/Depenses-F_k_Zgtn.js","assets/depenses-saisie-DrFF5wqY.js","assets/devis-CvF_HHHX.js","assets/devis-D-h_DLBj.css","assets/devis-remis-jSFAQptA.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DOQuZld7.js","assets/diagnostics-au-trone-B422nWgD.js","assets/Dictee-BSI5ovKk.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CylDQfMv.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/DOuEllesViennent-ZXbf9Giv.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-mmnAmL5L.js","assets/Encaissements-CJ41USgE.js","assets/EnDirect-DX6RwjSA.js","assets/enfants-Choj4W3-.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BRLeUBD2.js","assets/engagements-du-mois-Dm5AgaX5.js","assets/Engagements-qFhNly5t.js","assets/EntreDeuxSeances-UwMK9zVq.js","assets/es-BVDXeXPT.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-SPN7Wz1p.js","assets/facture-BASWotHR.js","assets/Factures-9aSOeGiW.js","assets/FenetreDeLAgent-DmFAvfOY.js","assets/FenetreDesCivilites-Dk8JVaD8.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Ce99bGhq.js","assets/Fil-C8tJrSgl.js","assets/finances-C8x7Mn4-.css","assets/fon-mI1Buayz.js","assets/fournisseurs-DOsPX4rE.js","assets/Fournisseurs-f8duS410.js","assets/foyer-BTTBIs3Z.js","assets/gerard-donnees-CuphobJB.js","assets/Gerard-Dyy8a9WI.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DD12Hjfv.js","assets/gestes-du-dossier-CGjDwNyU.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-bYrrsabh.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-oRbbvbhD.js","assets/ia-centre-C_M-9D7l.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-j9OSc4Ql.js","assets/index.es-X8OHAeA9.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DRK0uAGg.js","assets/jspdf.es.min-Ccsb8EIl.js","assets/JustePrix-tfgQTnzh.js","assets/kkiapay-Dj_o7sss.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B5l1OYc0.js","assets/Laboratoire-CLABnoSl.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DVsWDR-u.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-pWweq0xM.js","assets/le-caissier-pur-DHOyoHkM.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DvYxJMAa.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CLfNGNis.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-D0iXfgs0.js","assets/les-paiements-DZCk7Qd1.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Ca5yl63n.js","assets/LettresAuDossier-CtOol-OK.js","assets/LienMndPay-DFCYx6r9.js","assets/Marketing-D0kfQzbj.js","assets/MarketingBranche-Bpkc_fPi.js","assets/Marque-B4kbO9-D.js","assets/MesPourboires-BAFEoZTJ.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DmTX-5ZX.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DW9-fTm3.js","assets/momo-C2ZVfV9J.js","assets/MonMois-0GZIZ5AC.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Bu343pnP.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DtPJYw8i.js","assets/objectifs-du-mois-npiWQbKV.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-eea7soVe.js","assets/opale-DEYMU6UO.js","assets/opale-plafond-pur-CDD-Cx3-.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BK_Km4xU.js","assets/PaieParMtn-qTqZ3lGC.js","assets/paliers-CD4LvdAh.js","assets/Parametres-BNBaSDgY.js","assets/parcours-DgVV4BP5.js","assets/Parrainages-C-_DDMO-.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-r2EiTf2c.js","assets/pdf-BCh5a8fa.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-XXSUmHMa.js","assets/Personnel-aRTEFfi6.js","assets/photo-BaqGwuSD.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-eRsMmj8W.js","assets/Pourboires-C2PvCXG2.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BaNmU3vt.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DzVe2Y9m.js","assets/Prets-DrvGuqsk.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DBOMIpzP.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-p1p91xAX.js","assets/previsions-pur-BdaUU9vp.js","assets/primes-de-seuil-pur-Bbs62bF5.js","assets/processus-pur-BQfB0v1T.js","assets/projets-Bivyul7n.js","assets/Projets-COO7WDEE.css","assets/Projets-Dza2NftB.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Duj_e1XE.js","assets/purify.es-BwoZCkIS.js","assets/qr-CpTCscwb.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Ce4JwcLp.js","assets/quiz-5qMPWZVi.js","assets/Rapport-mMgj66mV.js","assets/Recommandations-YO6LL9lh.js","assets/regler-D6lVMcdf.css","assets/regler-DCAGVTRN.js","assets/regler-par-fedapay-pur-o5lwQYQW.js","assets/releve-des-avis-CH4A4hh2.js","assets/SalonFoyer-BKhdOmK1.js","assets/sceau-Bsvm7Stk.js","assets/secretariat-admin-Cd6T8__D.js","assets/Secretariat-CMMppeOH.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-FAGbXO33.js","assets/Signatures-DkRNcl0v.js","assets/SignerUnPdf-CqIcWJTO.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DhccxsCg.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-u3BNEYCh.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-zhQYZFvQ.js","assets/Tableau-oi8US4Ku.js","assets/temps-Ocxxx9i2.js","assets/Textes-BwAeHkbR.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-D-6C5OuF.js","assets/tpe-Cnj9g24r.css","assets/tpe-Dc3FkmNE.js","assets/tpe-de-poche-BD0ax4VU.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-tAUb44js.js","assets/Tresorerie-BuBHSdWg.js","assets/Tresorerie-DZETscyM.css","assets/trone-CSN2k7vr.css","assets/trone-FnIYutbq.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-WZOdc-4d.js","assets/useClotureDuJour-B4VMoFiB.js","assets/visios-DHA_lbSo.js","assets/Vitrine-BeqjMnAP.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-uvalU_DB.js","assets/_contrat-C8vqsXhj.js","assets/_piece-CWgKJQ97.js","assets/_reuni-CI1pThrL.js","assets/_shared-Ch4CrEoF.js","assets/_signature-Df6iBovS.js","assets/_ui-B8E5AE5f.js","assets/_ui-BrUDlmuM.css"];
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
