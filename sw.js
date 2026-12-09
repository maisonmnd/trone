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
const BUILD = "20261209072255";
const A_GARDER = ["./","assets/abonnements-Cu_PLxCm.js","assets/Abonnements-Dl-ekwx9.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BDFPopXI.js","assets/Acces-BBbG7y1Q.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/AFaire-BC6-K5_-.js","assets/afaire-wQ9BjP6l.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-BQ_Cabha.js","assets/Agents-Dr_fHnlJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BHDn6tyv.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DEn2XsK-.js","assets/Analytics-CAMU41j_.js","assets/App-Dg92ALsL.js","assets/Appels-POprcD1q.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bzrg5sBf.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-e-RnwBe7.js","assets/Audience-CqcDyCOW.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-itUTA2OQ.js","assets/Aujourdhui-PwVylWtV.js","assets/auth-DJb6q07S.js","assets/avant-le-fauteuil-lecture-BBr6-6Sb.js","assets/AvantLeFauteuil-CWAeD53x.js","assets/avis-fiches-C8ME4XZZ.js","assets/avis-google-pont-DZhqbLVX.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-vvlSGNRc.js","assets/BadgeEssai-B0XAtNHl.js","assets/BadgeSuggere-CSoKyq41.js","assets/besoins-CAjAl2b_.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D5wDBovy.js","assets/bilan-B-bfPYR0.css","assets/bilan-BwaLEZlZ.js","assets/BilanMensuel-BfszpL0Y.js","assets/Branches-CzbpmIId.js","assets/bridges-CncmLSZQ.js","assets/browser-BzBbrBKd.js","assets/Caisse-CeM8__lt.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CJovHX2B.js","assets/caisse-du-soir-pbl2zuI5.js","assets/caisse-fluide-pur-DWD8LGnq.js","assets/Caisses-_LIIFgZS.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-jIf8dxj5.js","assets/campagnes-pur-DhtBdcgo.js","assets/Carnet-BF7TxEud.js","assets/carte-F-IWlQkC.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DatiQliD.js","assets/CartesCadeaux-BWV5ayk1.js","assets/Catalogue-BmfHL41t.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BVtxucyO.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DiSJAuJl.js","assets/certificat-DePXsRk3.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Bw9OpiiL.js","assets/ChiffreDesPrestations-Xdk6jxT8.js","assets/classement-D7qqqVS7.js","assets/Classement-DrHio-R1.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-DVETEIA6.js","assets/cloture-du-jour-LsfBiy6C.js","assets/ClotureDuTiroir-CRfCU7Pi.js","assets/Coffre-Dw9iTqW6.js","assets/components-BA-Z6WCE.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BqzCrJzW.js","assets/Comptes-B-T9B99t.js","assets/compteur-des-remises-pur-D7OLujgI.js","assets/consultation-BZGLAUdg.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CFXmlueZ.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-WHrXrBLH.js","assets/consultNotes-dR7NdtCL.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-ywEU-KvP.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-qXLFgrsd.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bgbjd9sJ.js","assets/currency-Cd0clE4P.js","assets/Customers-Bu1_lG0Q.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CCp0JXel.js","assets/dates-D64iNP0n.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DLYrGc0i.js","assets/Demandes-BtdFCsYz.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BV4rFM12.js","assets/Depenses-CnGu4U_0.js","assets/depenses-saisie-CoRqP5k4.js","assets/devis-BL13ZyDn.js","assets/devis-D-h_DLBj.css","assets/devis-remis-BeV0hLGp.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-JAQCTAny.js","assets/diagnostics-au-trone-BDggKr3n.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Dictee-TSfriZbl.js","assets/Discussions-B4zAi0PD.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BPJlkY-g.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CRLFeKCp.js","assets/Encaissements-D6NUAX78.js","assets/EnDirect-CNG0VR_R.js","assets/enfants-BBta4O1R.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BCZTne_y.js","assets/Engagements-DfwkAB-C.js","assets/engagements-du-mois-CGo34CEA.js","assets/EntreDeuxSeances-Dpdo307G.js","assets/es-CYS66Df_.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CLo4CU8r.js","assets/facture-DsqPW4d6.js","assets/Factures-C3zupOfp.js","assets/FenetreDeLAgent-iD_v5mit.js","assets/FenetreDesCivilites-DC2YMhx4.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DEvtonja.js","assets/Fil-nhaTUugE.js","assets/finances-C8x7Mn4-.css","assets/fon-CmQTcQqC.js","assets/Fournisseurs-CjR_wZGG.js","assets/fournisseurs-DhFhCJ_b.js","assets/foyer-Bt6hnHIL.js","assets/Gerard-COUvs1eo.js","assets/gerard-donnees-XMWy51QP.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DfdhgV4z.js","assets/gestes-du-dossier-DzfmCaSL.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Dvz5OrF7.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-XlQtyR9H.js","assets/ia-centre-BqvalK4s.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Cm0qmGk3.js","assets/index.es-B2RG7bHl.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DG8wVo25.js","assets/jspdf.es.min-DNVZtu3O.js","assets/JustePrix-Dta-7uVU.js","assets/kkiapay-CKrH7lhO.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CYUuii3V.js","assets/Laboratoire-eb7wQKW-.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CCUZLdy3.js","assets/LaMargeReelle-D7gYwsjd.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BVXPJhvD.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DURvuyx1.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-pF-aTxl_.js","assets/LePoint-B_HurXA0.css","assets/LePoint-CBW74snF.js","assets/les-paiements-AmdbSbXW.js","assets/LesPaiements-c7seI_Jm.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-BLIRvV25.js","assets/LienMndPay-D1k6Y3ty.js","assets/Marketing-BcRuynCV.js","assets/MarketingBranche-wxNvOuwO.js","assets/Marque-CpE6whux.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DdCXJ1zF.js","assets/message-du-foyer-pur-40fQVG5Z.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-QviubtkU.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CiRnrAm1.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C5JtS4lF.js","assets/objectifs-B6Zx57nI.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Doky71jK.js","assets/Occupation-DDnTbqHn.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DqDeAXRh.js","assets/opale-plafond-pur-CoU9dBsR.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CoXSOudf.js","assets/PaieParMtn-CWKzRxDq.js","assets/paliers-C6zDC21o.js","assets/Parametres-Rb58iX44.js","assets/parcours-DUDv0FiE.js","assets/Parrainages-CaDCrxHF.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DAOV2mcE.js","assets/pdf-ir9dxyf6.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CAPToWgT.js","assets/Personnel-C3yGcnK6.js","assets/photo-tPpbIsge.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CHjFBnDC.js","assets/Pourboires-BCFQ6TL4.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C6izMca9.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-gi0pEHJ6.js","assets/Prets-B-G8kPWs.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BJnwpNh0.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DoElTaPY.js","assets/previsions-pur-CZyCn9xf.js","assets/primes-de-seuil-pur-CPR77aWZ.js","assets/processus-pur-BQfB0v1T.js","assets/projets-CLw4sTl7.js","assets/Projets-COO7WDEE.css","assets/Projets-P6ceCPOo.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Dkcm2yyi.js","assets/purify.es-BwoZCkIS.js","assets/qr-Bxd_JOSP.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BO6RMSVc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BX7Dkoj9.js","assets/Recommandations-BRcFKRSk.js","assets/regler-CzeK1bDk.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-BVpwlWh1.js","assets/SalonFoyer-CfTWM37D.js","assets/sceau-B47XLIw5.js","assets/secretariat-admin-D8knoL6u.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-P08lG3So.js","assets/seuils-Bm9RWS9G.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DywdmbWZ.js","assets/SignerUnPdf-BCYk8xqX.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-OrS7bt1Y.js","assets/SyntheseGraphes-FR1O0Bth.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-Dc9gDt_7.js","assets/Tableau-Di_btlYw.js","assets/temps-Bkcjegpf.js","assets/Textes-8Wra4inn.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-Cf2DFx4a.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BAptLY0q.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DK_QkPG0.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DIwdO4Nj.js","assets/Tresorerie-BL13NpEq.js","assets/Tresorerie-DZETscyM.css","assets/trone-C9q3iffA.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BIqFVQlY.js","assets/useClotureDuJour-L0mSHHDk.js","assets/visios-K1JC2tCW.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-N2siv50g.js","assets/_admin-DfTAu1U1.js","assets/_contrat-j6vMWy50.js","assets/_piece-DvhxiZfa.js","assets/_reuni-CQH4iyk9.js","assets/_shared-Che3Kpr3.js","assets/_signature-D7cR5cOS.js","assets/_ui-BrUDlmuM.css","assets/_ui-DitSSvyY.js"];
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
