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
const BUILD = "20261203084908";
const A_GARDER = ["./","assets/Abonnements-CbbyCaNB.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-ku3ZJyap.js","assets/Academie-CR9NOxPF.js","assets/Acces-951ie_-i.js","assets/accord-des-nouvelles-pur-EffFNFC8.js","assets/afaire-BVKJubT_.js","assets/AFaire-DexPUJLR.js","assets/Agents-ClFBc2WN.js","assets/agents-donnees-iOYSmaxL.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-DaC7VRhU.js","assets/App-CLgv1jhp.js","assets/Appels-C8ImBUKi.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CDhLzn6W.js","assets/AtelierDesContenus-CBL3MIDw.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DFkgyCHy.js","assets/Aujourdhui-CMCuobVM.js","assets/Aujourdhui-D-vG4Mgc.css","assets/Aujourdhui-DAx0moHh.js","assets/auth-Bv2Kr21h.js","assets/avant-le-fauteuil-lecture-DzYMot-d.js","assets/AvantLeFauteuil-DVQMAr5_.js","assets/avis-fiches-CcTqwj-C.js","assets/avis-google-pont-0_4k6S6P.js","assets/AvisGoogle-CqMm4sc2.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-mPXGQv7V.js","assets/BadgeSuggere-csGeSAYz.js","assets/besoins-NlrDsFfh.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C5Ut2qkD.js","assets/bilan-B-bfPYR0.css","assets/bilan-Dc8QGMSU.js","assets/BilanMensuel-Duf9ZUDo.js","assets/Branches-CuCPnVV5.js","assets/bridges-DkAPSBnq.js","assets/browser-c3U3mMxj.js","assets/Caisse-Dk44m03u.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CTvErIQ2.js","assets/caisse-du-soir-WY_XG-md.js","assets/caisse-fluide-pur-D0dEonmn.js","assets/Caisses-CjMVGp3q.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BpC41Gaj.js","assets/campagnes-pur-CiP2a-_P.js","assets/Carnet-CKIxQTP-.js","assets/carte-BNljE-D6.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CrYo9sEl.js","assets/CartesCadeaux-CnOwztfO.js","assets/Catalogue-CJdu55ov.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-ojQjmm5F.js","assets/Cercle-7OIn4LXY.js","assets/certificat-LRNusHFB.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-aiXPzvfr.js","assets/chiffre-du-jour-pur-_ARpKGg5.js","assets/ChiffreDesPrestations-B3l2Tw29.js","assets/Classement-CdRx2G1n.js","assets/classement-D1GRmKGE.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BFXQBPUm.js","assets/cloture-du-jour-BbF8_MxO.js","assets/ClotureDuTiroir-BYn0tfrH.js","assets/Coffre-C_ahnwuq.js","assets/components-DXcTqhca.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-D1nqRR78.js","assets/Comptes-COu9fr8q.js","assets/compteur-des-remises-pur-DEMgmSmw.js","assets/consultation-CRW6QcWf.css","assets/consultation-DICfFBPW.js","assets/Consultations-B66bLyTl.js","assets/ConsultationsVisios-CvX7AN2i.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CtAtO1KU.js","assets/contexte-de-la-reponse-3SH6CyZ1.js","assets/Conversations-B1o32zf3.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Py5OZihB.js","assets/currency-Cd0clE4P.js","assets/Customers-kgaRqZ8x.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-YZv6zMf8.js","assets/dates-BpgKaUZ_.js","assets/DemanderAPerle-B3_8tkIW.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-DR0OrzX8.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BlekQJ_l.js","assets/Depenses-DWYgctTZ.js","assets/depenses-saisie-DP2T1Wgz.js","assets/devis-CdIRAvZk.css","assets/devis-D9V_9Q_F.js","assets/devis-remis-PdMk6eK1.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-JJurVtz0.js","assets/diagnostics-au-trone-CNvU_57s.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C6GHHf7Q.js","assets/dictee-pur-BNxYaEka.js","assets/Discussions-DVSOOCqe.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-D-FjvRib.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C5Xj1_jd.js","assets/Encaissements-HtLVvZrK.js","assets/EnDirect-L60wLokw.js","assets/enfants-CTdIXZ6m.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BqRaHito.js","assets/Engagements-DJ5b9OEh.js","assets/engagements-du-mois-zJPTjpSt.js","assets/EntreDeuxSeances-DHN1gE2P.js","assets/es-DyK-RcYX.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-hjUgpVs1.js","assets/facture-BuQyOMGn.js","assets/Factures-qlpShzPG.js","assets/FenetreDeLAgent-Eyufy5Mn.js","assets/FenetreDesCivilites-D83U9Fm7.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CsjWBX3V.js","assets/Fil-CuPNWceQ.js","assets/finances-C8x7Mn4-.css","assets/fon-BP-0k9oX.js","assets/fournisseurs-CM_LHUDb.js","assets/Fournisseurs-DN36XdNI.js","assets/foyer-CBl0N1n1.js","assets/Gerard-DkErU1gA.js","assets/gerard-donnees-DX7NkIU0.js","assets/Gerard-JJaGPAwD.css","assets/gestes-conversation-DG5nIQHG.js","assets/gestes-du-dossier-DTWuMEB7.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BX3U4RZH.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DbbLCsUJ.js","assets/ia-centre-IBIE-V3p.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-ChDkdneT.js","assets/index.es-g-KAEEKR.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C3EZLAVK.js","assets/jspdf.es.min-B_W1wFgC.js","assets/JustePrix-xOy8bNE-.js","assets/kkiapay-tbV8QabL.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-HxQpirGV.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-C2ohzXrz.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-OIzABxbc.js","assets/le-caissier-pur-DV_vPRzI.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BpbxGWd6.js","assets/LePoint-BvxYt10j.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-CK9n4nwz.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-De5YfS3L.js","assets/LettresAuDossier-D9FYgqGv.js","assets/LienMndPay-D6NjbxB-.js","assets/Marketing-B2SvlILj.js","assets/MarketingBranche-CqRIw1q0.js","assets/Marque--0REs8dt.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DNFdFtFj.js","assets/message-du-foyer-pur-DDqHm52n.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Ce1PHhB2.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BCXTPD5h.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Dn8np2y1.js","assets/objectifs-8x2H9YKp.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-CheK4dtm.js","assets/Occupation-DN4LWQ5V.css","assets/opale-plafond-pur-B3VTFH80.js","assets/opale-Vcsk0_QL.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-C6UenICQ.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-par-mtn-BrAgkVMU.js","assets/PaieParMtn-BHm9g1JY.js","assets/paliers-BFGZGjhQ.js","assets/Parametres-Bb-cf8b7.js","assets/parcours-BDOSE6kH.js","assets/Parrainages-CFSdUWRI.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DPQEPDEy.js","assets/pdf-C_mxTmjm.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-D20yqwAp.js","assets/Personnel-DTHKePbV.js","assets/photo-B6hsCNYE.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BRI88ije.js","assets/Pourboires-CHu4vfls.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Bu5JdUyp.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CmX29K6u.js","assets/Prets-CuRVf-Uc.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-iazv38KB.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BbpFSzNL.js","assets/previsions-pur-B-IvpnSe.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BqqIfYSr.js","assets/Projets-C5ptv95X.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-CQknvLMl.js","assets/purify.es-BwoZCkIS.js","assets/qr-Cyg1aTnB.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-D71XeKs7.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Nc9vjN3S.js","assets/Recommandations-D-Jgs3UA.js","assets/regler-CNH1QKNV.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-iCYqFWwq.js","assets/releve-des-avis-DLHdUvqE.js","assets/SalonFoyer-BoQFzTDB.js","assets/sceau-BlzjaCGv.js","assets/secretariat-admin-iJ2hz-i2.js","assets/Secretariat-B-BWEzSB.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-NjIOitSX.js","assets/SignerUnPdf-DhM6D8Rd.js","assets/Synthese-BvZ5Cnp4.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BTWi58ku.js","assets/systeme-BT1eBXHN.css","assets/Tableau-5bWrmgv_.js","assets/tableau-de-bord-donnees-B_NPL3-u.js","assets/temps-BkUqiNab.js","assets/Textes-Bs8vxfmT.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CeqgIOyb.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CmpzwllO.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CCb0yh_9.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-Dhot2YUG.js","assets/Tresorerie-BuYUTQeo.js","assets/Tresorerie-DZETscyM.css","assets/trone-C3iXyvjh.js","assets/trone-CaWg5It0.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Ca67E3t8.js","assets/useClotureDuJour-B0uY7i8f.js","assets/visios-KIOrZCY1.js","assets/Vitrine-BBbmTAT7.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-fvYmS6sA.js","assets/_contrat-IQOMLnBx.js","assets/_piece-CmR2ktFB.js","assets/_reuni-CSUMjjd-.js","assets/_shared-C1ycAy3P.js","assets/_signature-FZuxjDLr.js","assets/_ui-BrUDlmuM.css","assets/_ui-Ceo9sZr1.js"];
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
