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
const BUILD = "20261202082417";
const A_GARDER = ["./","assets/abonnements-CRPQy4Cs.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-onA2Km8a.js","assets/Academie-BNrx_VHc.js","assets/Acces-BN6mbUaE.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-BW4UT1p5.js","assets/afaire-D_OB8Iyw.js","assets/Agents-BF7fRS3z.js","assets/agents-donnees-Bsibfby_.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-C6cS-UiO.js","assets/App-DvUvGw9a.js","assets/Appels-B8DZO4nd.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BljulNwZ.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-BJVHGZT5.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Dh7kyOHV.js","assets/Aujourdhui-C8EeA-lp.js","assets/Aujourdhui-CSsiA-J4.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-BLuxlJts.js","assets/avant-le-fauteuil-lecture-B4GNwREO.js","assets/AvantLeFauteuil-BKvHIW0R.js","assets/avis-fiches-kDPED3Nc.js","assets/avis-google-pont-CKzBcPIF.js","assets/AvisGoogle-B0azMPFg.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BRuuaw6n.js","assets/BadgeSuggere-vezWE9ic.js","assets/besoins-Ct9mSEoa.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CptCxlWn.js","assets/bilan-B-bfPYR0.css","assets/bilan-COFlj2MH.js","assets/BilanMensuel-CAtgHkvW.js","assets/Branches-CXkT8Oqr.js","assets/bridges-bE9nC7ls.js","assets/browser-c3U3mMxj.js","assets/Caisse-CqXJht67.js","assets/caisse-du-jour-pur-C0ZrN5sP.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-Dm4ueFAh.js","assets/caisse-fluide-pur-Cbgdo7OT.js","assets/Caisses-yh1wuhOv.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D3cMu5jh.js","assets/campagnes-pur-D_-DXh2w.js","assets/Carnet-uczpDggB.js","assets/carte-CPhN37i9.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BcC6LJth.js","assets/CartesCadeaux-DY01rO66.js","assets/Catalogue-7YUwHulA.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-sm5IR040.js","assets/Cercle-CANcja8s.js","assets/certificat-B9O0BrkC.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CvRnaUgn.js","assets/chiffre-du-jour-pur-fjFlRuxn.js","assets/ChiffreDesPrestations-D23p6n79.js","assets/classement-Bsjf4IFj.js","assets/Classement-DGWedPkz.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-C1F97wrC.js","assets/cloture-du-jour-C_0pQAUF.js","assets/ClotureDuTiroir-CldXkBy5.js","assets/Coffre-mQBlNav_.js","assets/components-y8HXlQmD.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BB_lVi_W.js","assets/Comptes-D8ZUjJ9m.js","assets/consultation-auAoTIxC.js","assets/consultation-CRW6QcWf.css","assets/Consultations-EF1gDUiC.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-pBeGiNL2.js","assets/consultNotes-D5rnLv9z.js","assets/contexte-de-la-reponse-C87Ac6Ju.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-_MhJneyC.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CsHHxJ2g.js","assets/currency-Cd0clE4P.js","assets/Customers-CIsXfrnf.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DeXJ3ehY.js","assets/dates-CfZ39tEK.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-SL67p_O7.js","assets/Demandes-DtpPxqHK.js","assets/DepenseEnUnePhrase-B3y7qBeQ.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BqCZvUgu.js","assets/depenses-saisie-NJkBkUjK.js","assets/devis-Bg0kPJyy.js","assets/devis-CdIRAvZk.css","assets/devis-remis-Cxx86GG-.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DyXAh_Mj.js","assets/diagnostics-au-trone-Bc_B1aqL.js","assets/Dictee-BKWSwFmE.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-BqTFwQck.js","assets/Discussions-B_c-kvo1.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C9V3fXKF.js","assets/Encaissements-C85Ka6hj.js","assets/EnDirect-CNA9eplh.js","assets/enfants-Dv-K3CPd.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CA3advkA.js","assets/Engagements-IaQhjAxq.js","assets/EntreDeuxSeances-CtOxEdZ2.js","assets/es-O26Adm9N.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-B6Wukt-0.js","assets/facture-DCxAxFio.js","assets/Factures-D4T83yiL.js","assets/FenetreDeLAgent-Guz9tmK5.js","assets/FenetreDesCivilites-DYfs5Yoh.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DeOMI59s.js","assets/Fil-pi4Mq9bF.js","assets/finances-C8x7Mn4-.css","assets/fon-DI3LiTsu.js","assets/Fournisseurs-DWn1mxtj.js","assets/fournisseurs-_C4Kgrcc.js","assets/foyer-sGGvxweD.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-Cnl1IMRU.js","assets/gerard-donnees-DH65kM_6.js","assets/gestes-conversation-Dk0Y0tlv.js","assets/gestes-du-dossier-7B_bLYul.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BFj_obWu.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Be6T_CqB.js","assets/ia-centre-DLZ7-5T2.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-CT0JXuQ2.js","assets/index.es-Bf5bRl6Z.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D_yiTqzf.js","assets/jspdf.es.min-C5ub6t03.js","assets/JustePrix-B7bLul5d.js","assets/kkiapay-BLJDdpa_.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-CkYUPQhP.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-WBOCNg62.js","assets/le-caissier-pur-B4gSK8l6.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-D8s5oa4h.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-xgpoNmGh.js","assets/LettresAuDossier-DQywMHTN.js","assets/LienMndPay-FWP4udew.js","assets/Marketing-Ck_ODDga.js","assets/MarketingBranche-DzPZHBC-.js","assets/Marque-ag56-HFb.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DNt3NcFn.js","assets/message-du-foyer-pur-B1pc-fdM.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Wpf-AbOg.js","assets/momo-C2ZVfV9J.js","assets/MonMois-D6rYyDcN.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DrPdN0rU.js","assets/objectifs-BuPM1zdf.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-BoTsUiRI.js","assets/Occupation-DN4LWQ5V.css","assets/opale-B9vSrSfP.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-CgZM6-s0.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-k20SKIUX.js","assets/PaieParMtn-lXo5Q66q.js","assets/paliers-DfnfldzK.js","assets/Parametres-DbUCE-TQ.js","assets/parcours-BJGY7Zeq.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-xtkK95Fj.js","assets/PassageAvantLeFauteuil-DGCQnDxU.js","assets/pdf-DwovZv_J.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Cbs5p4j_.js","assets/Personnel-BtQLYeLG.js","assets/photo-CIxDtXPi.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-B0Y1nUEo.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-InGC_GN_.js","assets/Predictions-BaK3JBQz.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BABPB5xd.js","assets/Prets-q00QBulo.js","assets/PrevisionDuMois-DJ2tw1LE.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CDmv1-1v.js","assets/previsions-pur-CfDim4NN.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-BuEUWGSS.js","assets/projets-CEyrucDD.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-BuRqxpNe.js","assets/purify.es-BwoZCkIS.js","assets/qr-CqJ6iZpa.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CmrD47e3.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BZd3FHk2.js","assets/Recommandations-QZT4el8a.js","assets/regler-B3flP0TZ.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/releve-des-avis-D5oTCl5k.js","assets/SalonFoyer-uLPErPgB.js","assets/sceau-Dnl-iKAs.js","assets/secretariat-admin-DPI2ZPwN.js","assets/Secretariat-BwVlWCPT.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-Cg8PuNvG.js","assets/SignerUnPdf-DZ8BrFOK.js","assets/Synthese-6syk4m4t.js","assets/SyntheseGraphes-C1V2Hz8r.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Bdryf0qz.js","assets/tableau-de-bord-donnees-CygUxPIh.js","assets/temps-D6mAnQ3Z.js","assets/Textes-DLpOzRbT.css","assets/Textes-hquZ7-5Q.js","assets/tiroirs-ARi6xG0V.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-CYwIrrB8.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-DRkjQ06h.js","assets/trone-B1wdBusl.css","assets/trone-DA-UlYgz.js","assets/useAudiences-BHDC8FXf.js","assets/useClotureDuJour-Cy9MdaJ2.js","assets/visios-hPkW44Fm.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Dx5ZnEM3.js","assets/_admin-Dbu1IcEj.js","assets/_contrat-D1hEzM03.js","assets/_piece-xUjKrCHI.js","assets/_reuni-Dapzvhbn.js","assets/_shared-B8kHUNA5.js","assets/_signature-BxxpLao0.js","assets/_ui-BrUDlmuM.css","assets/_ui-eSU8TKoO.js"];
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
