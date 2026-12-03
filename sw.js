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
const BUILD = "20261203101702";
const A_GARDER = ["./","assets/Abonnements-Br5u9G4a.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-tthbChiZ.js","assets/Academie-DV2c56Ap.js","assets/Acces-CtgbOHwj.js","assets/accord-des-nouvelles-pur-BjhTQSqG.js","assets/afaire-DyYVn01g.js","assets/AFaire-k8cDeOcV.js","assets/agents-donnees-OqzoTgYn.js","assets/Agents-KDr6c4FM.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-C-aafxlh.js","assets/App-BVyX_1PA.js","assets/Appels-DDkAcGQh.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CZkF6T67.js","assets/AtelierDesContenus-BvTsBjHR.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Ci6okrHi.js","assets/Aujourdhui-Bb-8JxoU.js","assets/Aujourdhui-BC14CuxM.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-Dt2UpuZJ.js","assets/avant-le-fauteuil-lecture-DCxDeevA.js","assets/AvantLeFauteuil-DHzW9XwI.js","assets/avis-fiches-Dez9wnxX.js","assets/avis-google-pont-9pKYs_bO.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DFmi89K8.js","assets/BadgeEssai-BgyTmXz7.js","assets/BadgeSuggere-9n5bKr6t.js","assets/besoins-m5PQlEYY.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CJIwoPGL.js","assets/bilan-B-bfPYR0.css","assets/bilan-Bbg-b11K.js","assets/BilanMensuel-B-UVM0CZ.js","assets/Branches-D5Y5Kh1q.js","assets/bridges-BOPl4J_U.js","assets/browser-c3U3mMxj.js","assets/Caisse-5w_GBfVw.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-Cgrmbn0h.js","assets/caisse-du-soir--z6ZdN1Q.js","assets/caisse-fluide-pur-CFdZlf2o.js","assets/Caisses-CB-DBu7q.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bk2yafHz.js","assets/campagnes-pur-BPAuJqFm.js","assets/Carnet-Bf3kOM5G.js","assets/carte-BPp5gRge.js","assets/carte-_W_-xBPj.css","assets/CarteModal-tuPMtbjZ.js","assets/CartesCadeaux-DKIupKwf.js","assets/Catalogue-bQ9O4Eun.js","assets/CentreDeCommande-Cjli8tCN.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BJTm2Uv0.js","assets/certificat-BCYCcn1a.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-D3fPRS13.js","assets/chiffre-du-jour-pur-CiRWyTyG.js","assets/ChiffreDesPrestations-Dk2NghUv.js","assets/classement-COVGPj1w.js","assets/Classement-DB_2f0AY.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-CGEOxCIS.js","assets/cloture-du-jour-BnZKEOwn.js","assets/ClotureDuTiroir-CkKnxeAk.js","assets/Coffre-DBBpZDF5.js","assets/components-DBK_V3MZ.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-WfrGsm9p.js","assets/Comptes-CZYIcw3R.js","assets/compteur-des-remises-pur-Bi3kaFNw.js","assets/consultation-CRW6QcWf.css","assets/consultation-Dn_x_grH.js","assets/Consultations-ambWxDFO.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-JlrZMH4T.js","assets/consultNotes-CNccoxOY.js","assets/contexte-de-la-reponse-D66cBUiq.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DaxHB7wm.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Cd8dnEUz.js","assets/currency-Cd0clE4P.js","assets/Customers-Ce2wVnlq.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DEcWaQNE.js","assets/dates-vuOw28UI.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CLIcV4VT.js","assets/Demandes-CnRTBGkM.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DHQ-2tuK.js","assets/Depenses-B5rFiEia.js","assets/depenses-saisie-SoPqqhRC.js","assets/devis-CdIRAvZk.css","assets/devis-Cumkl1cz.js","assets/devis-remis-DoqUUyTn.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-KMLG08Uq.js","assets/diagnostics-au-trone-BW5ZTWZ2.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DvKqowjq.js","assets/dictee-pur-9Z1JWxfw.js","assets/Discussions-Dgy4W8LL.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SkNIUzm9.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DqE2pkUy.js","assets/Encaissements-C2oXy_eu.js","assets/EnDirect-CzjTNDg-.js","assets/enfants-B_pmlorw.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B3wIiOla.js","assets/Engagements-DdqQ0hFi.js","assets/engagements-du-mois-0X7ed-Iq.js","assets/EntreDeuxSeances-nsa3wFFz.js","assets/es-DVj3z6wy.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-DC3CtMlf.js","assets/facture-B7wW9Ax6.js","assets/Factures-C665yY7S.js","assets/FenetreDeLAgent-DigC2_O1.js","assets/FenetreDesCivilites-B4DKSry1.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BKvCw-K7.js","assets/Fil-68ltsphM.js","assets/finances-C8x7Mn4-.css","assets/fon-BNCk08Ua.js","assets/Fournisseurs-Bbgu-tfo.js","assets/fournisseurs-BOhVaEaB.js","assets/foyer-WP5E52Uh.js","assets/gerard-donnees-BWEolau_.js","assets/Gerard-DY55Z7cG.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-BcTJuPEm.js","assets/gestes-du-dossier-cyX14Skh.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BeAzfAa3.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Dk-GRuXE.js","assets/ia-centre-DMH2JTuA.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Dh83NnsM.js","assets/index.es-BHy0sigq.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BBBihIO-.js","assets/jspdf.es.min-HdMol_AD.js","assets/JustePrix-rwW6Y__t.js","assets/kkiapay-BjYQwxzC.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-BToHl0L8.js","assets/LaJournee-BLbNri9J.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-yp3su4hc.js","assets/le-caissier-pur-DNyGsS6S.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-I57sMtLL.js","assets/LePoint-B_HurXA0.css","assets/LePoint-DzQJbXeK.js","assets/les-paiements-B6FYEBGW.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-x0Q6eGXj.js","assets/LettresAuDossier-BEb9dCdW.js","assets/LienMndPay-cA_GrRUg.js","assets/Marketing-axKyztTi.js","assets/MarketingBranche-BlfSVyRI.js","assets/Marque-Cx4zvY-Z.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CenNWEKk.js","assets/message-du-foyer-pur-pa_LlzHA.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dha-c1AK.js","assets/momo-C2ZVfV9J.js","assets/MonMois-DaOSS8hZ.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-0RQ6_kot.js","assets/objectifs-BSL7PdpE.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-BGzXIf2V.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CTyF5KMg.js","assets/opale-plafond-pur-BxyPAEtS.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-C-lINYXZ.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-par-mtn-Btd4GBhX.js","assets/PaieParMtn-CuGgmR_r.js","assets/paliers-yUQ_iIA_.js","assets/Parametres-0LWtnQKs.js","assets/parcours-CWarGdah.js","assets/Parrainages-DSB49clb.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BsnqQwwe.js","assets/pdf-G-G45lYB.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-1jJam8aq.js","assets/Personnel-CUzKJIze.js","assets/photo-CdZ77knk.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-HuXVflNU.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DJzrZzvm.js","assets/Predictions-D9SDJ_Qo.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DZffLiyc.js","assets/Prets-DfgORJre.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BqetA_5A.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-IVoebJR_.js","assets/Previsions-Xzeng4nG.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-C5Vazr9w.js","assets/Projets-COO7WDEE.css","assets/projets-Hu8p5qxh.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-BZ7CO5Rs.js","assets/purify.es-BwoZCkIS.js","assets/qr-KKsiPDtd.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CO7jyDff.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CBCF8PWW.js","assets/Recommandations-CD5nLmQA.js","assets/regler-DdNtjCaD.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-B6CwxrF1.js","assets/releve-des-avis-CQ1PauQ-.js","assets/SalonFoyer-DqOmUneN.js","assets/sceau-BK482HdH.js","assets/secretariat-admin-CFKao3q5.js","assets/Secretariat-corAVgP2.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-DcAnZAq3.js","assets/SignerUnPdf-Dr9fomHx.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-YYyG4bw8.js","assets/SyntheseGraphes-CCpvTVsm.js","assets/systeme-BT1eBXHN.css","assets/Tableau-AkaTojjv.js","assets/tableau-de-bord-donnees-DUOgaIwB.js","assets/temps-DV8hWm7x.js","assets/Textes-CbDpkdYV.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DdkyB3mI.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-eJE0t9wS.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-rpKgYxfU.js","assets/TpeDePoche-svjpBn_9.js","assets/Tresorerie-CTdxK41s.js","assets/Tresorerie-DZETscyM.css","assets/trone-DjOF5_IE.js","assets/trone-WcohlMoz.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-YgzubxAY.js","assets/useClotureDuJour-CoGXkM7v.js","assets/visios-C1buvcly.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CcSgwDbu.js","assets/_admin-B81XXG5e.js","assets/_contrat-DGNzkzbI.js","assets/_piece-DKxAhegb.js","assets/_reuni-B8k2MHX5.js","assets/_shared-uM9ZbNQi.js","assets/_signature-BjJHWMqG.js","assets/_ui-Baxfy3xP.js","assets/_ui-BrUDlmuM.css"];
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
