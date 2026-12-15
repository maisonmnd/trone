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
const BUILD = "20261215074518";
const A_GARDER = ["./","assets/abonnements-Cak3bE2C.js","assets/Abonnements-COSVu6oo.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Byxqrmzg.js","assets/Acces-Cc5DfxVH.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/afaire-Boo6KR5B.js","assets/AFaire-CqBlcDj0.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-B1wWbpGM.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-yL6tSSW0.js","assets/album-Cqgw9zmy.css","assets/album-D1-LyuaS.js","assets/AlbumDeLaTete-CWn_2cBx.js","assets/Analytics-D9pUAIDp.js","assets/App-kK0MbtjJ.js","assets/Appels-DTXbEvdX.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DZvkk9P3.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-ScXDYjX4.js","assets/Audience-DGDtHDvD.js","assets/Aujourdhui-BcrplqV5.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-t5Q6j3DI.js","assets/auth-Cnmhu4iy.js","assets/avant-le-fauteuil-lecture-D2gUYpyq.js","assets/AvantLeFauteuil-DOkDeszs.js","assets/avis-fiches-Dgz0CWbG.js","assets/avis-google-pont-CyONch1W.js","assets/AvisGoogle-C3yvrcr_.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BugaL8RB.js","assets/BadgeSuggere-B4v5Sdfl.js","assets/besoins-xB9SVb9j.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-y3_deXfd.js","assets/bilan-B-bfPYR0.css","assets/bilan-D41pOsBS.js","assets/BilanMensuel-N3Ojfnyh.js","assets/Branches-DcLQAnrm.js","assets/bridges-D1-p5h4-.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BaGhe8bJ.js","assets/Caisse-DEAiRcfX.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CqigUnYr.js","assets/caisse-du-soir-LDJG5IQ4.js","assets/caisse-fluide-pur-DBdKwOA3.js","assets/Caisses-BtgRin7i.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DUMQTi47.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-BDVQfLEn.js","assets/Carnet-BQHGVvxa.js","assets/carte-Pq3vxbJ9.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BpDcq-40.js","assets/CartesCadeaux-Bvr6yqss.js","assets/Catalogue-CVvfYZfv.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-bMhPRUY_.js","assets/CentreDeCommande-D6G-2zqo.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-B8zKMVhB.js","assets/certificat-8g9Fngvk.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-USFBavqR.js","assets/ChiffreDesPrestations-D30ur2RW.js","assets/classement-C8V8laX1.js","assets/Classement-DnM3aKT1.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-B_oMayJF.js","assets/cloture-du-jour-D4h3SOub.js","assets/ClotureDuTiroir-BcRjh8RZ.js","assets/Coffre-D6XuafcU.js","assets/components-8MhgDWZq.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BONNj7jE.js","assets/Comptes-DY3Rc7x4.js","assets/compteur-des-remises-pur-idViSYxJ.js","assets/consultation-C-jBKUOK.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Cun-XqLD.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DzzSlwY8.js","assets/consultNotes-BcN342qH.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CYcpLHMD.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-swsMGNMo.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DBnMlFRu.js","assets/currency-Cd0clE4P.js","assets/Customers-BuIDv6-r.js","assets/Dashboard-BCFEMiT4.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CxfCLsPl.js","assets/DemanderAPerle-Bb4J2stT.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-N_hCGnDY.js","assets/DepenseEnUnePhrase-BFwJOOQh.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BaD2a9i5.js","assets/depenses-saisie-CXpGUAUW.js","assets/devis-C8AyZ-1s.js","assets/devis-D-h_DLBj.css","assets/devis-remis-eY6NCKgT.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CALRDpC5.js","assets/diagnostics-au-trone-Iu8_AoRG.js","assets/Dictee-B_JJE0y4.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CLwIiwsm.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-akRVOkBG.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BL-GQ2Vm.js","assets/Encaissements-BTkdc6kv.js","assets/EnDirect-umXvZwIG.js","assets/enfants-Dkklh---.js","assets/Engagements-BHVR5krm.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CwT9UHXL.js","assets/engagements-du-mois-Dztmbgqf.js","assets/EntreDeuxSeances-CWUjyiy4.js","assets/Equilibre--J8OwDTB.css","assets/Equilibre-CwWtgsCQ.js","assets/equilibre-du-dirigeant-BsX7XOul.js","assets/es-CPsjzK2t.js","assets/EtoileDeLAvent-eJfe2IxV.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BNtZ9y0Q.js","assets/facture-DMls0CjF.js","assets/Factures-BFoRM522.js","assets/FenetreDeLAgent-MF-zxben.js","assets/FenetreDesCivilites-Ci8GN1Bm.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-3V2HqIzG.js","assets/Fil-DW7GNtyB.js","assets/finances-C8x7Mn4-.css","assets/fon-YHob7iyd.js","assets/Fournisseurs-B7KOVy2y.js","assets/fournisseurs-BVjkCdQr.js","assets/foyer-BuXtX716.js","assets/gerard-donnees-DW2OrkEc.js","assets/Gerard-HMU0e85m.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BtltP-_a.js","assets/gestes-du-dossier-By4V7cch.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DtCyVObJ.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CjNcHf-1.js","assets/ia-centre-CQ--coCp.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DjRKTmrN.js","assets/index.es-w_HiJMIe.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BH-f2FA8.js","assets/jspdf.es.min-gGLvuZ2G.js","assets/JustePrix-C4wkMMHx.js","assets/kkiapay-D1a6sNjR.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DAj4M1tL.js","assets/Laboratoire-Vw3PkYYb.js","assets/LaJournee-bntNHlh3.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-CObLUb_T.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-AqAJ4b7F.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-C4F7saD1.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CU4sHaLB.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DgdSEInL.js","assets/les-paiements-DtyP5EqB.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DDHMvf0S.js","assets/LettresAuDossier-BJA0Pioh.js","assets/LienMndPay-BCcLtyNi.js","assets/Marketing-Bdbf1M8g.js","assets/MarketingBranche-ClZNDEY1.js","assets/Marque-DHg72f3y.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Grf9nRvQ.js","assets/message-du-foyer-pur-BM_X9Lh3.js","assets/MesTaches-BCKqx3wd.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CLOgi0OK.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Cjcc4b5d.js","assets/objectifs-B9WlfAju.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-jMUzChqD.js","assets/Occupation-Dag0q0SQ.js","assets/Occupation-DN4LWQ5V.css","assets/opale-D9EHBEMn.js","assets/opale-plafond-pur-DxkdYdnj.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DlXdUyFc.js","assets/PaieParMtn-BZp3fmJl.js","assets/paliers-DnfMTvyR.js","assets/Parametres-DI78BUQg.js","assets/parcours-DtouKXfg.js","assets/Parrainages-Fy6G06X0.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-2vrh3b-z.js","assets/pdf-BerGrU6g.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-YmY45GF6.js","assets/Personnel-DaUJ1L9w.js","assets/photo-BpEgjXm4.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D7hy63bd.js","assets/Pourboires-CSYTn78y.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CpDz907C.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Ca5iMF1Y.js","assets/Prets-BzPAmFOl.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CtTL_aEQ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-C8-3YGq7.js","assets/Previsions-_Dd0r88H.js","assets/primes-de-seuil-pur-BIhIhpDt.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-Cu7HW1xv.js","assets/Projets-CwMid8Jm.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DrpaWK59.js","assets/purify.es-BwoZCkIS.js","assets/qr-VsSJZDYP.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Cz6StUci.js","assets/quiz-5qMPWZVi.js","assets/Rapport-ARmbKp2I.js","assets/Recommandations-WvrUFBRu.js","assets/regler-D4vVWQX0.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-BeT8qDdC.js","assets/SalonFoyer-BNjLSAQt.js","assets/sceau-B2bPB46u.js","assets/secretariat-admin-CEVoHOJE.js","assets/Secretariat-BGEY34fh.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DNnylYN7.js","assets/Signatures-Ceq18Gx1.js","assets/SignerUnPdf-4qGVrbYx.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-C1R0yWU7.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-2y_RYC2b.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-B7XJ1Ngk.js","assets/Tableau-lfCLPLqz.js","assets/temps-CtZNc0LN.js","assets/Textes-DLpOzRbT.css","assets/Textes-DSzBgcqE.js","assets/tiroirs-ChvANKlb.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DaVLPjCl.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-XRupjxdL.js","assets/TpeDePoche-dBpMT9mC.js","assets/Tresorerie-BgmceiWS.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-DYVtTMTW.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-S70TWtdI.js","assets/useClotureDuJour-BBQzUrk0.js","assets/visios-B-h48wzi.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DjiwT2Ue.js","assets/_admin-B26vTIZ4.js","assets/_contrat-DNndscTv.js","assets/_piece-qdh9aLTV.js","assets/_reuni-EGFByGtd.js","assets/_shared-Cbl5rfXi.js","assets/_signature-Cz7GzFPA.js","assets/_ui-C4QVpvIG.js","assets/_ui-DArw8I-7.css"];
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
