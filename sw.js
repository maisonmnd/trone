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
const BUILD = "20261209090700";
const A_GARDER = ["./","assets/Abonnements-BR9ERXx8.js","assets/abonnements-CpT6PIJ1.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CzrAMs7h.js","assets/Acces-XoGbmOWX.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/AFaire-Bdx5p6CD.js","assets/afaire-nm1YffOL.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-B7n2bvqy.js","assets/agents-donnees-DliULJIN.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-Dr8VVaQw.js","assets/AlbumDeLaTete-BEboMbXd.js","assets/Analytics-BWNjW5iQ.js","assets/App-C6_lIwPY.js","assets/Appels-C5IwZI1E.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-kgS1bzmS.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-uKAK7o7Q.js","assets/Audience-D5mG1FYt.js","assets/Aujourdhui-C2vDsYNl.js","assets/Aujourdhui-ChW857ay.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DnhIpZb2.js","assets/avant-le-fauteuil-lecture-Cds3Db2v.js","assets/AvantLeFauteuil-D7b1EBcs.js","assets/avis-fiches-HRuV-QU_.js","assets/avis-google-pont-DaGxGjJk.js","assets/AvisGoogle-CaVn3a43.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CrTBC8Zy.js","assets/BadgeSuggere-DjyqnrqX.js","assets/besoins-DN7Em7fp.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DILpzCEi.js","assets/bilan-B-bfPYR0.css","assets/bilan-DEKpM2z1.js","assets/BilanMensuel-Dz_i_kwC.js","assets/Branches-CYn-di4W.js","assets/bridges-Ba7mkshx.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DcnGnSm6.js","assets/caisse-du-soir-BfDPE8JM.js","assets/Caisse-FGWskAbf.js","assets/caisse-fluide-pur-DQq-Jj6b.js","assets/Caisses-D5QmjbWs.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-v--VWvO2.js","assets/campagnes-pur-BlxyHWoP.js","assets/Carnet-Fp6Of_Oh.js","assets/carte-DQjUfDn2.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CtNl82Ja.js","assets/CartesCadeaux-CrPgAKn3.js","assets/Catalogue-C_pcaA_L.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-8W1Vhi7F.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BBatCKCC.js","assets/certificat-CyraVMYq.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-_k6IgfQ6.js","assets/ChiffreDesPrestations-DOfwisII.js","assets/Classement-C7wulY1c.js","assets/classement-DU2tWuaP.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DYFpOi1l.js","assets/cloture-du-jour-DrfZnJNC.js","assets/ClotureDuTiroir-CrbL61k-.js","assets/Coffre-84HBxARA.js","assets/components-BAaxcyWc.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-D8V4cAP_.js","assets/Comptes-DIGIsVab.js","assets/compteur-des-remises-pur-CfdvEnmG.js","assets/consultation-C5jKrXo-.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CEOKfiVU.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DjrnVn8O.js","assets/consultNotes-39H7OLx3.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CIslwhd-.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-Sfvjcar1.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-ecrW_K6M.js","assets/currency-Cd0clE4P.js","assets/Customers-6H1eHg1r.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-ishmSL7l.js","assets/dates-Ddtawe9A.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Dlr9bxdU.js","assets/Demandes-CtCul8ue.js","assets/DepenseEnUnePhrase-Bc6SNSno.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-D-1KsFSC.js","assets/depenses-saisie-CQsF-m4C.js","assets/devis-BMsf3bVG.js","assets/devis-D-h_DLBj.css","assets/devis-remis-CDtNTLaG.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Dd-eqJ_3.js","assets/diagnostics-au-trone-p1OZ4M93.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D7EXf2e_.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Djibo31W.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-P5UwVP74.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dg-E6dDx.js","assets/Encaissements-CQ8juy06.js","assets/EnDirect-BrXZwavV.js","assets/enfants-BDuTPv9R.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DJmJCraq.js","assets/engagements-du-mois-B0Dz0aFO.js","assets/Engagements-tGSBY_tV.js","assets/EntreDeuxSeances-BIjjf6QN.js","assets/es-BvjDedIN.js","assets/EtoileDeLAvent-DdkS_OkE.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CSeRHlhk.js","assets/facture-BsSV8BMT.js","assets/Factures-B_2sVqB9.js","assets/FenetreDeLAgent-BysOcPr0.js","assets/FenetreDesCivilites-CkzNJ700.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CoRv7GMD.js","assets/Fil-BM2PIcq6.js","assets/finances-C8x7Mn4-.css","assets/fon-CGqqaSHZ.js","assets/fournisseurs-BbHFpI2S.js","assets/Fournisseurs-xzHThN1E.js","assets/foyer-DF8v6fKK.js","assets/Gerard-CbAw8Joc.js","assets/gerard-donnees-B0-HcxWv.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Bigi4eCs.js","assets/gestes-du-dossier-BT9QAypX.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CWfKTFk5.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-XgCIVF5r.js","assets/ia-centre-bx249aQM.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DLy0NXMX.js","assets/index.es-Dg2dEtzz.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-ES4jTvTZ.js","assets/jspdf.es.min-j0LS7pwm.js","assets/JustePrix-iFfPVhrf.js","assets/kkiapay-Db66TuRa.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-R0S6d9iR.js","assets/Laboratoire-Bwqv96fM.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CBtnIgV4.js","assets/LaMargeReelle-CfhwN0uB.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BYfka0PL.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-ChsL_0Zk.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BaNYM5rk.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CsXaPkhx.js","assets/les-paiements-GX6Q5_yG.js","assets/LesPaiements-7wiGeBlW.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-jodSqsr7.js","assets/LienMndPay-jn7eWEJx.js","assets/Marketing-yO6Nz-D4.js","assets/MarketingBranche-gindwreQ.js","assets/Marque-DkTMt39T.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-D5t5m8eI.js","assets/message-du-foyer-pur-BFja-KHF.js","assets/MesTaches-CbO36503.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BFJD3rer.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CggKnowu.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DolwQt3H.js","assets/objectifs-du-mois-4lOrBI8l.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-XqP2GToU.js","assets/opale-CN1wZsfg.js","assets/opale-plafond-pur-JDvFKe0O.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DRfgWDms.js","assets/PaieParMtn-JyEJCpUU.js","assets/paliers-BkZGOAqt.js","assets/Parametres-BWeXWCGP.js","assets/parcours-mABOxvO1.js","assets/Parrainages-BEjX1G6x.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BCH-nFjN.js","assets/pdf-BOk4a1yJ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DjUo7v7K.js","assets/Personnel-Cz-ArMpj.js","assets/photo-BLaLcFyA.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BTXmvdKY.js","assets/Pourboires-4RRdYfvI.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-4Vs4QWG3.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D0rDilIm.js","assets/Prets-D5JqUtQ3.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DCzdZLjj.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-C5ZiaWLo.js","assets/Previsions-qehA7KBp.js","assets/primes-de-seuil-pur-BwEA_Jtt.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-b9BbRq1o.js","assets/Projets-COO7WDEE.css","assets/projets-DbqzoyZH.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CRWBSu16.js","assets/purify.es-BwoZCkIS.js","assets/qr-VjPvQ6qL.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DdtjQ-rE.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BBzxqy0q.js","assets/Recommandations-BOXvDHQa.js","assets/regler-BGMBCrDx.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-BRF4KrSB.js","assets/SalonFoyer-BIA_DlIZ.js","assets/sceau-DD206biz.js","assets/secretariat-admin-B3IE7edJ.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DPXWq9IM.js","assets/seuils-BP3yIptZ.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BZKusCqS.js","assets/SignerUnPdf-CWLjQqhk.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BViw84yd.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D6lWKak-.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-gnCvXHD6.js","assets/Tableau-DkPdrzR1.js","assets/temps-CdFzWUNS.js","assets/Textes-BegsO1vt.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CdGUiNMy.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-CnLdkhfO.js","assets/tpe-de-poche-BNVI9RRu.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-BtYhL8Y8.js","assets/Tresorerie-BrslP9wW.js","assets/Tresorerie-DZETscyM.css","assets/trone-BEjfmMsO.js","assets/trone-DBFqutNV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Clra_0Vi.js","assets/useClotureDuJour-CNSDisCc.js","assets/visios-BBMoSnI7.js","assets/Vitrine-BDIxn14s.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-BFEwgvtx.js","assets/_contrat-B3p4mmKn.js","assets/_piece-DxwODou7.js","assets/_reuni-BELipllI.js","assets/_shared-okeBSe0s.js","assets/_signature-B8BvvcSv.js","assets/_ui-CN80F2sK.js","assets/_ui-CpC0E506.css"];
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
