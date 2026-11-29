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
const BUILD = "20261129142814";
const A_GARDER = ["./","assets/abonnements-C89V6rnV.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-sAxPMKfy.js","assets/Academie-Buv9HjxW.js","assets/Acces-O6UwkZr8.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/afaire-C3bjX_r9.js","assets/AFaire-CR8jbdu8.js","assets/agents-donnees-Y6NH0Rto.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-nNWHvWtw.js","assets/Analytics-DDvi46MJ.js","assets/App-MrqHn7M2.js","assets/Appels-D74L1PUB.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CoUCcxWC.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-1y3kBytH.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-tZuOhazQ.js","assets/Aujourdhui-DgpquqX4.js","assets/auth-Dp0Zb5uc.js","assets/avant-le-fauteuil-lecture-BFplfULg.js","assets/AvantLeFauteuil--jI5Issq.js","assets/avis-fiches-e2A5afhg.js","assets/avis-google-pont-VgxW_e2G.js","assets/AvisGoogle-D8PwgNgE.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DbzlN_v-.js","assets/BadgeSuggere-qsBDVuxo.js","assets/besoins-BSJWm0oW.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-x1GJGBE-.js","assets/bilan-B-bfPYR0.css","assets/bilan-CE77lgSj.js","assets/BilanMensuel-CNo3U_0H.js","assets/Branches-xJFmwMbl.js","assets/bridges-D4AVXRpQ.js","assets/Caisse-ByuvfdZ9.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-O2_WpN5T.js","assets/caisse-du-soir-bJ3M8Uaw.js","assets/caisse-fluide-pur-CJLxOFz_.js","assets/Caisses-Dmhh9XRj.js","assets/Calendrier-D4ZGoQZa.js","assets/campagnes-pur-BUo40S8O.js","assets/Carnet-B2nqRYMd.js","assets/carte-CyIzI98P.js","assets/carte-_W_-xBPj.css","assets/CarteModal-hm9u49rk.js","assets/CartesCadeaux-DeH0JwYv.js","assets/Catalogue-DTa8WUV9.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-OymbC0-e.js","assets/Cercle-C9_pDNEw.js","assets/certificat-Dfk9Dy83.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-Bjg-mASb.js","assets/chiffre-du-jour-pur-CqPZxODU.js","assets/ChiffreDesPrestations-B87NGvvO.js","assets/classement-BFKUTVsJ.js","assets/Classement-kv_hhVyJ.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/client-8IOOmAkp.js","assets/cloture-du-jour-Bt78U81u.js","assets/ClotureDuTiroir-BNCnNPkL.js","assets/Coffre-BcWnITOY.js","assets/components-DDO8c9-b.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CZxEYNUq.js","assets/Comptes-CUXHPh_F.js","assets/consultation-BEE-5p8y.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DiE-2_mG.css","assets/Consultations-DoUIIYgK.js","assets/consultNotes-77CaZYRS.js","assets/contexte-de-la-reponse-bdlsDfxs.js","assets/Conversations-CE9lhYxW.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BXaSbIPT.js","assets/currency-Cd0clE4P.js","assets/Customers-BxH44NmD.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-itfdxYFZ.js","assets/dates-CPSUfSdh.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-ui_oWFMe.js","assets/Demandes-Da7rwJsZ.js","assets/DepenseEnUnePhrase-B7LzK50I.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-DbWFOfZF.js","assets/depenses-saisie-B2j347Em.js","assets/devis-CdIRAvZk.css","assets/devis-EGV0j_Mv.js","assets/devis-remis-C7aeHBw8.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-4XRwlSkI.js","assets/diagnostics-au-trone-Bn5nIUz9.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CWENvslV.js","assets/dictee-pur-Bf0ZadgJ.js","assets/Discussions-COucdWXj.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BzBiOfGq.js","assets/Encaissements-BsFX8fSv.js","assets/EnDirect-qbFIBWgY.js","assets/enfants-Uxdhs6Pu.js","assets/Engagements-BPkwV8Kn.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CY1wND7Z.js","assets/EntreDeuxSeances-DwTE3Tbl.js","assets/es-Bsv6Hme_.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-CWtFiss9.js","assets/facture-Zx-0N0hK.js","assets/Factures-UkECBuKX.js","assets/FenetreDeLAgent-DJJINOCc.js","assets/FenetreDesCivilites-BFEe3bOk.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CDhxaQyK.js","assets/Fil-Cv_8d6pP.js","assets/finances-C8x7Mn4-.css","assets/fon-Cjx5Dwzl.js","assets/Fournisseurs-B4jYam-S.js","assets/fournisseurs-C--4M1qU.js","assets/foyer-BElGRY0T.js","assets/gerard-donnees-Dhd2vp2W.js","assets/Gerard-DZ7WyAMk.js","assets/Gerard-lGKehvgG.css","assets/gestes-conversation-CJRqfT0A.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DdegYtCP.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-ExpZYMPp.js","assets/ia-centre-CDqYNblF.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-Blvjt_ZL.js","assets/index.es-DjIeE6kd.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DQW2Zlzz.js","assets/jspdf.es.min-Vy0wP5Ri.js","assets/JustePrix-x9u2-syj.js","assets/kkiapay-BGYEZpLZ.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-DpK1qJGW.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-XLaErMYw.js","assets/le-caissier-pur-xExFh8BK.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-k2Oy0Ym3.js","assets/LesPaiements-BGQx0ZTD.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CCa6jdL5.js","assets/LienMndPay-BMgM6jQt.js","assets/Marketing-2w9lETfh.js","assets/MarketingBranche-UBw7BmC4.js","assets/Marque-yYxmbl_0.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DGLM4Xym.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DUuMi7U1.js","assets/momo-C2ZVfV9J.js","assets/MonMois-P9fzWU3V.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CqxV0Uq4.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-H9DdxEK7.js","assets/opale-D2nmpQc7.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-DtIL4IzD.js","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-CZS4fAkT.js","assets/PaieParMtn-BvS5gUcu.js","assets/paliers-DENrXifE.js","assets/Parametres-YHyNmjnH.js","assets/parcours-bGVKiN1n.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-Pir5NDz4.js","assets/PassageAvantLeFauteuil-AoY5zCO8.js","assets/pdf-ivRk8SVK.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-DAVXGsSs.js","assets/Personnel-BGdjO36h.js","assets/photo-Bknr6uGu.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-qrM0q5gg.js","assets/Pourboires-BP3kJtX8.js","assets/Predictions-CM-8fIl7.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CA6xppmM.js","assets/Prets-B4_B-jD5.js","assets/PrevisionDuMois-Bx-viTdN.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Bb1_bUNT.js","assets/previsions-pur-CFwN9MMF.js","assets/processus-pur-R6U5QcCi.js","assets/projets-BGFoAz9u.js","assets/Projets-CkUuPUEy.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-DIY2O5Uj.js","assets/purify.es-BwoZCkIS.js","assets/qr-DFlyrhQu.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B6lh7PWc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BGfSVkzq.js","assets/Recommandations-Bkk3lP_v.js","assets/regler-DOP6cSmW.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-DpDl_JHS.js","assets/SalonFoyer-JVQNj5sk.js","assets/sceau-Djvb5Z24.js","assets/secretariat-admin-BX1tHnFZ.js","assets/Secretariat-BH09KTxj.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-D98qC_fb.js","assets/SignerUnPdf-DX4yBtz1.js","assets/Synthese-CtZhZXl4.js","assets/SyntheseGraphes-BSKUOGGr.js","assets/systeme-TPy-pF7j.css","assets/Tableau-Bz7DN1NN.js","assets/temps-4hbUecgb.js","assets/Textes-DLpOzRbT.css","assets/Textes-_SqJ0iRG.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-ClOMOfOh.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-TRi6fh4_.js","assets/TpeDePoche-BkNw7FY2.js","assets/trone-C-IQzPXk.css","assets/trone-d19OZkS5.js","assets/useAudiences-DgWewkRC.js","assets/useClotureDuJour-CfXhkpP8.js","assets/visios-DpnnePmY.js","assets/Vitrine-BDmfBchK.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-DH5maXWQ.js","assets/_contrat-B_2oUrU5.js","assets/_reuni-BZ-O_8iR.js","assets/_shared-B9RfLUtQ.js","assets/_signature-CrU12cER.js","assets/_ui-BrUDlmuM.css","assets/_ui-Dcvv18AG.js"];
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
