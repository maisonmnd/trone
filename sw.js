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
const BUILD = "20261215071641";
const A_GARDER = ["./","assets/Abonnements-B93hKkO9.js","assets/abonnements-c4ieME2K.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BYdoxKL_.js","assets/Acces-Bc0JFmPO.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/afaire-BkVYafKx.js","assets/AFaire-DECl6Zf9.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CypeHrwk.js","assets/agents-donnees-DwN-k59J.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-vlwzdfnQ.js","assets/AlbumDeLaTete-BavX06_i.js","assets/Analytics-DyBw5ayz.js","assets/App-DcCxoWQT.js","assets/Appels-CExASl3Q.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DBD1A5Lg.js","assets/AtelierDesContenus-C6dXTYgh.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-D1mWMmhg.js","assets/Aujourdhui-B-FpBeyC.js","assets/Aujourdhui-D7LxAi0T.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-UnGIfy9_.js","assets/avant-le-fauteuil-lecture-BzaSqXdM.js","assets/AvantLeFauteuil-C5vRO8du.js","assets/avis-fiches-Cdf_joFo.js","assets/avis-google-pont-CBcdebxq.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DxpgTyLt.js","assets/BadgeEssai-DOm3t1ML.js","assets/BadgeSuggere-DGpJdzbc.js","assets/besoins-wtk6aMBl.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C8XWpJD7.js","assets/bilan-B-bfPYR0.css","assets/bilan-Crtsz2D1.js","assets/BilanMensuel-4wHeqDl7.js","assets/Branches-ClgKCuNX.js","assets/bridges-DJkRZ2ou.js","assets/browser-BzBbrBKd.js","assets/Caisse-CMa_nZ8S.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-D3MtvLQU.js","assets/caisse-du-soir-Cw1qcmXM.js","assets/caisse-fluide-pur-BbniO8ro.js","assets/Caisses-DWKJuawh.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-nQlK2qKV.js","assets/Calendrier-xVpy9SKl.js","assets/campagnes-pur-DD8TFQBc.js","assets/Carnet-Tmk9cyax.js","assets/carte-CnU7XPse.js","assets/carte-_W_-xBPj.css","assets/CarteModal-C0QLQLoY.js","assets/CartesCadeaux-84tDauFv.js","assets/Catalogue-Dx-quXPA.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-CKHjftfE.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C7qN84U4.js","assets/certificat-Bh46mUi3.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-nxoMBWtI.js","assets/ChiffreDesPrestations-B6SHxiLW.js","assets/Classement-C1_HM5DO.js","assets/classement-DIUolgI4.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Bd1mkIt6.js","assets/cloture-du-jour-WqOYVVmN.js","assets/ClotureDuTiroir-CTvqD6-Y.js","assets/Coffre-Cj82R_nQ.js","assets/components-Dk20Dfd4.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DodcZdUb.js","assets/Comptes-Bc3ifIVl.js","assets/compteur-des-remises-pur-Bqs0vecH.js","assets/consultation-CRW6QcWf.css","assets/consultation-D9MGRKdJ.js","assets/Consultations-4zyjocdc.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DREXsN96.js","assets/consultNotes-D2DX6ToV.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CJpX9sxG.js","assets/Conversations-5dRb67rj.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DrKUd5WD.js","assets/currency-Cd0clE4P.js","assets/Customers-DOMqxVWM.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DPZealeu.js","assets/dates-YwrMi1Bn.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BlSW2EVl.js","assets/Demandes-CZEIzWVX.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BiwSJ3S7.js","assets/Depenses-DMBvleqt.js","assets/depenses-saisie-B8juDPUv.js","assets/devis-Bim49AcW.js","assets/devis-D-h_DLBj.css","assets/devis-remis-D0Tk-wpB.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Bv45khzG.js","assets/diagnostics-au-trone-UGiTxnsd.js","assets/Dictee-BGvTV8qO.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CeOVhO_2.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-0wuZCzN4.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DEHKi3Wk.js","assets/Encaissements-DjHlE79k.js","assets/EnDirect-BJYzySzs.js","assets/enfants-ULGK9i2R.js","assets/Engagements-BTbs_IwL.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BSbKOSzF.js","assets/engagements-du-mois-CzPUFnB3.js","assets/EntreDeuxSeances-CbmUoDWe.js","assets/es-Box_qfSp.js","assets/EtoileDeLAvent-BVFRfF0x.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Dr36-Xnt.js","assets/facture-BhTZeElW.js","assets/Factures-DlAUPgCB.js","assets/FenetreDeLAgent-D-9b4rhj.js","assets/FenetreDesCivilites-Na7qb4F-.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DsE8uaLE.js","assets/Fil-CwfOg0f9.js","assets/finances-C8x7Mn4-.css","assets/fon-B1QZ6Pjb.js","assets/fournisseurs-DbogoioO.js","assets/Fournisseurs-DTG5k3kg.js","assets/foyer-CSoW_dqG.js","assets/Gerard-BFfiU6wG.js","assets/gerard-donnees-BtGbWrNN.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C5q8B1Ga.js","assets/gestes-du-dossier-D2xMsa1G.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-6ET1oRr2.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BY6Sv4Ec.js","assets/ia-centre-jjM2unBQ.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BEBJEm-b.js","assets/index.es-BdeuoFEi.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BgiYvhkJ.js","assets/jspdf.es.min-L7vZJP4Q.js","assets/JustePrix-Ct-PZyCR.js","assets/kkiapay-8FF9FBf3.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BUeXfOff.js","assets/Laboratoire-CiueTzvz.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BxCRt36C.js","assets/LaMargeReelle-CL3fwHd4.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-dbbA1_oq.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-KZs7nCDt.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BhcjF52C.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BiOgGTOh.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BWXAHQwm.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CZtfUVwk.js","assets/LettresAuDossier-CJmc3tBx.js","assets/LienMndPay-DxjVwwo6.js","assets/Marketing-DM1wvgnw.js","assets/MarketingBranche-BG4OGTvi.js","assets/Marque-CLJJl5kp.js","assets/MesPourboires-BbUUta94.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BwBsNzGz.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-_e3exfvA.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cb58P8IU.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CIp7Cygc.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-Df1feejd.js","assets/objectifs-du-mois-C7i8HVhW.js","assets/Occupation-BjfBXnt6.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CJukKOwX.js","assets/opale-plafond-pur-BllUoTSt.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-U3xmC8vb.js","assets/PaieParMtn-CH1dlHG_.js","assets/paliers-cBRCqt17.js","assets/Parametres-CYLYAY9b.js","assets/parcours-GazREfZT.js","assets/Parrainages-BxzEBFe5.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DGO8ELG8.js","assets/pdf-QALQTTYV.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DYZfWcAk.js","assets/Personnel-CMW7i4eV.js","assets/photo-CO8YGJO6.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Cqml0_kK.js","assets/Pourboires-CI3gTiZe.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-kjzhudL1.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-0KIB4d-5.js","assets/Prets-BBb6gzlL.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BV9HeuAY.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CVt35Vcx.js","assets/previsions-pur-BEbS2Y4A.js","assets/primes-de-seuil-pur-CjiOOLzv.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-cXL2jX4x.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-qsSoFNB4.js","assets/protocoles-DPgbFwPs.js","assets/purify.es-BwoZCkIS.js","assets/qr-BuEHgCxS.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CQy_yyFN.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BW5tX9OI.js","assets/Recommandations-Ct-t2omX.js","assets/regler-BVui9VYs.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-CVRY8Kwn.js","assets/SalonFoyer-YO28FEXZ.js","assets/sceau-DyBy6prJ.js","assets/secretariat-admin-BS8HZCLp.js","assets/Secretariat-B66hEBBO.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CosyG6sg.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CmWPkuvo.js","assets/SignerUnPdf-CptJiFzK.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-COSXexsI.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CwTaPOhw.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-DL9_vmlF.js","assets/Tableau-DodO1V0A.js","assets/temps-Cy-RCDKd.js","assets/Textes-CfSiiomx.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CKvxm2Ko.js","assets/tpe-Cnj9g24r.css","assets/tpe-DDJSzJRZ.js","assets/tpe-de-poche-9szPSp4q.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-Blkf8CoX.js","assets/Tresorerie-CxtnAx9u.js","assets/Tresorerie-DZETscyM.css","assets/trone-BOwKOE0X.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-ClgGL02H.js","assets/useClotureDuJour-ivyYOqjl.js","assets/visios-BxwN_iPL.js","assets/Vitrine-BS4zSHJ4.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-AMdI7Dp_.js","assets/_contrat-hbrrjyxC.js","assets/_piece-BK3PrB7J.js","assets/_reuni-CQdZ0y8c.js","assets/_shared-DAKvvI7Z.js","assets/_signature-BlLyGc9G.js","assets/_ui-DArw8I-7.css","assets/_ui-RGTkYRkR.js"];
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
