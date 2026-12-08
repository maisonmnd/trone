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
const BUILD = "20261208015401";
const A_GARDER = ["./","assets/Abonnements-BFBa0NAQ.js","assets/abonnements-Cs8DWST0.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-D9ywBwuQ.js","assets/Acces-DnrE1c3h.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/afaire-BnI5P2Gb.js","assets/AFaire-Drlo9Ywj.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-Df7edtVX.js","assets/agents-donnees-BPNAE3dZ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DW5JlvoH.js","assets/AlbumDeLaTete-B3mxBf6l.js","assets/Analytics--obVcgd5.js","assets/App-DCy8Htwq.js","assets/Appels-QUg3E6sX.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DPf6BptL.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-rHsPdzgh.js","assets/Audience-dhHjiaJF.js","assets/Aujourdhui-D7YI5bhE.js","assets/Aujourdhui-DEbbkaAu.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-voQfoIQV.js","assets/avant-le-fauteuil-lecture-4YhcxPEc.js","assets/AvantLeFauteuil-DGJ8Jl1c.js","assets/avis-fiches-UlyMuyK-.js","assets/avis-google-pont-C8w4wYtE.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DD_InJRX.js","assets/BadgeEssai-DEgNxI9f.js","assets/BadgeSuggere-BKihB2YJ.js","assets/besoins-BrPPb1lc.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CFppf6zi.js","assets/bilan-B-bfPYR0.css","assets/bilan-DkEqJ0gH.js","assets/BilanMensuel-CLz2fAb3.js","assets/Branches-B79hcXoL.js","assets/bridges-Q6i032R3.js","assets/browser-BzBbrBKd.js","assets/Caisse-D0Tt_fiV.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DTb6qkAY.js","assets/caisse-du-soir-JDWpPzsj.js","assets/caisse-fluide-pur-BDxlo343.js","assets/Caisses-CrmpXu1U.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BuomXB9f.js","assets/campagnes-pur-CWN17viF.js","assets/Carnet-CttF1L7O.js","assets/carte-BTcoQ0vj.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DJHhlcPh.js","assets/CartesCadeaux-CpML-2VC.js","assets/Catalogue-Bmy1_axR.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BMpmey4s.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-9K2zhyGf.js","assets/certificat-BNZ-aigx.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CK1qHD7L.js","assets/ChiffreDesPrestations-DrHkVsh7.js","assets/classement-DiCkta-I.js","assets/Classement-DWqL9xze.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BpCd4NG8.js","assets/cloture-du-jour-3ZdK_2w1.js","assets/ClotureDuTiroir-BmE5fmRw.js","assets/Coffre-C3UAhH2G.js","assets/components-D0zvrRpp.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-0142vJEh.js","assets/Comptes-dnFfI0hw.js","assets/compteur-des-remises-pur-BR2435fo.js","assets/consultation-CRW6QcWf.css","assets/consultation-y4tRqbA_.js","assets/Consultations-DkogvJZT.js","assets/ConsultationsVisios-BHdnvOSp.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BaD8UnDg.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-x0MkvUsp.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-dh53sUt6.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CLwyuT4Q.js","assets/currency-Cd0clE4P.js","assets/Customers-B5RjVxcP.js","assets/Dashboard-BFpE1GNM.js","assets/Dashboard-BTJPE8sY.css","assets/dates-DRVaj07y.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Cs7FBdEq.js","assets/Demandes-BoIgcFvW.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-dtClSXjl.js","assets/Depenses-Drz4U9YB.js","assets/depenses-saisie-B7_NdMJH.js","assets/devis-D-h_DLBj.css","assets/devis-DD02L4lQ.js","assets/devis-remis-e5ESoI-q.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CwBshU0d.js","assets/diagnostics-au-trone-m4J-c_I0.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DWJbvb4x.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DGhCeQUW.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CZdLChvi.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BfGd-fSh.js","assets/Encaissements-CkU8jJk2.js","assets/EnDirect-B1j4vXDz.js","assets/enfants-C7hi0L7v.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DuhoK24N.js","assets/engagements-du-mois-dtg3Cm56.js","assets/Engagements-Dz9uq5is.js","assets/EntreDeuxSeances-D6P9W0dV.js","assets/es-PXCtVtwb.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-C7pH2xL2.js","assets/facture-Brumc7R9.js","assets/Factures-BzzosllV.js","assets/FenetreDeLAgent-DNHcAkRM.js","assets/FenetreDesCivilites-BcN4nf0X.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-oN92q_fB.js","assets/Fil-D-T8Bz2y.js","assets/finances-C8x7Mn4-.css","assets/fon-D6zSKBLC.js","assets/fournisseurs-CxefpkD_.js","assets/Fournisseurs-vnrzvoAb.js","assets/foyer-UhWozsLP.js","assets/gerard-donnees-I-hfaNkz.js","assets/Gerard-jehyrU9_.css","assets/Gerard-rQ9gqKWb.js","assets/gestes-conversation-BB3BVYzI.js","assets/gestes-du-dossier-C1acm3dR.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CCAz1mXV.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bgv8SXel.js","assets/ia-centre-C0tftY-G.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BjOhfJAp.js","assets/index.es-CbwYije6.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CKP0ml4y.js","assets/jspdf.es.min-DLQgbUza.js","assets/JustePrix-CszGs8bT.js","assets/kkiapay-Bo89MRhr.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DwHhEBKb.js","assets/Laboratoire-BHyn_RNK.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-C3IBsCWc.js","assets/LaMargeReelle-Ccv4CpQ6.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DrD36Yd_.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BB050DRP.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BpeppMZz.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DqKo3DRv.js","assets/les-paiements-BDQWxW0x.js","assets/LesPaiements-C3zQm_Qd.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-yQX7LpTM.js","assets/LienMndPay-CUn7dj0H.js","assets/Marketing-BojKrmzX.js","assets/MarketingBranche-Ce5Uwyfg.js","assets/Marque-C-ifZj9n.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CZ_xyF4v.js","assets/message-du-foyer-pur-DnIuZLDO.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CmVcKkXE.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-hb-gi2ae.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BFTiSG3g.js","assets/objectifs-BRieV7yv.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DXepFma5.js","assets/Occupation-DAGEyz0t.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BiMyuhsn.js","assets/opale-plafond-pur-Dv4ya7QS.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DHY0FosM.js","assets/PaieParMtn-H9IrSyeO.js","assets/paliers-DPYeitfp.js","assets/Parametres-6TnX8xyC.js","assets/parcours-CToSNV_v.js","assets/Parrainages-DdhXFERD.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DmrI2xIt.js","assets/pdf-B-XcY-cr.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BIrITwjS.js","assets/Personnel-BSatO7pj.js","assets/photo-CguvU8vM.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Cwp9bWXI.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-Dforvb2W.js","assets/Predictions-Bpm5QxVP.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BUfMX5-I.js","assets/Prets-BvECFa2k.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BG0XZS0h.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-pUd1SaNo.js","assets/Previsions-urufwX32.js","assets/primes-de-seuil-pur-CDGspWRD.js","assets/processus-pur-BQfB0v1T.js","assets/projets-Bfc5Aj36.js","assets/Projets-C2Cq-mI1.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BsGlxFhp.js","assets/purify.es-BwoZCkIS.js","assets/qr-ufFRWFTy.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DsZ7_Rc-.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DLz6DYnk.js","assets/Recommandations-BdQibvtd.js","assets/regler-D6II7Zmw.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-BjgprebC.js","assets/SalonFoyer-DYjWrOvR.js","assets/sceau-B9YH5bLE.js","assets/secretariat-admin-CgAHeE4L.js","assets/Secretariat-CMp1GLtS.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DM4kDzdJ.js","assets/Signatures-z8tpOB1H.js","assets/SignerUnPdf-rhcaCAEA.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CRC6oGke.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DbJdHI_Y.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BZ3dwf6V.js","assets/Tableau-Lpa_vRpG.js","assets/temps-CWTRPy1u.js","assets/Textes-D-TevW75.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BC1-B_Xj.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DMa-EzaV.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-DK50B0w3.js","assets/TpeDePoche-lWVfiLGJ.js","assets/Tresorerie-BFYticQc.js","assets/Tresorerie-DZETscyM.css","assets/trone-CwjkqJHd.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Cs14ajeC.js","assets/useClotureDuJour-I_JySgQY.js","assets/visios-ugB5ogFK.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CZ8jKOm0.js","assets/_admin-Q63mbsx4.js","assets/_contrat-kSVpxl24.js","assets/_piece-CEsQTkHS.js","assets/_reuni-Gi2R0VzB.js","assets/_shared-w1TlRwQY.js","assets/_signature-B6ZA3wlu.js","assets/_ui-BFzK8_x_.js","assets/_ui-BrUDlmuM.css"];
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
