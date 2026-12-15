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
const BUILD = "20261215072626";
const A_GARDER = ["./","assets/Abonnements-BmDhGbFE.js","assets/abonnements-CGzlFQ0F.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BzjH8UPG.js","assets/Acces-C8M3UONc.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/AFaire-BMDKQTOy.js","assets/afaire-DNus8h9G.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-D2hmM18T.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-NGFNOIMZ.js","assets/album-Cqgw9zmy.css","assets/album-lVF8ZkaJ.js","assets/AlbumDeLaTete-DXoGimMl.js","assets/Analytics-DqkuncyD.js","assets/App-CUx7HAcO.js","assets/Appels-CaKGqLes.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CsStzSF3.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-mTMIByxT.js","assets/Audience-IW7mrHkC.js","assets/Aujourdhui-BSsayRiZ.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-uGeyGVgF.js","assets/auth-K6CpPxRR.js","assets/avant-le-fauteuil-lecture-C5gi7_AD.js","assets/AvantLeFauteuil-Dw8CxHJq.js","assets/avis-fiches-BJkCtBwr.js","assets/avis-google-pont-Bcso40SL.js","assets/AvisGoogle-BqX3KOMl.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DsEwVgPL.js","assets/BadgeSuggere-Oehkg3L8.js","assets/besoins-xf4efhIQ.js","assets/BesoinsEtRegles-BBzyGDmK.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-BRdWrPI6.js","assets/BilanMensuel-CF8AFGrR.js","assets/Branches-BV3eEts1.js","assets/bridges-CxPINe_T.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CNxprqhp.js","assets/caisse-du-soir-CRuySs5z.js","assets/caisse-fluide-pur-SiuQug5f.js","assets/Caisse-Rqopa0Xf.js","assets/Caisses-BChq8gEO.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DGPBMV4Q.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-8sN743sb.js","assets/Carnet-DQ_DgrC6.js","assets/carte-C_rh3h9p.js","assets/carte-_W_-xBPj.css","assets/CarteModal-JR9xsScp.js","assets/CartesCadeaux-_WUpXodm.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-YGys6Mob.js","assets/CentreDeCommande-BvwW7Vtt.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-D1S4dVNF.js","assets/certificat-BPWX9h45.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CnfeOk2o.js","assets/ChiffreDesPrestations-cp2DaE3h.js","assets/Classement-BFt1Jo_9.js","assets/classement-JxbSjeiJ.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DWY4MeBb.js","assets/cloture-du-jour-DNZGi1U6.js","assets/ClotureDuTiroir-CwkBFqTI.js","assets/Coffre-W955Qr64.js","assets/components-BUItThnw.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-xBb8G-PJ.js","assets/Comptes-BtxbHO_j.js","assets/compteur-des-remises-pur-GajeYlG-.js","assets/consultation-CRW6QcWf.css","assets/consultation-D78IM88B.js","assets/Consultations-DxlP_2yl.js","assets/ConsultationsVisios-D7rOMTJL.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BV1xXzT6.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CwGd9-w1.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-_xAnSgoI.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BjxSfnle.js","assets/currency-Cd0clE4P.js","assets/Customers-BHmDGJIM.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DDJ9CsDL.js","assets/dates-B0hnf1QA.js","assets/DemanderAPerle-B3KHyeZW.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-CRZoOycj.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BTfHJMvw.js","assets/Depenses-CUlYPiJf.js","assets/depenses-saisie-d0B8ZC8V.js","assets/devis-D-h_DLBj.css","assets/devis-OywcSD77.js","assets/devis-remis-Dp_xY1iU.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BuAL8DUr.js","assets/diagnostics-au-trone-R6Zrhf9u.js","assets/Dictee-BXBa0Xtn.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-6zWmdIJf.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Cbuy8ezG.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DcpC6Rm_.js","assets/Encaissements-fVb3vOmD.js","assets/EnDirect-DgWv6ZWg.js","assets/enfants-2hZEGvS6.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Bg7FD_Xt.js","assets/Engagements-COSqnEAS.js","assets/engagements-du-mois-BrfDNa1y.js","assets/EntreDeuxSeances-BxGBj__b.js","assets/Equilibre--J8OwDTB.css","assets/equilibre-du-dirigeant-BYXfTJYJ.js","assets/Equilibre-XLOiiAUA.js","assets/es-Dh1rPqZS.js","assets/EtoileDeLAvent-BItbncW_.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-WfdpfdUW.js","assets/facture-CMf8OcE-.js","assets/Factures-DTnMi_p4.js","assets/FenetreDeLAgent-CrkSzO7R.js","assets/FenetreDesCivilites-Bzh0WVlO.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DYkv6ScX.js","assets/Fil-P1iHs-dr.js","assets/finances-C8x7Mn4-.css","assets/fon-DQCVOW5W.js","assets/Fournisseurs-CAFALGOD.js","assets/fournisseurs-CW-x6isY.js","assets/foyer-tYInvvTH.js","assets/Gerard-Bh2QRdjj.js","assets/gerard-donnees-B199CKZe.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CZBhpH7E.js","assets/gestes-du-dossier-CgD-_1vV.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BDrirenG.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-QkVhKtbE.js","assets/ia-centre-C5rp83DK.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BVFkkI4T.js","assets/index.es-D1JamOE8.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-ByZAaJ7a.js","assets/jspdf.es.min-DcAWvFWq.js","assets/JustePrix-DOLNiQrU.js","assets/kkiapay-Dui0hpUV.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B1vNKEBd.js","assets/Laboratoire-dAKFDfIf.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CSpqIHwC.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DyeAVHE6.js","assets/le-caissier-pur-DOYvzuor.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CCLpt4He.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-D_8Xm2Jw.js","assets/LePoint-BDvN0rAv.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-CFx8fx2t.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DdSnxupA.js","assets/LettresAuDossier-DwSUS0cB.js","assets/LienMndPay-TyL3yiUA.js","assets/Marketing-Dsp97JxH.js","assets/MarketingBranche-L4n_VsjT.js","assets/Marque-BmGMHFQ0.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CyYqBgPE.js","assets/message-du-foyer-pur-rI19HT-x.js","assets/MesTaches-bk0FrYtU.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DIj3u5d3.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BSDntmmE.js","assets/objectifs-6JYn__pa.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DRKeCI5r.js","assets/Occupation-CwVibk0Q.js","assets/Occupation-DN4LWQ5V.css","assets/opale-D33SGcgE.js","assets/opale-plafond-pur-CxHXOn9p.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CBQZXM7j.js","assets/PaieParMtn-CWHKb4ZI.js","assets/paliers-DHhdK2hT.js","assets/Parametres-Cpzrgt5M.js","assets/parcours-Cux5RtGg.js","assets/Parrainages-DrXt1KQx.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-9hNdVRrL.js","assets/pdf-Cf3D9_YH.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-FegTggBm.js","assets/Personnel-nYyaBvCR.js","assets/photo-BcESol54.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CTQMKdV_.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DoVfc0Lh.js","assets/Predictions-DqyInVMO.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BrU2BL5I.js","assets/Prets-BYpmKPqC.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DVHh6_YM.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-LNUVyU1c.js","assets/previsions-pur-B7EGniNm.js","assets/primes-de-seuil-pur-D-c8Te0K.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BKHswLF9.js","assets/Projets-COO7WDEE.css","assets/Projets-DzAP84Hi.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BEqeVxu8.js","assets/purify.es-BwoZCkIS.js","assets/qr-BRtMag4Q.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CsUYY4-W.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B4nCxxVK.js","assets/Recommandations-CGZ3Juie.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/regler-Y2-RIvI0.js","assets/releve-des-avis-OefYlOa0.js","assets/SalonFoyer-BewHfy52.js","assets/sceau-B3F5I5vF.js","assets/secretariat-admin-B41bQtGa.js","assets/Secretariat-Bzcixqgs.js","assets/Secretariat-Cy79Zw30.css","assets/seuils--bScRiRx.js","assets/seuils-DeJq-K_U.css","assets/Signatures-B0JWuf0M.js","assets/SignerUnPdf-DDKiTpBY.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CIjAAePP.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BlF8buKI.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-0Joj4j4x.js","assets/Tableau-vc4Mxb4S.js","assets/temps-DomtAaaO.js","assets/Textes-BZCBMdm-.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BNHMjwUB.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BKECB7Sm.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-de-poche-v-Kxr8Pc.js","assets/TpeDePoche-LxNrzRm0.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-WqUOfCDZ.js","assets/trone-Cr-mI8cV.css","assets/trone-CYfILUSd.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Cd_U7wLe.js","assets/useClotureDuJour-CNl0Tu7r.js","assets/visios-C1j2ILHE.js","assets/Vitrine-2Af2Y2w4.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-DkWhgSPV.js","assets/_contrat-CrbKllhs.js","assets/_piece-bJTRWi2A.js","assets/_reuni-Di7zACGa.js","assets/_shared-D6fNDiW9.js","assets/_signature-CjE4dZfj.js","assets/_ui-CgJeP5hm.js","assets/_ui-DArw8I-7.css"];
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
