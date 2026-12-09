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
const BUILD = "20261209082945";
const A_GARDER = ["./","assets/Abonnements-BxW42r6H.js","assets/abonnements-Cogphllt.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Cwio6I1c.js","assets/Acces-CwCdhoVx.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/afaire-BHBWNKwW.js","assets/AFaire-BumFFO4n.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-Bd-jbPnV.js","assets/agents-donnees-CHd9JVMw.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DmdEmCiF.js","assets/AlbumDeLaTete-K9YVb61G.js","assets/Analytics-CPA4mCoI.js","assets/App-CycT41Dl.js","assets/Appels-B7GKGBU6.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DDm9ACd-.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-PAbai7rt.js","assets/Audience-CVISGq2w.js","assets/Aujourdhui-DzHsDRel.js","assets/Aujourdhui-D_B73eDm.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BYMfGjoV.js","assets/avant-le-fauteuil-lecture-nwMMrwJk.js","assets/AvantLeFauteuil-Ciqucb1t.js","assets/avis-fiches--L1gpf8W.js","assets/avis-google-pont-B9arV5l9.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-wGytr6yE.js","assets/BadgeEssai-DbrRVFEV.js","assets/BadgeSuggere-C5q7gkYl.js","assets/besoins-Ch2NqYs9.js","assets/BesoinsEtRegles-BFsgNkFK.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CJsBcgzO.js","assets/BilanMensuel-DS8NRv66.js","assets/Branches-CqYBLg4l.js","assets/bridges-Dx-oStUJ.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DO94o6ya.js","assets/caisse-du-soir-CnPZssjV.js","assets/caisse-fluide-pur-DJ6cIobq.js","assets/Caisse-yCG0_ft7.js","assets/Caisses-CN2cJ_Xj.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bsiiv2nC.js","assets/campagnes-pur-D320CFs1.js","assets/Carnet-uUvdhRJI.js","assets/carte-BR9mUEe9.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Bn5A5NZd.js","assets/CartesCadeaux-BOHOu6Gl.js","assets/Catalogue-DYeZKLYz.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-DrzR8o1L.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BL9E1iC0.js","assets/certificat-CZQogBA5.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-JG4E9qcu.js","assets/ChiffreDesPrestations-BFWJKpWA.js","assets/Classement-C1E8bzLd.js","assets/classement-C4nDkajg.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DcqS4dDg.js","assets/cloture-du-jour-KmO752oZ.js","assets/ClotureDuTiroir-DrYJ8kzE.js","assets/Coffre-BLJwtiFh.js","assets/components-WwqvIWfL.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-QsnMVEL9.js","assets/Comptes-BdzHXzsS.js","assets/compteur-des-remises-pur-B2pyxaAb.js","assets/consultation-CRW6QcWf.css","assets/consultation-yr0Jy_1u.js","assets/Consultations-CdhO3Un3.js","assets/ConsultationsVisios-DhcF_GEs.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Dwuq0Zxp.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-pkCIEnad.js","assets/Conversations-B4hD9uXl.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-mmuPQuIH.js","assets/currency-Cd0clE4P.js","assets/Customers-bogO4TsS.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DECnQvna.js","assets/dates-DXXpgnxm.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CvQdknVu.js","assets/Demandes-DyHs9o4e.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BKqXo_7r.js","assets/Depenses-DSAK5qmS.js","assets/depenses-saisie-B5tUoHj1.js","assets/devis-CPosbqu9.js","assets/devis-D-h_DLBj.css","assets/devis-remis-Dz2qo2sw.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DlRqWO2O.js","assets/diagnostics-au-trone-B0pgaiiG.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CoHcZzDR.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Cy53u6Ee.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Bj6DZf3E.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DMDVDTAR.js","assets/Encaissements-BMFoRst2.js","assets/EnDirect-Dn2tXG21.js","assets/enfants-pnYslB9Z.js","assets/Engagements-BDzkYyU_.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C3NZYK7y.js","assets/engagements-du-mois-DX0Js6lJ.js","assets/EntreDeuxSeances-qy4i_1zC.js","assets/es-BciheoOY.js","assets/EtoileDeLAvent-Cvss-3Qw.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-DXbPo3In.js","assets/facture-BcFW8mfX.js","assets/Factures-B3uwNNpi.js","assets/FenetreDeLAgent-Q1SKkPWM.js","assets/FenetreDesCivilites-CANzvPos.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DDbx_7bP.js","assets/Fil-GgIVeNNJ.js","assets/finances-C8x7Mn4-.css","assets/fon-GmsKs0Va.js","assets/fournisseurs-CUu1FcWt.js","assets/Fournisseurs-t_w6JOOf.js","assets/foyer-cco6uhWd.js","assets/Gerard-BKgJo7Sj.js","assets/gerard-donnees-DQVR6Kt6.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-C9mcjcu-.js","assets/gestes-du-dossier-DAyCPP40.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-lxcK9YeA.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-UtGkhVQj.js","assets/ia-centre-DDrd-rpK.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-D9QYvaUy.js","assets/index.es-BWE5h-9n.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C_oFlif_.js","assets/jspdf.es.min-pTZPU04i.js","assets/JustePrix-BR-fWPz6.js","assets/kkiapay-lU4xFowR.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DCdTljfC.js","assets/Laboratoire-CBSVEoRd.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-hgBGKxg3.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-P22YoPil.js","assets/le-caissier-pur-DPhffK4t.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-C8w0KZXl.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BHWAZrsk.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-VPFyPM-Q.js","assets/les-paiements-BKEK1njd.js","assets/LesPaiements-2uPivD_5.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-LTkzen5a.js","assets/LienMndPay-DFjt_i_z.js","assets/Marketing-Dna9CGfl.js","assets/MarketingBranche-xDE2Swif.js","assets/Marque-gSaRgsb2.js","assets/MesPourboires-BOigcqAy.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BCLGAqqM.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-o_QCRhLp.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DGxugltW.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-LcRFq4Oa.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DQ28-768.js","assets/objectifs-du-mois-hIiD61iT.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-Dr4dzJ2r.js","assets/opale-Dv5OrQss.js","assets/opale-plafond-pur-B_ufs7AJ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BbcnmDYr.js","assets/PaieParMtn-B2J8PFuz.js","assets/paliers-Dp4GSir7.js","assets/Parametres-SEs1rO3a.js","assets/parcours-BF3YWkIe.js","assets/Parrainages-DU5r2HcI.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BTYUVxJW.js","assets/pdf-8wNzZaQ1.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C3l32zBK.js","assets/Personnel-c_7Mv3hw.js","assets/photo-BqU5FZjJ.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-SyMtUPMo.js","assets/Pourboires-c9GRdbBN.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Byb8y_QD.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Bur3MJnw.js","assets/Prets-DOVyEhLZ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DKrGmsH9.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DcVICIeQ.js","assets/previsions-pur-0s-Li7LC.js","assets/primes-de-seuil-pur-D3clflHM.js","assets/processus-pur-BQfB0v1T.js","assets/projets-CL-BQaHj.js","assets/Projets-COO7WDEE.css","assets/Projets-CxGuHMfZ.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-thChZp7x.js","assets/purify.es-BwoZCkIS.js","assets/qr-BuFxMg31.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Cx_H4o49.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BcvIcB4T.js","assets/Recommandations-Dqg-NzbB.js","assets/regler-1ljqGUKz.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-1Y1OGoUq.js","assets/SalonFoyer-DY-ZnmCR.js","assets/sceau-CRk64C11.js","assets/secretariat-admin-i-B1uWUG.js","assets/Secretariat-BXU2xjWT.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DqL964qM.js","assets/Signatures-Dmr0a9tw.js","assets/SignerUnPdf-DfbO0Njh.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CbmSCMks.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-QOwHeEwI.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BGSQo4Tv.js","assets/Tableau-DHK4xabx.js","assets/temps-BVAVv6Ng.js","assets/Textes-BJM2FDYG.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Z4HF5MPz.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-IiYhXmCh.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-vTj_4XdP.js","assets/TpeDePoche-B53D9VbL.js","assets/Tresorerie-BvMIuPgZ.js","assets/Tresorerie-DZETscyM.css","assets/trone-71bu014M.css","assets/trone-BVQyxlg5.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-C7DJ5XSU.js","assets/useClotureDuJour-DujddWCO.js","assets/visios-LUpXsWmX.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DJV1uP83.js","assets/_admin-D5RDUX8_.js","assets/_contrat-DYF8XxB_.js","assets/_piece-BNVhM38W.js","assets/_reuni-C910RlYV.js","assets/_shared-UfpkHCss.js","assets/_signature-DrwQ0yAk.js","assets/_ui-BnatFpED.js","assets/_ui-BrUDlmuM.css"];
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
