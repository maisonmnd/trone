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
const BUILD = "20261202082446";
const A_GARDER = ["./","assets/Abonnements-CWkAemBd.js","assets/abonnements-D2Jrfs9R.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DJG59QRE.js","assets/Acces-Djh3YTZg.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-C8bXvVQ9.js","assets/afaire-Cj_FMXYa.js","assets/Agents-4RqAkkMa.js","assets/agents-donnees-BAgRX2w3.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-CLai2rX9.js","assets/App-BVf1ZiYl.js","assets/Appels-DCbNyu6a.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CwaJgd50.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Dar4IbNp.js","assets/Audience-bfYkY06H.js","assets/Aujourdhui-D-vG4Mgc.css","assets/Aujourdhui-rS1q88_P.js","assets/Aujourdhui-s-sZuo74.js","assets/auth-Sfg30UAx.js","assets/avant-le-fauteuil-lecture-_Km6gijU.js","assets/AvantLeFauteuil-CH1bapn0.js","assets/avis-fiches-D5aQ-CkF.js","assets/avis-google-pont-Bey15fj1.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-OPWziPPq.js","assets/BadgeEssai-BVcH23yE.js","assets/BadgeSuggere-CPucPj4k.js","assets/besoins-C6CxYo-z.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CwRnVlYT.js","assets/bilan-B-bfPYR0.css","assets/bilan-BJriREK6.js","assets/BilanMensuel-IgoM9gXm.js","assets/Branches-PMcOCV8v.js","assets/bridges-BFMrwpJ9.js","assets/browser-c3U3mMxj.js","assets/Caisse-C5hS1Xg5.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-C8mhWYvj.js","assets/caisse-du-soir-BHtsd2HK.js","assets/caisse-fluide-pur-MWwUDYkz.js","assets/Caisses-BHOuWSMu.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DPbQKPxk.js","assets/campagnes-pur-ByRrllca.js","assets/Carnet-BzKcFZUN.js","assets/carte-BrtzKPl7.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Dm0xiYz6.js","assets/CartesCadeaux-mHu1FlAJ.js","assets/Catalogue-C34VN2gw.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-DwC2P6fM.js","assets/Cercle-Df9LaAuW.js","assets/certificat-Cbm2FG6M.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-xmS9sJ5X.js","assets/chiffre-du-jour-pur-BzDOsE8U.js","assets/ChiffreDesPrestations-BlzU5bpL.js","assets/classement-DHCTYwpt.js","assets/Classement-i4hmB2Zg.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BM92CKmq.js","assets/cloture-du-jour-BDBAfi19.js","assets/ClotureDuTiroir-DZX_4OcP.js","assets/Coffre-BOtzM2Te.js","assets/components-CnuGSIdL.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-B1YtYWPT.js","assets/Comptes-KLSgkLaW.js","assets/consultation-CRW6QcWf.css","assets/consultation-E6n3jGeV.js","assets/Consultations-B2MhkjEE.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-JL6fcnc7.js","assets/consultNotes-K4YCmXKz.js","assets/contexte-de-la-reponse-BvdwV-_X.js","assets/Conversations-CQsVMx6f.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-YnO461QL.js","assets/currency-Cd0clE4P.js","assets/Customers-BxgUhEcc.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CONMUbWR.js","assets/dates-BZOXlwfR.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DgJcauJl.js","assets/Demandes-hiEDxQGb.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-eC0x4Hs-.js","assets/Depenses-gXktm7OL.js","assets/depenses-saisie-BdCxvw0N.js","assets/devis-CdIRAvZk.css","assets/devis-DfNYvpH-.js","assets/devis-remis-CaWqHERQ.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-C1urOU9c.js","assets/diagnostics-au-trone-CqjeNX3_.js","assets/Dictee-7BN-JfpE.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-BVCH51GH.js","assets/Discussions-DCOF18CI.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-B8wC3nmv.js","assets/Encaissements-C77m_Llf.js","assets/EnDirect-CzFtcPhT.js","assets/enfants-Der-xgXy.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CQMGTKEd.js","assets/Engagements-DahH9NKc.js","assets/EntreDeuxSeances-Crrve7Id.js","assets/es-wFJNcvIR.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-BiocOykK.js","assets/facture-o-D6flxg.js","assets/Factures-Bt1b6Gv2.js","assets/FenetreDeLAgent-Drx-O_8K.js","assets/FenetreDesCivilites-B5U33iio.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DcRSaoFg.js","assets/Fil-C0BSlWKw.js","assets/finances-C8x7Mn4-.css","assets/fon-Cn7JgBsG.js","assets/Fournisseurs-CzdJGNGn.js","assets/fournisseurs-DzM6KA6o.js","assets/foyer-BMkGKA9c.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-CrBiPur6.js","assets/gerard-donnees-Ddaz--KS.js","assets/gestes-conversation-B-BjECX7.js","assets/gestes-du-dossier-QsOgEmrn.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Hj1cWp4M.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-a2NM5R6S.js","assets/ia-centre-DSTP4fzl.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-DzzlBFnl.js","assets/index.es-C6loRF84.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B_btjzre.js","assets/jspdf.es.min-5ZPGpWyS.js","assets/JustePrix-lC0nwUfp.js","assets/kkiapay-4UonsRWd.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-CfZKyPf2.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DxZ2bC6D.js","assets/le-caissier-pur-Cf4zWXh8.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-BCxt_a-J.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-i3PLMf8I.js","assets/LettresAuDossier-BTfgHyYy.js","assets/LienMndPay-Diu7uEHb.js","assets/Marketing-CxR3zXtJ.js","assets/MarketingBranche-xCiE2vbn.js","assets/Marque-ZhH0DTDn.js","assets/MesPourboires-C4h77y7k.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-LDbkoZxW.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-VW_13IfS.js","assets/momo-C2ZVfV9J.js","assets/MonMois-DSx_RGZV.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-B3OwIIIA.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-wKIsMiP7.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-zR3Ct4sc.js","assets/opale-M56TNUeu.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-CNrWj0cX.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-CaTdbBH9.js","assets/PaieParMtn-FvbE7zln.js","assets/paliers-HSvaIW-a.js","assets/Parametres-Yj7MiCTr.js","assets/parcours-UZSeIcXY.js","assets/Parrainages-DD0nhmXX.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-FDSxoDZE.js","assets/pdf-BaWT81ba.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BTJYkjX7.js","assets/Personnel-DnHgrmlp.js","assets/photo-D_qjA-5I.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DYfEluk5.js","assets/Pourboires-CMDAAS4O.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-7scONI0f.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-SVyw1wen.js","assets/Prets-ORXa9dFI.js","assets/PrevisionDuMois-C7-s6MPR.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DdpcK-HB.js","assets/previsions-pur-SFOnbSU1.js","assets/processus-pur-R6U5QcCi.js","assets/projets-B2VMcTUv.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/Projets-sFN9KOlM.js","assets/protocoles-DWXOVhx5.js","assets/purify.es-BwoZCkIS.js","assets/qr-DY0QCTfH.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-YkoadA7B.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CH02l8lN.js","assets/Recommandations-DlVQrZne.js","assets/regler-DgFGJgUq.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/releve-des-avis-Cua7vrxa.js","assets/SalonFoyer-BEpSbdLI.js","assets/sceau-B50QVZhO.js","assets/secretariat-admin-Dfqa4yj-.js","assets/Secretariat-CO6nt4VV.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-CwAnEnlu.js","assets/SignerUnPdf-C__K3dEn.js","assets/Synthese-BV41lHSs.js","assets/SyntheseGraphes-VjOEfuEs.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B5r0cSSY.js","assets/tableau-de-bord-donnees-2Ql0wkwP.js","assets/temps-BEBzkb7l.js","assets/Textes-BKs8sxJB.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-Bh3nfGhS.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-CykFpLe-.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-B66idrgl.js","assets/trone-DpSzMzv_.css","assets/trone-DZM1Rg1V.js","assets/useAudiences-1eDDL4Us.js","assets/useClotureDuJour-DcJ4XxJY.js","assets/visios-DWe5NoUU.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DZt9dJ0o.js","assets/_admin-H3jvAsad.js","assets/_contrat-esilTlCm.js","assets/_piece-C0YMDF6C.js","assets/_reuni-BgcQhGRh.js","assets/_shared-CFzPaH0d.js","assets/_signature-Cl_ydmMM.js","assets/_ui-BrUDlmuM.css","assets/_ui-DPpHTA0G.js"];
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
