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
const BUILD = "20261215125217";
const A_GARDER = ["./","assets/abonnements-D99vSBI-.js","assets/Abonnements-Djwyyvpn.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Em7ymBcT.js","assets/Acces-C4w5YSrx.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/adresse-de-la-caisse-pur-DWh7L08_.js","assets/AFaire-D4X5PbX-.js","assets/afaire-Q2RqcPyv.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BK-_pNCz.js","assets/agents-donnees-Bn6JEG_D.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CQnhEB-V.js","assets/AlbumDeLaTete-Bokz3vcq.js","assets/Analytics-BFd4BjBb.js","assets/App-D8nQ0s66.js","assets/Appels-N7PrjYcf.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bivdvu58.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-CiZs7NJb.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Ff5YTFju.js","assets/Aujourdhui--wcKs0fX.js","assets/Aujourdhui-Czaf1Ljr.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DbFAg6Oz.js","assets/avant-le-fauteuil-lecture-zkdkIPze.js","assets/AvantLeFauteuil-DwTUrHK1.js","assets/avis-fiches-C63ZSPhX.js","assets/avis-google-pont-B5YmjIUU.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DaSiz6O_.js","assets/BadgeEssai-DcFf8f6T.js","assets/BadgeSuggere-BnWRFZL-.js","assets/besoins-Bxj3Eytz.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BU_7x9T8.js","assets/bilan-B-bfPYR0.css","assets/bilan-CNzNykiU.js","assets/BilanMensuel-BkxaIPXR.js","assets/Branches-CZyTxGgf.js","assets/bridges-mbWs7VfX.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Bmmh3jD8.js","assets/Caisse-Bskp6LiK.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-C9hcxs-z.js","assets/caisse-du-soir-BGxruWOo.js","assets/caisse-fluide-pur-qXHDF2hC.js","assets/Caisses-Dl0AB3hY.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bvj126Uo.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-Cl1wJZYh.js","assets/Carnet-BgSPrXYk.js","assets/carte-De69Le7V.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DnjUgdxT.js","assets/CartesCadeaux-CaOq7-eS.js","assets/Catalogue-buiK8KKD.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CAvuTUHE.js","assets/CentreDeCommande-Coqj0qTs.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CF3BwxlY.js","assets/certificat-MZoAiaP5.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BwR1itNC.js","assets/ChiffreDesPrestations-CcF_hXIa.js","assets/Classement-CcZ235q-.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/classement-UJSkY6yo.js","assets/client-Bu_ak6KO.js","assets/cloture-du-jour-SJZkiFdS.js","assets/ClotureDuTiroir-CH33bIk6.js","assets/Coffre-DDj3mNaZ.js","assets/components-C5BathcM.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-MI__ccXh.js","assets/Comptes-CV-1ByGt.js","assets/compteur-des-remises-pur-DaGAXDLs.js","assets/consultation-CRW6QcWf.css","assets/consultation-Df4WNSaw.js","assets/Consultations-CK3u_TTy.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DlrhnsqA.js","assets/consultNotes-Cultc2CG.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DFtvYrC3.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-seeBquib.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-YjcxZ2lA.js","assets/currency-Cd0clE4P.js","assets/Customers-DCp9wRhj.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CMYzOqRN.js","assets/dates-DPEM3ykZ.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CyEyGO3j.js","assets/Demandes-DZek7bY9.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-dmsPoJqb.js","assets/Depenses-Ahrb_SaQ.js","assets/depenses-saisie-BMQGoj-Y.js","assets/devis-9DwfXBFK.js","assets/devis-D-h_DLBj.css","assets/devis-remis-Ciy6mVPd.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-ktcK3pWR.js","assets/diagnostics-au-trone-D_VUPNK-.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DLPcmX9t.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Dfo8RbWc.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BAJXHQOq.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DphVNR_T.js","assets/Encaissements-DX-X2QU-.js","assets/EnDirect-BIhXRnmP.js","assets/enfants-CsZTTnob.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-20UprdM9.js","assets/Engagements-DQl8jvIL.js","assets/engagements-du-mois-B6001VUI.js","assets/EntreDeuxSeances-CCffIekc.js","assets/Equilibre-BtE3h4Fy.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-Bhs-JhFn.js","assets/es-BEXGt45a.js","assets/EtoileDeLAvent-jVTctodI.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CZlcWpaF.js","assets/facture-CSoZzWSC.js","assets/Factures-DXeLFD6j.js","assets/FenetreDeLAgent-BKSKJBJ_.js","assets/FenetreDesCivilites-CGT6oxvv.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BlupDSm9.js","assets/Fil-RPN2OooH.js","assets/finances-C8x7Mn4-.css","assets/fon-BICmmyv5.js","assets/fournisseurs-EZtOYP_v.js","assets/Fournisseurs-mkzN0YrY.js","assets/foyer-D-0KPS4x.js","assets/Gerard-BGnLU5JD.js","assets/gerard-donnees-DYEzbwwc.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-ZZaEp3UD.js","assets/gestes-du-dossier-D_2v02C8.js","assets/GestesDuRendezVous-DRBNTFKg.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CWPChJ7e.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BO8jbgId.js","assets/ia-centre-CB3m6TWC.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-56g6vMNq.js","assets/index.es-C9c9ovfK.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DKGuYP1k.js","assets/jspdf.es.min-CN_glqfz.js","assets/JustePrix-CiwNWTvY.js","assets/kkiapay-D-xUNAuN.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CouOH5hO.js","assets/la-dime-pur-DmRnZP7x.js","assets/Laboratoire-D-FPlYOq.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-D3lJDqyo.js","assets/LaMargeReelle-CE-i0ZLt.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-B60VPVE-.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-C8HKNs7U.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DjEm7OSl.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CcNGWvnd.js","assets/les-paiements-DBDWdpMT.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Cjc5XtDN.js","assets/LettresAuDossier-DtfEQuJx.js","assets/LienMndPay-ghyGz4rO.js","assets/Marketing-Czx87BDD.js","assets/MarketingBranche-BKS-kfS7.js","assets/Marque-B8bWK0Qk.js","assets/MesPourboires-BDJEt5J5.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-CUVcXdMF.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-HM3Mk-iu.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-ClIB1dEI.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C5g-bmla.js","assets/objectifs-BvBct60u.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D97f4MPN.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-Du9k0G8Q.js","assets/opale-DRNms4wL.js","assets/opale-plafond-pur-D_ijtHvA.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BiEzcP3x.js","assets/PaieParMtn-BjLRcdNN.js","assets/paliers-Da8m0EaI.js","assets/Parametres-QoSF9LuE.js","assets/parcours-DbIWFiwJ.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-mbxNeZmJ.js","assets/PassageAvantLeFauteuil-CchWhCDe.js","assets/pdf-BlEc0Vxd.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CwbfuMX5.js","assets/Personnel-oBvydGzA.js","assets/photo-D4N02iGk.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Bjjg5_GQ.js","assets/Pourboires-CkhuBLz5.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DA07ihtw.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BYAejO_2.js","assets/Prets-_Z3PaedJ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-GJQqLLtA.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DvxDDyfY.js","assets/previsions-pur-Cej74oqW.js","assets/primes-de-seuil-pur-B4cc1FbJ.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-DbeUjqfn.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-yZTkXPIg.js","assets/protocoles-DED3X0pc.js","assets/purify.es-BwoZCkIS.js","assets/qr-CFV-xGtP.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C9jIkGmA.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CLaSp2VQ.js","assets/Recommandations-CHgQxTFT.js","assets/regler-BEYN3_Sm.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-BhrWbmGD.js","assets/SalonFoyer-D-GfdeBl.js","assets/sceau-CSg2tG0Q.js","assets/secretariat-admin-D9HdoXcC.js","assets/Secretariat-BenFXE3_.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-TenSHUwo.js","assets/Signatures-DWeWVSKV.js","assets/SignerUnPdf-DKnkKL9e.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BUv6awrb.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D71x5EyO.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BHwIGsLu.js","assets/Tableau-DSgOlc_C.js","assets/temps-BTFBa9yD.js","assets/Textes-DLpOzRbT.css","assets/Textes-iM7hfL2F.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DYDpPFym.js","assets/tpe-BQv3EsrJ.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BDy5WLDU.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/TpeDePoche-DnL0oars.js","assets/Tresorerie-DK14-DAh.js","assets/Tresorerie-DZETscyM.css","assets/trone-1vzHxeFr.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Dt3LnxVs.js","assets/useClotureDuJour-CbvMPHv4.js","assets/visios-DbAq52SX.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DgqKkiFz.js","assets/_admin-CcXC16Yu.js","assets/_contrat-Bvh9b6fF.js","assets/_piece-BZARyV7B.js","assets/_reuni-BYKDqEbw.js","assets/_shared-BNdt3VR8.js","assets/_signature-CBS45GnT.js","assets/_ui-DArw8I-7.css","assets/_ui-lTVIscdR.js"];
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
