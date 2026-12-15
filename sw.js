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
const BUILD = "20261215090005";
const A_GARDER = ["./","assets/abonnements-BSubYnYb.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-hQ0ZMq2Y.js","assets/Academie-DGvlcXt4.js","assets/Acces-Bb7hft4g.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/AFaire-B7jQyDHe.js","assets/afaire-Q6hb_kvI.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-bNFYyyV3.js","assets/agents-donnees-1q5yN5dJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CrwQ26mJ.js","assets/AlbumDeLaTete-YaPBr1uV.js","assets/Analytics-DpLc6fq7.js","assets/App-BdsI4cI5.js","assets/Appels-sCiqSvOM.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BhEw4CBW.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Dd-Ln8Mn.js","assets/Audience-D4yBYH23.js","assets/Aujourdhui-CkQ6_FBE.js","assets/Aujourdhui-DZwniQc1.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BoA7h6Du.js","assets/avant-le-fauteuil-lecture-DN364UvB.js","assets/AvantLeFauteuil-D3k7ox1_.js","assets/avis-fiches-RPEqty7u.js","assets/avis-google-pont-SqK9paqn.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-Dgbn6yI4.js","assets/BadgeEssai-BpN1sT0T.js","assets/BadgeSuggere-DO0fILOX.js","assets/besoins-BpUYUe2N.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-njFgEjhm.js","assets/bilan-B-bfPYR0.css","assets/bilan-B7Zq9Wnm.js","assets/BilanMensuel-Dw6wHCLM.js","assets/Branches-Bl7eABkb.js","assets/bridges-D-ycw1FN.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DJlS8ABA.js","assets/Caisse-CFN6kPHW.js","assets/caisse-du-jour-pur-B1i2JV6w.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CqsuyF-X.js","assets/caisse-fluide-pur-CQDbtsbI.js","assets/Caisses-Brh0LiwN.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D8YkRpMQ.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-BbAC6lX6.js","assets/Carnet-B_Y6xGBs.js","assets/carte-VPP_fBGL.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CtXZWL0X.js","assets/CartesCadeaux-BBcgTVGL.js","assets/Catalogue-p7JtSKhA.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-B73a0eKj.js","assets/CentreDeCommande-C9q41-pq.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DKtO6Vf9.js","assets/certificat-Bb539QPK.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BHAMHL_K.js","assets/ChiffreDesPrestations-CgpGUpbv.js","assets/Classement-BB3eTlJ5.js","assets/classement-DnlMA4oO.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CJWVsyQL.js","assets/cloture-du-jour-D003eA2Q.js","assets/ClotureDuTiroir-CQ-QtDNJ.js","assets/Coffre-DTY4yO21.js","assets/components-B7C2O2ZH.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CRDpWhVl.js","assets/Comptes-y_-5mCpy.js","assets/compteur-des-remises-pur-2qgLwNd-.js","assets/consultation-CRW6QcWf.css","assets/consultation-DfnjIow_.js","assets/Consultations-B5ne5fFR.js","assets/ConsultationsVisios-BukTw9sf.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DygouxXs.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-D5QXZUCK.js","assets/Conversations-C-4rCqgH.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B6_SvDO-.js","assets/currency-Cd0clE4P.js","assets/Customers-6ruwaSJA.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-WhCCbd6K.js","assets/dates-B4VsvO19.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BEKweJMz.js","assets/Demandes-CONCMAcd.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Y5mFpG8_.js","assets/Depenses-BxB0rhb3.js","assets/depenses-saisie-Cm0B0-VS.js","assets/devis-D-h_DLBj.css","assets/devis-Dba0nNqc.js","assets/devis-remis-Hr3L8T6x.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BRkFEGWn.js","assets/diagnostics-au-trone-D0FS2IMx.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Ce7q362p.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-OULIkBfF.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/DOuEllesViennent-ui0yuj47.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BoYsBXdl.js","assets/Encaissements-C4e4VqZR.js","assets/EnDirect-DDqOgZfJ.js","assets/enfants-tf7vjU_W.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BjO9_gUk.js","assets/Engagements-DONz621A.js","assets/engagements-du-mois-Cj-105il.js","assets/EntreDeuxSeances-Bzsa3Ilm.js","assets/Equilibre--J8OwDTB.css","assets/Equilibre-CKFF1K2-.js","assets/equilibre-du-dirigeant-BYswJxxX.js","assets/es-BeoXO-kV.js","assets/EtoileDeLAvent-Csrkg23x.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-ImHxFGek.js","assets/facture-BOicZUEX.js","assets/Factures-sEcAw62F.js","assets/FenetreDeLAgent-oTLvXfJy.js","assets/FenetreDesCivilites-DS03vjfA.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CTfcPBhK.js","assets/Fil-D-kGfYkI.js","assets/finances-C8x7Mn4-.css","assets/fon-Dpppb_YO.js","assets/Fournisseurs-WJ08j7Ya.js","assets/fournisseurs-xrB6KOvh.js","assets/foyer-CPjkSVKo.js","assets/Gerard-BL43x3s3.js","assets/gerard-donnees-BFtCjnF2.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-D0AjCnT7.js","assets/gestes-du-dossier-bbRhFTdv.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BAEaKLyc.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CP1Zs7Pp.js","assets/ia-centre-BJ5Z56Fg.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DjRByF4Q.js","assets/index.es-CZX1vX_W.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Cq6NPsjw.js","assets/jspdf.es.min-Cn1Ak0TW.js","assets/JustePrix-D2cyT2QW.js","assets/kkiapay-B4yBDvRo.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Chvl2iIs.js","assets/Laboratoire-CUyb5t3D.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-C92932Dc.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-Jdoe6_w5.js","assets/le-caissier-pur-BFMIqJvD.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CWa5H-TT.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-Drqe6Gek.js","assets/LePoint-BrCGuQJ_.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DRw7Kz6I.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DTBCsMaU.js","assets/LettresAuDossier-DdzJuhXz.js","assets/LienMndPay-TfLg03OF.js","assets/Marketing-nigrNoTX.js","assets/MarketingBranche-LmE3o-Yn.js","assets/Marque-CWTuS_kJ.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DhFAKvj4.js","assets/message-du-foyer-pur-g78JCjmv.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Ce3n3mCl.js","assets/momo-C2ZVfV9J.js","assets/MonMois-93STSiYb.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BlL0dXGz.js","assets/objectifs-BL86WerC.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D0zat7RA.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-Xk7QvMwF.js","assets/opale-5lcDPdbd.js","assets/opale-plafond-pur-DbzBjoRC.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B9ygBDOb.js","assets/PaieParMtn-DyQ1vPcD.js","assets/paliers-DYL62MJr.js","assets/Parametres-BT3WVDHw.js","assets/parcours-v_rb_wSi.js","assets/Parrainages-Bqwmk2AN.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-yGEiKEw6.js","assets/pdf-D5Esswqj.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BFg2Bb9O.js","assets/Personnel-CJNldLRY.js","assets/photo-BJAttoif.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Bx-bHRSi.js","assets/Pourboires-AALAiwZ0.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C2KEZ7yr.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BNQ37RaS.js","assets/Prets-Cq0Tp5eo.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BJKeiG1n.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CkCnTJ12.js","assets/previsions-pur-DKj9-wQT.js","assets/primes-de-seuil-pur-DgPaNzGw.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BGXZnKZO.js","assets/Projets-COO7WDEE.css","assets/Projets-DBajS_Xt.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-S9aXFJpo.js","assets/purify.es-BwoZCkIS.js","assets/qr-C4hMW4zK.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BIlUCSmW.js","assets/quiz-5qMPWZVi.js","assets/Rapport-JwbbdNd6.js","assets/Recommandations-DD20GeUf.js","assets/regler-B19I75aY.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-DOHUDtxD.js","assets/SalonFoyer-0-P0pH0q.js","assets/sceau-7jIZhQDY.js","assets/secretariat-admin-Ck4FJ2jO.js","assets/Secretariat-BtMOQn8G.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CEua9KCd.js","assets/seuils-DeJq-K_U.css","assets/Signatures-C1M7t3if.js","assets/SignerUnPdf-C2F4y2Jd.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BYtRXAYK.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Cgmg12eK.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-DO7qWvEz.js","assets/Tableau-pV1jUG4x.js","assets/temps-BKaS9d6l.js","assets/Textes-BrzpnjSn.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Cr3w4nzZ.js","assets/tpe-BkeCv38X.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-de-poche-q5yD0RTS.js","assets/TpeDePoche-wR7oSv2X.js","assets/Tresorerie-CyGQmSiP.js","assets/Tresorerie-DZETscyM.css","assets/trone-BBdfBphQ.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-GgK7hleE.js","assets/useClotureDuJour-CstrzS4g.js","assets/visios-BBuGylpy.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CGFGNXYw.js","assets/_admin-ODzC6LOu.js","assets/_contrat-C1z6Wbr4.js","assets/_piece-CzfRSthG.js","assets/_reuni-Dg1ZSlNY.js","assets/_shared-BpLUbMBq.js","assets/_signature-Dh607Kyw.js","assets/_ui-Br80nZ0N.js","assets/_ui-DArw8I-7.css"];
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
