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
const BUILD = "20261203141229";
const A_GARDER = ["./","assets/Abonnements-B6QTIJ1C.js","assets/abonnements-B7aWFQJc.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-D7PGUg0h.js","assets/Acces-CRlkqeJX.js","assets/accord-des-nouvelles-pur-DUrO6KFs.js","assets/afaire-DIh3cEeb.js","assets/AFaire-DmK0VJXi.js","assets/agenda-pur-CJo2Jgt6.js","assets/agents-donnees-ugQTbLUj.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-R_no_oN2.js","assets/album-CccQ2Ym6.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-CaB3OvZB.js","assets/Analytics-bDuTw3-t.js","assets/App-CAle1rcx.js","assets/Appels-CTMIAbv4.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-ykSw7IjS.js","assets/AtelierDesContenus-CQise72P.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CEvC9OuZ.js","assets/Aujourdhui-9yxAIZHg.js","assets/Aujourdhui-CgMsnvwn.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-Cp2rzw4p.js","assets/avant-le-fauteuil-lecture-DTp7mTtU.js","assets/AvantLeFauteuil-j5YsmkSU.js","assets/avis-fiches-ULr6uKN4.js","assets/avis-google-pont-CmM3pfye.js","assets/AvisGoogle-D5wCUKjY.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-mEeQLyjT.js","assets/BadgeSuggere-CLAsA8cs.js","assets/besoins-BJ-wYMlQ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BsRJQear.js","assets/bilan-B-bfPYR0.css","assets/bilan-BKS9ERnO.js","assets/BilanMensuel-C-wuQuwg.js","assets/Branches-BYRS6Xd4.js","assets/bridges-DuP8lThG.js","assets/browser-BzBbrBKd.js","assets/Caisse-CZU1jQDV.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DaXgP1BZ.js","assets/caisse-du-soir-DJat-ICG.js","assets/caisse-fluide-pur-DZGAKupZ.js","assets/Caisses-BNsQ76IW.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DtkFZcHP.js","assets/campagnes-pur-BoubOKOU.js","assets/Carnet-B6-6xb1-.js","assets/carte-Dx935Pso.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DDgY3LAV.js","assets/CartesCadeaux-B8gdLdrx.js","assets/Catalogue-Cj_kL_O1.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-CzSChSdx.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CS1g9uhg.js","assets/certificat-CbVBrN-A.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Vh4b0G7v.js","assets/ChiffreDesPrestations-gmQYhxuP.js","assets/Classement-Bd0w2syC.js","assets/classement-D6O7aTWZ.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-DO3_lIa7.js","assets/cloture-du-jour-BsuQKvYm.js","assets/ClotureDuTiroir-Ds3TpO83.js","assets/Coffre-DzJ-Xgqy.js","assets/components-CP9k77x7.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CordNSAU.js","assets/Comptes-C0TGoCSS.js","assets/compteur-des-remises-pur-D7tiTBRl.js","assets/consultation-CRW6QcWf.css","assets/consultation-oahHO5NU.js","assets/Consultations-Cu9Nv8Cu.js","assets/ConsultationsVisios-D5wiYFod.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CWh3sy4V.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-Bg5ZotNQ.js","assets/Conversations-CkTEx0ol.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bhc5AL6-.js","assets/currency-Cd0clE4P.js","assets/Customers-C_i-CSLA.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-cJOkXg6x.js","assets/dates-BUy06b3d.js","assets/DemanderAPerle-B232yKk-.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-05vF8ckM.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-iv7JbLR-.js","assets/Depenses-BcVebTII.js","assets/depenses-saisie-DHV1qt1q.js","assets/devis-D-h_DLBj.css","assets/devis-fwm29Dii.js","assets/devis-remis-BpqPsOWe.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CGb73x5E.js","assets/diagnostics-au-trone-OFh5nziT.js","assets/Dictee--f-DU7Ns.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-ph7_Nf4m.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-npkqo0YV.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-NhkrHMxv.js","assets/Encaissements-8iCETQd4.js","assets/EnDirect-BBsdeBVL.js","assets/enfants-CwL3eDnm.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C6mD_sEd.js","assets/Engagements-CpZN2k16.js","assets/engagements-du-mois-DsgjsKIS.js","assets/EntreDeuxSeances-CukIu3dh.js","assets/es-DZ0E4trS.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BmPR1yAc.js","assets/facture-DRXMjryh.js","assets/Factures-ffiHNQFO.js","assets/FenetreDeLAgent-x6LQKhSL.js","assets/FenetreDesCivilites-De401opG.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dxi4bZzQ.js","assets/Fil-DOQGVJGz.js","assets/finances-C8x7Mn4-.css","assets/fon-wAz6cKrl.js","assets/Fournisseurs-6vusWgjm.js","assets/fournisseurs-DtqW8Yiv.js","assets/foyer-DhgkaGWB.js","assets/gerard-donnees-CkOQ6Qmo.js","assets/Gerard-H6VH35zW.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DA9_qlkd.js","assets/gestes-du-dossier-kl9mCO2R.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-WMBZZiAl.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Dt-bBCBr.js","assets/ia-centre-Do4g3BRe.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-C0F-6FCC.js","assets/index.es-CPbHLbeO.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-0UgZ3Np8.js","assets/jspdf.es.min-BaLWE1JW.js","assets/JustePrix-yjUiUflg.js","assets/kkiapay-eR5eX2kI.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B5CTl2im.js","assets/Laboratoire-P2RGIrIp.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DBPFgwtg.js","assets/LaMargeReelle-BLp2TpFw.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CF41yS_Q.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-C9O3K5iZ.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-V42evkGl.js","assets/LePoint-B_HurXA0.css","assets/LePoint-D6DmwOLX.js","assets/les-paiements-C-VP6VJ8.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Dtq1oDGI.js","assets/LettresAuDossier-adEB5hFp.js","assets/LienMndPay-AvLoa_hi.js","assets/Marketing-Dim5a6oj.js","assets/MarketingBranche-Ced3kvMG.js","assets/Marque-jbld9sl4.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-deyd-LJ7.js","assets/message-du-foyer-pur-CwKIGmsM.js","assets/MesTaches-ByYcZYUx.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BiatBS5M.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D4srW43K.js","assets/objectifs-CoWjmeed.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B8wtyP0J.js","assets/Occupation-2EyLqcpk.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BNW-QosS.js","assets/opale-plafond-pur-DW8ObeZf.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Bo_GRIoc.js","assets/PaieParMtn-6Gu5_6Gm.js","assets/paliers-DTP91e17.js","assets/Parametres-BeHZD13o.js","assets/parcours-DbJAJbQT.js","assets/Parrainages-CbnCMnxI.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-mOKgQoiC.js","assets/pdf--hEPfiE6.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BYsQdlLK.js","assets/Personnel-BbZJYRRG.js","assets/photo-pgPaWnA5.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-bk2DJ3WU.js","assets/Pourboires-CtEb7Y6c.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CYQdURby.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D2x9uL4B.js","assets/Prets-KYIX-tJt.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DJxEbTVy.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CIflbtpf.js","assets/previsions-pur-BRUcxjN1.js","assets/primes-de-seuil-pur-DpNIvbCx.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-2q-718zF.js","assets/projets-CDGnmHgN.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DxJeASQG.js","assets/purify.es-BwoZCkIS.js","assets/qr-lGUDufFL.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-D2xGM04t.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B_70PHCm.js","assets/Recommandations-AAOpE02T.js","assets/regler-D6lVMcdf.css","assets/regler-DIBZF2Qd.js","assets/regler-par-fedapay-pur-o5lwQYQW.js","assets/releve-des-avis-ZXa6KbRM.js","assets/SalonFoyer-lKwptIVg.js","assets/sceau-BWkbPR5q.js","assets/secretariat-admin-Cu1-Y7AC.js","assets/Secretariat-CTsSJtey.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DmMflDWZ.js","assets/Signatures-Ctyra60K.js","assets/SignerUnPdf-B5fk3pux.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-IrYRkDor.js","assets/SyntheseGraphes-RvyQhd7S.js","assets/systeme-BT1eBXHN.css","assets/Tableau-AWG_MYLi.js","assets/tableau-de-bord-donnees-CAxxiqk4.js","assets/temps-hbO1p_4j.js","assets/Textes-BboVknmV.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DYoT1ZLE.js","assets/tpe-CBSmwACk.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-N6b9fo7J.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DADKjq_O.js","assets/Tresorerie-DRydN1en.js","assets/Tresorerie-DZETscyM.css","assets/trone-CSN2k7vr.css","assets/trone-KPPAnZRJ.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BJNF8A7Q.js","assets/useClotureDuJour-Mc1ZGAM5.js","assets/visios-DRWlTGco.js","assets/Vitrine-6HxLHDIn.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-D4YvRz95.js","assets/_contrat-C7w8CxFp.js","assets/_piece-CNEmApom.js","assets/_reuni-C5aMyruF.js","assets/_shared-BwxqWBo0.js","assets/_signature-DSQ4GOh3.js","assets/_ui-BrUDlmuM.css","assets/_ui-CvItz7U0.js"];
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
