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
const BUILD = "20261210104201";
const A_GARDER = ["./","assets/Abonnements-B8eS6bj1.js","assets/abonnements-DF7ROYRI.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-WbWiwJjK.js","assets/Acces-D33Ikxqw.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/afaire-CopTIwJN.js","assets/AFaire-Ddq95GN0.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-DRxDIUjB.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-UCw8hXXp.js","assets/album-Cqgw9zmy.css","assets/album-DqHsVOJK.js","assets/AlbumDeLaTete-luaDXe0k.js","assets/Analytics-BZ9OZqNj.js","assets/App-BCKhGOd4.js","assets/Appels-9MeN4mCT.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CbDe2Gt7.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-ZBP7toYn.js","assets/Audience-CavJiitU.js","assets/Aujourdhui-BeaSkWrI.js","assets/Aujourdhui-DN9QOk5T.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-7Nj_6wXI.js","assets/avant-le-fauteuil-lecture-DNcRnWAe.js","assets/AvantLeFauteuil-Cq7HFa_x.js","assets/avis-fiches-BjtpFc-J.js","assets/avis-google-pont-0MbQBlJJ.js","assets/AvisGoogle-B1jxjpto.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-COZMm8tm.js","assets/BadgeSuggere-Bd0HVpt1.js","assets/besoins-BaoRQHsa.js","assets/BesoinsEtRegles-B8rOXl3R.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-BCd8rqHQ.js","assets/BilanMensuel-Dp8BHlj5.js","assets/Branches-CTw4Htrh.js","assets/bridges-CQTwAAEr.js","assets/browser-BzBbrBKd.js","assets/Caisse-DfvT-2D-.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DgCLzja1.js","assets/caisse-du-soir-DPiGmRBe.js","assets/caisse-fluide-pur-6IMG1ahZ.js","assets/Caisses-BWdr7mrP.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CTLwJs24.js","assets/campagnes-pur-CCciQieO.js","assets/Carnet-C3emn3N4.js","assets/carte-CgvJWgxP.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Noa1QYZ3.js","assets/CartesCadeaux-BqyPWVp8.js","assets/Catalogue-DpUqCnAF.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-HuV2pdCj.js","assets/Cercle-Cq3ZuxK-.js","assets/certificat-r32VK4u4.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DFCfTHRQ.js","assets/ChiffreDesPrestations-KikmFirC.js","assets/classement-BrmC1fSj.js","assets/Classement-CReDiKDp.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DjXY6EIO.js","assets/cloture-du-jour-BnOSGQj5.js","assets/ClotureDuTiroir-BRWKu3d7.js","assets/Coffre-m_IIaJuE.js","assets/components-C2q4b6YL.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CRbrO2OX.js","assets/Comptes-BF8f-Xsx.js","assets/compteur-des-remises-pur-lk5d4sFc.js","assets/consultation-CRW6QcWf.css","assets/consultation-D6xOPj72.js","assets/Consultations-98gIDqNi.js","assets/ConsultationsVisios-DeOFE9-S.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DYDJUKa0.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-B9fyEN0l.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-XFwyoGmS.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BOOZMHHK.js","assets/currency-Cd0clE4P.js","assets/Customers-c2pOU_jz.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DJHlEBNu.js","assets/dates-BFBTDnP9.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DyLzEP-D.js","assets/Demandes-BJSAVNvR.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DOQ9Rocg.js","assets/Depenses-c_JFUtJ2.js","assets/depenses-saisie-BXyxa0qb.js","assets/devis-BcLWOo28.js","assets/devis-D-h_DLBj.css","assets/devis-remis-BdIrMDOs.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CxhhSY6b.js","assets/diagnostics-au-trone-Ch060cgS.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D3WeVk02.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BEqsmtLQ.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-D_4e5wbZ.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CcH0Br62.js","assets/Encaissements-Luoa32o2.js","assets/EnDirect-DCv4v7r_.js","assets/enfants-D1CI_Syl.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-Cl07uliv.js","assets/engagements-coffre-Cpb4VbyD.js","assets/engagements-du-mois-C6ack6xa.js","assets/EntreDeuxSeances-D4ga-Rdn.js","assets/es-CrbI8mHd.js","assets/EtoileDeLAvent-BmZaQF9M.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CvVTAdz_.js","assets/facture-smpnMS6L.js","assets/Factures-CFB3lbYt.js","assets/FenetreDeLAgent-ChXuYkn5.js","assets/FenetreDesCivilites-D4MW5Uth.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-ZK3fURlu.js","assets/Fil-KmGL5yhH.js","assets/finances-C8x7Mn4-.css","assets/fon-CTQG8fR7.js","assets/Fournisseurs-Cjh7LpEe.js","assets/fournisseurs-CThDeK8R.js","assets/foyer-Bmzxbevq.js","assets/Gerard-BWwgHUjV.js","assets/gerard-donnees-BW-ZICUi.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-isHHJPvs.js","assets/gestes-du-dossier-DOrCTV20.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-D__o4zqx.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Cd88jHgk.js","assets/ia-centre-BRbdn7Z4.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-xCLLAYuR.js","assets/index.es-DkaJZiYq.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CoYoyepR.js","assets/jspdf.es.min-DC0Za-Js.js","assets/JustePrix-Cwx5XDGW.js","assets/kkiapay-D8a0AVer.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-csL7vXrK.js","assets/Laboratoire-v9gUPOhn.js","assets/LaJournee-B1p9eEH4.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-CiGFhjIA.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BvAtEER-.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CVN0U_pO.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Bw1gsrdy.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BiH4Kvh1.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BW5AsoEO.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CaSm-wwb.js","assets/LettresAuDossier-B4ODKget.js","assets/LienMndPay-CMuTwFay.js","assets/Marketing-BgF9LSHq.js","assets/MarketingBranche-B5sNlrbM.js","assets/Marque-jSEXpupR.js","assets/MesPourboires-BZKKUHnT.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BMVKYiv9.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-D8XR7lMz.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CGia0xJm.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BTgbqA-d.js","assets/objectifs-CuhG7XXI.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-COax_sZg.js","assets/Occupation-aq2D120u.js","assets/Occupation-DN4LWQ5V.css","assets/opale-g-IgwOhE.js","assets/opale-plafond-pur-Bph8PXxv.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-OaKjZLdK.js","assets/PaieParMtn-C_9AFSp4.js","assets/paliers-Dc24zqmC.js","assets/Parametres-mLb_Kn6f.js","assets/parcours-CJHeF4iE.js","assets/Parrainages-D0dXuHi8.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C380bnNy.js","assets/pdf-BJW1TsDs.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BZppq1W2.js","assets/Personnel-DWyNMsgj.js","assets/photo-B3N2R5qI.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CGHX01ak.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-lT9dNqPB.js","assets/Predictions-69cHz0Oj.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DiCN3E32.js","assets/Prets-BquH6qaf.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-y-5X_EHj.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CnHGtmtK.js","assets/previsions-pur-DcP_VDAH.js","assets/primes-de-seuil-pur-DMMUQseA.js","assets/processus-pur-BQfB0v1T.js","assets/projets-C07Y5iVi.js","assets/Projets-COO7WDEE.css","assets/Projets-DzejgwiY.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Ch33bj-w.js","assets/purify.es-BwoZCkIS.js","assets/qr-DCqK87Ic.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-ePp-k83i.js","assets/quiz-5qMPWZVi.js","assets/Rapport-4BFTlvQI.js","assets/Recommandations-DOZITvoS.js","assets/regler-CXbSUv9v.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-B05i5szU.js","assets/SalonFoyer-SYliF-dd.js","assets/sceau-vdShO6By.js","assets/secretariat-admin-BYwwQz7j.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-_84Hi6f_.js","assets/seuils-63-q-9oA.js","assets/seuils-DeJq-K_U.css","assets/Signatures-C-LZ0VFL.js","assets/SignerUnPdf-yjgLNllX.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CRZ1LDce.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Def55T0v.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B8Fk_8tQ.js","assets/tableau-de-bord-donnees-DOi0KMXl.js","assets/temps-B46HNgjZ.js","assets/Textes-DLpOzRbT.css","assets/Textes-Dxodyc5a.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DnkVS6_c.js","assets/tpe-CfIEQu42.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BtMBp9QY.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-Bsu2UnP-.js","assets/Tresorerie-BdBXEWYV.js","assets/Tresorerie-DZETscyM.css","assets/trone-9MPHOyNv.js","assets/trone-DBFqutNV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Di9n-o1w.js","assets/useClotureDuJour-DAtt04ZI.js","assets/visios-C0bJIlhv.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Kjm4WRtL.js","assets/_admin-DG3LOToK.js","assets/_contrat-B-dUvOqN.js","assets/_piece-L2ertndj.js","assets/_reuni-BpuhGsDG.js","assets/_shared-OObAEKbU.js","assets/_signature-DknnZPCJ.js","assets/_ui-CXQosa5y.js","assets/_ui-DArw8I-7.css"];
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
