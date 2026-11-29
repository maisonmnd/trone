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
const BUILD = "20261129144415";
const A_GARDER = ["./","assets/abonnements-CXLMfsfk.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-hCjhv6ZT.js","assets/Academie-DWgs5BPd.js","assets/Acces-DWpx2FsO.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/afaire-QvsPLECV.js","assets/AFaire-r7o3O348.js","assets/Agents-CGCZNVbF.js","assets/agents-donnees-BUTjrYMV.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-DtMKvVDq.js","assets/App-Fmp1T5Y8.js","assets/Appels-DJx577E8.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CFn3FiXx.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-CgQ8SdOR.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-C6a7hDDH.js","assets/Aujourdhui-B3yaYG_-.js","assets/auth-CAhHgzJ4.js","assets/avant-le-fauteuil-lecture-47o1e7pT.js","assets/AvantLeFauteuil-Bc9fAB2k.js","assets/avis-fiches-6Ec3pzFq.js","assets/avis-google-pont-Tx5wBpTP.js","assets/AvisGoogle-BUdyJIH6.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-r68Nx4lq.js","assets/BadgeSuggere-hT85X59r.js","assets/besoins-DVkEkaEZ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DwlqfOlR.js","assets/bilan-B-bfPYR0.css","assets/bilan-D_2RXYfu.js","assets/BilanMensuel-C1ifeduj.js","assets/Branches-TLNDSdmI.js","assets/bridges-BS-FK9te.js","assets/Caisse-8dwjIj-q.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CwCKO6Ei.js","assets/caisse-du-soir-C_RvWqPC.js","assets/caisse-fluide-pur--LjSpej2.js","assets/Caisses-B94NomY4.js","assets/Calendrier-BQHnCZn8.js","assets/campagnes-pur-D1mkWwa8.js","assets/Carnet-9cVMufZE.js","assets/carte-DK7vR7bh.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CGetNNb6.js","assets/CartesCadeaux-BXTDHQFb.js","assets/Catalogue-D0sP8w47.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-NAhUuy02.js","assets/Cercle-D7u9Difw.js","assets/certificat-Cjbb_k0X.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BeKAWAnO.js","assets/chiffre-du-jour-pur-CeMBJq3_.js","assets/ChiffreDesPrestations-CP1nYORB.js","assets/classement-D8p8-kR9.js","assets/Classement-Dd-MpY-D.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/client-ARBTUJ0v.js","assets/cloture-du-jour-pk5iWP70.js","assets/ClotureDuTiroir-CsBRE6mv.js","assets/Coffre-WY8MK5_Y.js","assets/components-CbP3313z.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Gx3MUqjB.js","assets/Comptes-B4pXBOmG.js","assets/consultation-8ZHeGZb-.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DiE-2_mG.css","assets/Consultations-gqct9Bot.js","assets/consultNotes-B_zxCUI7.js","assets/contexte-de-la-reponse-crNAElD8.js","assets/Conversations-CpWIM0Ps.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DHgJiOuq.js","assets/currency-Cd0clE4P.js","assets/Customers-DLgckfYD.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D8aYoOr2.js","assets/dates-26MUNWvz.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Dq509H2A.js","assets/Demandes-BxEAbxdq.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-GeWjR7XY.js","assets/Depenses-DWiw5uvM.js","assets/depenses-saisie-C89lq42Q.js","assets/devis-BYdb0nqu.js","assets/devis-CdIRAvZk.css","assets/devis-remis-B9dfhbs2.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BbSC5KS7.js","assets/diagnostics-au-trone-CnmYXh5R.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D0GET_ws.js","assets/dictee-pur-M9RfFBVT.js","assets/Discussions-BZ-_SiQv.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-FOp0dZL2.js","assets/Encaissements-BS8kRo5L.js","assets/EnDirect-DZJhdwHj.js","assets/enfants-B6lY31e6.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DZCCKvVl.js","assets/Engagements-i1IWuXew.js","assets/EntreDeuxSeances-BjMg9gcN.js","assets/es-CxTPGHNZ.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-9y8mbKvC.js","assets/facture-Dgjw3nAT.js","assets/Factures-CU4r0Fm0.js","assets/FenetreDeLAgent-CzD4NZeH.js","assets/FenetreDesCivilites-BX2mmqAT.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Cd2qqx3W.js","assets/Fil-BxHgTvfq.js","assets/finances-C8x7Mn4-.css","assets/fon-DL6tGrAy.js","assets/Fournisseurs-BB3iw9yK.js","assets/fournisseurs-CCry8-dZ.js","assets/foyer-fwr1DIGP.js","assets/Gerard-CUSt_50T.js","assets/gerard-donnees-O5yi_HJn.js","assets/Gerard-lGKehvgG.css","assets/gestes-conversation-BU5MHAkt.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-2hHxehFe.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CO88jAbX.js","assets/ia-centre-MCGmoln_.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-2ROD4zXh.js","assets/index.es-CeE2gaYs.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D9gBCRD1.js","assets/jspdf.es.min-CBVsYg_N.js","assets/JustePrix-C5YCnWcs.js","assets/kkiapay-DUlmj4ux.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-CPanCtB5.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DJHhfYYE.js","assets/le-caissier-pur-B7B5dBGH.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-bd9XfMW9.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-BFeWkuFX.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-C2IyOcNy.js","assets/LienMndPay-BtShD-bd.js","assets/Marketing-fHVLqQwc.js","assets/MarketingBranche-DRae2VcL.js","assets/Marque-Cq9rgPpW.js","assets/MesPourboires-4l_YAPWH.js","assets/MesPourboires-CENjelyb.css","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CudAM6Y9.js","assets/momo-C2ZVfV9J.js","assets/MonMois-D3VWaDQp.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-GwxBZoW0.js","assets/objectifs-D1eFPRmy.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/opale-Dahzk72k.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-CghO8_XC.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-BCT1oyIY.js","assets/PaieParMtn-BkSVU9Uo.js","assets/paliers-DYCFnX3b.js","assets/Parametres-B1166GP0.js","assets/parcours-ioCtbcWI.js","assets/Parrainages-D7ggdBDm.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BcRs5lZo.js","assets/pdf-CLUvozVr.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-D6Lew6RX.js","assets/Personnel-ZVupAnL-.js","assets/photo-C4K-C7-D.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DEZVZ_T_.js","assets/Pourboires-Dgkh60hv.js","assets/Predictions-HFe9pShc.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-q33UcQMy.js","assets/Prets-CBvL8yvT.js","assets/PrevisionDuMois-BoWJ2ADQ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BQCZ3yuF.js","assets/previsions-pur-NsBzwyLH.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-COO7WDEE.css","assets/projets-CYEQPi_J.js","assets/Projets-DFFxC9oD.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-Coy968Xi.js","assets/purify.es-BwoZCkIS.js","assets/qr-B42YgZbM.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-aYApLK4a.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DevLtegu.js","assets/Recommandations-CCqkULdU.js","assets/regler-BBFy7uXh.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-D1CoQdpf.js","assets/SalonFoyer-Bfn_skyY.js","assets/sceau-zj5Ef3iv.js","assets/secretariat-admin-DLzCNFAg.js","assets/Secretariat-ClCEqsxJ.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-Tz3fYReZ.js","assets/SignerUnPdf-DMdUV-0A.js","assets/Synthese-Broc7KeE.js","assets/SyntheseGraphes-CZ1L_uVX.js","assets/systeme-TPy-pF7j.css","assets/Tableau-DH4LTqAm.js","assets/temps-E6-yeNw3.js","assets/Textes-B87BkdLJ.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DP01eikm.js","assets/tpe-ClL2XUVs.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-BgZwGObs.js","assets/trone-B79HhPip.js","assets/trone-C-IQzPXk.css","assets/useAudiences-BgBwEDJH.js","assets/useClotureDuJour-B9H8_cRW.js","assets/visios-DPwmdDzY.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C6fgi7EV.js","assets/_admin-Cc32umD4.js","assets/_contrat-BjKGPi3y.js","assets/_reuni-BDhwmo9r.js","assets/_shared-COLmoWc8.js","assets/_signature-Dhn5XVa2.js","assets/_ui-BrUDlmuM.css","assets/_ui-DSmk42JF.js"];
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
