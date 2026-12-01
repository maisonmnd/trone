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
const BUILD = "20261201125721";
const A_GARDER = ["./","assets/abonnements-CdKkf0uh.js","assets/Abonnements-DPufcBMI.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Bddo0rgJ.js","assets/Acces-C8PmWOYs.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/afaire-C-NOc0-V.js","assets/AFaire-jEF-Ya3I.js","assets/Agents-BomehefM.js","assets/agents-donnees-D_zMTpRb.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-C_jfEvuA.js","assets/App-puP6Tfhw.js","assets/Appels-T6h2YqcM.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BDXkexVA.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-BMLGovt_.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CXmcIed6.js","assets/Aujourdhui-N0IrhpeB.js","assets/auth-BbunzFRi.js","assets/avant-le-fauteuil-lecture-CxA1ElvV.js","assets/AvantLeFauteuil-DL-GmqEb.js","assets/avis-fiches-BPwAwM-q.js","assets/avis-google-pont-TvsPPSfk.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-RqfnDQzk.js","assets/BadgeEssai-CMZsTbev.js","assets/BadgeSuggere-Cfx3HyYg.js","assets/besoins-DKcZg3jX.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BUc5SghK.js","assets/bilan-B-bfPYR0.css","assets/bilan-Dxrfs7Nw.js","assets/BilanMensuel-DWtd8LMZ.js","assets/Branches--6kGkGO8.js","assets/bridges-BHPcuqk0.js","assets/browser-c3U3mMxj.js","assets/Caisse-AM9hFLi3.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DJFOZ_oq.js","assets/caisse-du-soir-mEYRMDqg.js","assets/caisse-fluide-pur-DD842aAy.js","assets/Caisses-B42eGGoz.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Dawyt0oK.js","assets/campagnes-pur-D17xdM01.js","assets/Carnet-pkB9CELp.js","assets/carte-DeYBdR87.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BHYCKTLK.js","assets/CartesCadeaux-otm0Kb1P.js","assets/Catalogue-Bc0JLEYK.js","assets/CentreDeCommande-DMxES4_i.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Cf7d1Hev.js","assets/certificat-DjV1m0of.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-DOLtgy41.js","assets/chiffre-du-jour-pur-BhRxPebO.js","assets/ChiffreDesPrestations-m5TqhaWE.js","assets/classement-GkRqOfaL.js","assets/Classement-iOEK7r6b.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-C-8-Lnjh.js","assets/cloture-du-jour-CrBlnvaR.js","assets/ClotureDuTiroir-BsafKNYD.js","assets/Coffre-Cl6_t5s9.js","assets/components-BoNlZfV_.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-jji1QhbU.js","assets/Comptes-DeTusarJ.js","assets/consultation-CIn2H-Yo.js","assets/consultation-CRW6QcWf.css","assets/Consultations-D0KUkGF0.js","assets/Consultations-DiE-2_mG.css","assets/consultNotes-Bu6s80jt.js","assets/contexte-de-la-reponse-AnED5scw.js","assets/Conversations-BycTPIB_.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DHiXEIcT.js","assets/currency-Cd0clE4P.js","assets/Customers-CDkEpZmU.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-qa-0Q9gn.js","assets/dates-CUb2ED2F.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BpTlS1W4.js","assets/Demandes-DTtWhH3L.js","assets/DepenseEnUnePhrase-BhidY4wj.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-jtyzxs7H.js","assets/depenses-saisie-yBdR77I9.js","assets/devis-CdIRAvZk.css","assets/devis-CNVXTE6R.js","assets/devis-remis-04BM99a3.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BuqWLYUE.js","assets/diagnostics-au-trone-BUuKvUSD.js","assets/Dictee-BRG0CQGh.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CIbuENjK.js","assets/Discussions-COpHJpWW.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Cxit6RrO.js","assets/Encaissements-BAx5a7ja.js","assets/EnDirect-BNONu9MQ.js","assets/enfants-DsTdTXZn.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BD3-E_94.js","assets/Engagements-DO9RbZIK.js","assets/EntreDeuxSeances-K70ZGjGN.js","assets/es-CWlruBCC.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-DsB9PdOx.js","assets/facture-B0rVevLD.js","assets/Factures-ICYvWQAh.js","assets/FenetreDeLAgent-C7N7-Lqr.js","assets/FenetreDesCivilites-DVYqJcC_.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BQQOeH5k.js","assets/Fil-5lmlTRhw.js","assets/finances-C8x7Mn4-.css","assets/fon-BSixuvvt.js","assets/fournisseurs-B8gv5avy.js","assets/Fournisseurs-ZdFrgXkY.js","assets/foyer-B-bCNDW1.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-CnsiCWRE.js","assets/gerard-donnees-dbAJLfVh.js","assets/gestes-conversation-BSjFNqhe.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-W1HAE3j5.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-ne4t9Hiy.js","assets/ia-centre-BFyoAImY.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-Ol72sPvJ.js","assets/index.es-BEpr36T1.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-rNnAjY-x.js","assets/jspdf.es.min-RWG3Q4Qx.js","assets/JustePrix-CVPoBkg2.js","assets/kkiapay-DJWBvVmO.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-B_YwPFgi.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Dt4O53iY.js","assets/le-caissier-pur-DszSjbqU.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-C_UN_04A.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CI2Qa-9m.js","assets/LettresAuDossier-D3flyzLT.js","assets/LienMndPay-tqhdbDZ7.js","assets/Marketing-CPYuJ46Y.js","assets/MarketingBranche-CVaGg20s.js","assets/Marque-me3M9NqC.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-lfCDDwjm.js","assets/MesTaches-BVP4261n.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BuMlpn22.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BRaT5HmR.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DwNCp6Lu.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-n7t77_9N.js","assets/opale-u3ylWgKC.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-C1WRYmHq.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-DYKU1LSh.js","assets/PaieParMtn-BV004WEF.js","assets/paliers-miu9fJJv.js","assets/Parametres-zzWA_c_s.js","assets/parcours-DTFmgasy.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-t9SQwg5d.js","assets/PassageAvantLeFauteuil-BtUH-4Y9.js","assets/pdf-De1vw8xU.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-SZMJh3XE.js","assets/Personnel-CZRWiwuc.js","assets/photo-Dnb9Cp1K.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BWpnjWZV.js","assets/Pourboires-B5g-YA9P.js","assets/Predictions-BawmPfsT.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CfyefG14.js","assets/Prets-B99_TCU9.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-yHvpAOqZ.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-ByqxzmxK.js","assets/previsions-pur-Xz7yZX4v.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-C9JwXtJ1.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/projets-TPdf1uKn.js","assets/protocoles-D4iHx-eY.js","assets/purify.es-BwoZCkIS.js","assets/qr-CuctvuK_.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-MZCaONug.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CJXBAtyt.js","assets/Recommandations-BHeDakvn.js","assets/regler-DVB8DCRa.css","assets/regler-E4WE10h1.js","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-BtMThTeY.js","assets/SalonFoyer-DIibu8yg.js","assets/sceau-BUIgRil7.js","assets/secretariat-admin-yZH4UbSf.js","assets/Secretariat-BVWtHQV1.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-n-fwJLQM.js","assets/SignerUnPdf-Ckbyfyu6.js","assets/Synthese-lPwv99vI.js","assets/SyntheseGraphes-ryM5AFbe.js","assets/systeme-BT1eBXHN.css","assets/Tableau-mcTNFIiP.js","assets/temps-jraqc9Wh.js","assets/Textes-BZrfaqnb.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DYIewe3Y.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-DLfpyOcT.js","assets/TpeDePoche-BU9iNZhI.js","assets/trone-DkKA9Vkb.js","assets/trone-MLyznAlc.css","assets/useAudiences-Bi9bE4Gn.js","assets/useClotureDuJour-BpDaervn.js","assets/visios-CJROHjDP.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-WpHkTqYf.js","assets/_admin-BQOJ3l_P.js","assets/_contrat-B-vbuFf2.js","assets/_piece-Bkxl25pT.js","assets/_reuni-BfCjf-iy.js","assets/_shared-DPHIIBb2.js","assets/_signature-DSyAQ5SJ.js","assets/_ui-BrUDlmuM.css","assets/_ui-D0ZC8L0L.js"];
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
