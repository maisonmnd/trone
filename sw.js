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
const BUILD = "20261209074027";
const A_GARDER = ["./","assets/abonnements-BsjilZVK.js","assets/Abonnements-CFBjsCn2.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DWrJYbgp.js","assets/Acces-DB--h44i.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/afaire-DxdAfjt7.js","assets/AFaire-V_THvp7l.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-BbUGpNn1.js","assets/agents-donnees-BBQepgLw.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-zbs8YTSm.js","assets/AlbumDeLaTete-CK9qcHEm.js","assets/Analytics-CHc7ErOk.js","assets/App-DwjXfqIv.js","assets/Appels-CddzXOng.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CmkfbbJz.js","assets/AtelierDesContenus-CMC6nhP6.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BautQ0Uo.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-JYqRW8mS.js","assets/Aujourdhui-O5GUpI-w.js","assets/auth-n_1roB-5.js","assets/avant-le-fauteuil-lecture-Dyb3jvc2.js","assets/AvantLeFauteuil-Cc5fHfRa.js","assets/avis-fiches-DRrqkzjf.js","assets/avis-google-pont-BKJKUYOt.js","assets/AvisGoogle-C_upb5Dk.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-ZkvMVMEW.js","assets/BadgeSuggere-BuhtatZY.js","assets/besoins-B8sOHT6-.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-q21LFcci.js","assets/bilan-B-bfPYR0.css","assets/bilan-vee1xbss.js","assets/BilanMensuel-CGw5nmAv.js","assets/Branches-DL9U7D4D.js","assets/bridges-5o0zUysw.js","assets/browser-BzBbrBKd.js","assets/Caisse-B_TSaAzb.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CbhfZO6R.js","assets/caisse-du-soir-DXuWyPG5.js","assets/caisse-fluide-pur-DmC721kx.js","assets/Caisses-rpJI7A0E.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CY-PLCXM.js","assets/campagnes-pur-BXkQJc6A.js","assets/Carnet-oNVrjO8L.js","assets/carte-etacAtSy.js","assets/carte-_W_-xBPj.css","assets/CarteModal-C2xsDI7O.js","assets/CartesCadeaux-C3tDdl88.js","assets/Catalogue-C4Kbxew6.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BLSTPi1x.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BJnrHHX_.js","assets/certificat-BlYEiVts.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-D-oeJ_Nn.js","assets/ChiffreDesPrestations-CUCFmH11.js","assets/Classement-CdNBVWKu.js","assets/classement-CEfZZEEa.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-DIYUoaJx.js","assets/cloture-du-jour-oNw_kMRN.js","assets/ClotureDuTiroir-C6qFPwQD.js","assets/Coffre-DYtco_FW.js","assets/components-ClMt8ba1.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DArbA5v2.js","assets/Comptes-_J4XiOa4.js","assets/compteur-des-remises-pur-Bg3zpPpj.js","assets/consultation-BzZSz7qz.js","assets/consultation-CRW6QcWf.css","assets/Consultations-BCtLVzcv.js","assets/ConsultationsVisios-CLdVi1-g.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DYUdK12S.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-DmF1dfsr.js","assets/Conversations-CSwX9Xzk.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-4gDjSjao.js","assets/currency-Cd0clE4P.js","assets/Customers-BhjkjCkU.js","assets/Dashboard-Bmjb3c-I.js","assets/Dashboard-BTJPE8sY.css","assets/dates-BylRJddD.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BOQBXIqb.js","assets/Demandes-Bh3dmyMs.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C-ASmKKl.js","assets/Depenses-DjSfFDFV.js","assets/depenses-saisie-CLFJIY0X.js","assets/devis-CesQVdhP.js","assets/devis-D-h_DLBj.css","assets/devis-remis-DqPmVtPJ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-C0iyBuLi.js","assets/diagnostics-au-trone-BCAjZ1k4.js","assets/Dictee-BHA5d7RM.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CakfBkbf.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Bb9cxs1j.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-B6rIPM3j.js","assets/Encaissements-DGl0rgWx.js","assets/EnDirect-CJGNUmxC.js","assets/enfants-BzOmBXVw.js","assets/Engagements-BMrLYrJS.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-gbLsQM50.js","assets/engagements-du-mois-CypkgdCl.js","assets/EntreDeuxSeances-Bpoic7jR.js","assets/es-DPLd8pGK.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CplyNqFO.js","assets/facture-ClqtIoPt.js","assets/Factures-Bz4XJqgV.js","assets/FenetreDeLAgent-MZSiIIc7.js","assets/FenetreDesCivilites-DBz2fbvt.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CrzErhAZ.js","assets/Fil-BVuEMzok.js","assets/finances-C8x7Mn4-.css","assets/fon-BWETQhEq.js","assets/Fournisseurs-B54s1cQT.js","assets/fournisseurs-C7Vi3Opr.js","assets/foyer-CRZcRsPt.js","assets/Gerard-C5a0AOai.js","assets/gerard-donnees-BDKZldqw.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DbpU_Aoh.js","assets/gestes-du-dossier-CNcy0Dc4.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-a1tdGomT.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Ckmbxot3.js","assets/ia-centre-U3AWVq4H.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BjX4TC4O.js","assets/index.es-v0wexVWX.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CeM8nwE2.js","assets/jspdf.es.min-DAzoNJgf.js","assets/JustePrix-Ol7uHIKD.js","assets/kkiapay-BjwTsncF.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BUZoCzWg.js","assets/Laboratoire-B8oDp0_m.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-V0r-rcUm.js","assets/LaMargeReelle-Csgq5Lnz.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-xEW_1jua.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DkIpayTD.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-D86XIAGS.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BWNPjjKA.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DGYt9YNI.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CFKMRSWH.js","assets/LettresAuDossier-VMkjmXot.js","assets/LienMndPay--L-7dJLA.js","assets/Marketing-DPjbs611.js","assets/MarketingBranche-DKwPIMQL.js","assets/Marque-CSWyHuwy.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CqvvwS_O.js","assets/message-du-foyer-pur-DbWPDCwE.js","assets/MesTaches-BX__2w1v.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cn-Epzsp.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DqFdVrRU.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-naO7L3Jj.js","assets/objectifs-GfFTp95h.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-D_3VU-H6.js","assets/opale-BsMb2FC-.js","assets/opale-plafond-pur-C47rKirF.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-El4Se1Bb.js","assets/PaieParMtn-Bkp1RzBt.js","assets/paliers-ksFB_7Xi.js","assets/Parametres-BsaS9ap5.js","assets/parcours-DbVOs5-p.js","assets/Parrainages-DnHDwCFK.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CQXOwJDL.js","assets/pdf-C-jQZMct.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-ByFZMD34.js","assets/Personnel-zJN6diaC.js","assets/photo-B1bm1j1T.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-C3fFMt55.js","assets/Pourboires-CdOP06M6.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DTruNIij.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DUAdi1wO.js","assets/Prets-BdtVn6EH.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-_QUa0_IW.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-CHHV8J4J.js","assets/Previsions-ULUPHWoj.js","assets/primes-de-seuil-pur-DYvD6ENf.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-Bv1DJPWZ.js","assets/Projets-COO7WDEE.css","assets/projets-DZQGuiHw.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-_fI1ChGv.js","assets/purify.es-BwoZCkIS.js","assets/qr-CpWfZMu5.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-5b5wvsKx.js","assets/quiz-5qMPWZVi.js","assets/Rapport-rUeVEJXP.js","assets/Recommandations-D6s9sDdc.js","assets/regler-D6lVMcdf.css","assets/regler-DnWvhWS_.js","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-BLf-YpUN.js","assets/SalonFoyer-BKLPXoEM.js","assets/sceau-tQ2CyeHh.js","assets/secretariat-admin-DEwPSzEM.js","assets/Secretariat-BClJNTOB.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DO7DM8JV.js","assets/Signatures-CLrvrPdN.js","assets/SignerUnPdf-DqMAbCKQ.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-C2dFFdHg.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DAa7nf2D.js","assets/systeme-BT1eBXHN.css","assets/Tableau-DBCdpUos.js","assets/tableau-de-bord-donnees-Bgxelrmv.js","assets/temps-vzaoF17J.js","assets/Textes-DLpOzRbT.css","assets/Textes-t0RTg6VD.js","assets/tiroirs-B8TZrHq7.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-8BbO-sd2.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-DjK1WKzr.js","assets/TpeDePoche-CFu3RyPo.js","assets/Tresorerie-DRu49bPW.js","assets/Tresorerie-DZETscyM.css","assets/trone-71bu014M.css","assets/trone-DazX_Wco.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-B-wrSQ3W.js","assets/useClotureDuJour-DzCkkXfL.js","assets/visios-Cj1jd-lM.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CdU2o7Nk.js","assets/_admin-Dw6NAeE2.js","assets/_contrat-0I0_qv1U.js","assets/_piece-D4rrtPj6.js","assets/_reuni-BRkvObVF.js","assets/_shared-RUWS_dUJ.js","assets/_signature-DKHHw4Hq.js","assets/_ui-Brj7vXiE.js","assets/_ui-BrUDlmuM.css"];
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
