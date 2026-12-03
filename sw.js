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
const BUILD = "20261203124715";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-kNNfE2pJ.js","assets/abonnements-zoCnjs8W.js","assets/Academie-D8XrlDtp.js","assets/Acces-BAniNHbA.js","assets/accord-des-nouvelles-pur-DUrO6KFs.js","assets/AFaire-DvQioToy.js","assets/afaire-vw7k6bxo.js","assets/Agents-CwcQgnIr.js","assets/agents-donnees-Bd1i-owf.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-NpiqpyQw.js","assets/AlbumDeLaTete-3q0cmSOV.js","assets/Analytics-C8D8e2zq.js","assets/App-Ds6YmIZL.js","assets/Appels-DeWvLEga.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bu7ZXvp0.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-W8OcU4a1.js","assets/Audience-gy6AIH1T.js","assets/Aujourdhui-B2b8Z5hc.js","assets/Aujourdhui-By5zZ_1o.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-CCjcIAF3.js","assets/avant-le-fauteuil-lecture-xQRHa4hD.js","assets/AvantLeFauteuil-Bx-CEKLb.js","assets/avis-fiches-Pg5kGVIZ.js","assets/avis-google-pont-CFt7Bad1.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-W6O9kVwI.js","assets/BadgeEssai-DHA86Wuj.js","assets/BadgeSuggere-DlQyVUyB.js","assets/besoins-BQwrEfI9.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DWqRnrs5.js","assets/bilan-3sVpWIyK.js","assets/bilan-B-bfPYR0.css","assets/BilanMensuel-DIKVxbh_.js","assets/Branches-DY_l59J9.js","assets/bridges-DsF2cb7g.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-80g8axJy.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-_ZfWy1v6.js","assets/Caisse-Dzrtmfpf.js","assets/caisse-fluide-pur-Dj1eTiT1.js","assets/Caisses-BDvXLaYf.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BfVkPEe3.js","assets/Calendrier-BiJY9Wdf.css","assets/campagnes-pur-0B6t1ULr.js","assets/Carnet-D_8M-E1_.js","assets/carte-hbYdttnQ.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DGQfqkuq.js","assets/CartesCadeaux-CAUng4Ca.js","assets/Catalogue-Chd0_ZmC.js","assets/CentreDeCommande-B7ydtVom.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-B4zvT0Dr.js","assets/certificat-htQGD5kz.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-Dz5_QojM.js","assets/chiffre-du-jour-pur-CXVzMXIE.js","assets/ChiffreDesPrestations-DrC85PLX.js","assets/Classement-C5XV9-qf.js","assets/classement-DuM8FmY0.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BeS_6eck.js","assets/cloture-du-jour-C8BKWsSG.js","assets/ClotureDuTiroir-C7QSqSZ-.js","assets/Coffre-D0DVnFBp.js","assets/components-C3Dex7KI.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DR3sWTZ1.js","assets/Comptes-C13VtZiG.js","assets/compteur-des-remises-pur-rhidHFo2.js","assets/consultation-CnSe77Zf.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CAuX6kMe.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-MrbjcUO-.js","assets/consultNotes-DUPh88QT.js","assets/contexte-de-la-reponse-3GRu6eH2.js","assets/Conversations-D3F4OZWZ.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DLqo_dpz.js","assets/currency-Cd0clE4P.js","assets/Customers-CGtE-HY0.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DmELjz7g.js","assets/dates-DW3UEbu-.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-W6E8Aazg.js","assets/Demandes-CqFl5Z4o.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BYddP24J.js","assets/Depenses-CmaGDylQ.js","assets/depenses-saisie-j1OupsY3.js","assets/devis-CdIRAvZk.css","assets/devis-remis-B0LnwrFy.js","assets/devis-YHbVUnfx.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-McwbWCG5.js","assets/diagnostics-au-trone-BmSz3WeR.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CVMt7TWn.js","assets/dictee-pur-kUEOGdFN.js","assets/Discussions-2wYkLCtV.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CDJ_cV5c.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DncL6VwF.js","assets/Encaissements-BJDeBBiE.js","assets/EnDirect-la-trVbq.js","assets/enfants-CQyFXYUF.js","assets/Engagements-Bm1Uu8yh.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B6VZ47_b.js","assets/engagements-du-mois-BB_BU5YD.js","assets/EntreDeuxSeances-DpmV_rhZ.js","assets/es-BrtcE_-N.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-YiwF02RF.js","assets/facture-mN4QUbc8.js","assets/Factures-26esPgNL.js","assets/FenetreDeLAgent-186VRZ7Z.js","assets/FenetreDesCivilites-B2J3h3iT.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-C2e6GRoE.js","assets/Fil-gH6U-jVX.js","assets/finances-C8x7Mn4-.css","assets/fon-CmaRX9v3.js","assets/fournisseurs-DkdDGRqB.js","assets/Fournisseurs-VdUWn0Ov.js","assets/foyer-Df2BXy6B.js","assets/Gerard-CBec1xCU.js","assets/gerard-donnees-Ct8zzCVN.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-DTyFRttw.js","assets/gestes-du-dossier-DjTV14Dj.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DvkKxiyD.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CQ87yMGn.js","assets/ia-centre-guEy6JL-.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-D-_P2RaD.js","assets/index.es-Ddlyt_LL.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-NgbBXPnk.js","assets/jspdf.es.min-CrMGWNA3.js","assets/JustePrix-_zQKHdDE.js","assets/kkiapay-Ba2-n3I5.js","assets/kkiapay-widget-CaHBoBVm.js","assets/l-equipe-voit-son-mois-pur-BcsBuzOR.js","assets/Laboratoire-DlmiU_fy.js","assets/LaJournee-5DzehIeT.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-CH7y4Rd_.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BQpHR1rO.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-N5LMF-gO.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-DYNCK_D0.js","assets/LePoint-B3iH_aIi.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BdchTJ8L.js","assets/LesPaiements-2y7UrKgv.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-D01OMj0t.js","assets/LienMndPay-lXeFObrM.js","assets/Marketing-Br5W5mmg.js","assets/MarketingBranche-DJ_ODzzX.js","assets/Marque-BgPCbayK.js","assets/MesPourboires-BuAB3Xip.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DDfqUOQd.js","assets/MesTaches-C5ELq8ap.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DZd0az68.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DBn-mxWK.js","assets/objectifs-CQXr9itr.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DGpiJJev.js","assets/Occupation-2dQgjXQm.js","assets/Occupation-DN4LWQ5V.css","assets/opale-fAEZTJL7.js","assets/opale-plafond-pur-Aqv5Bzrc.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DG0AKgdh.js","assets/PaieParMtn-DIHd7N5S.js","assets/paliers-k-2kvi0l.js","assets/Parametres-C4csWuYb.js","assets/parcours-B91zbLov.js","assets/Parrainages-DhmtOFsG.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BS5SSGRc.js","assets/pdf-DE2qWxhx.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Bc65kGjQ.js","assets/Personnel-DvfhnSWB.js","assets/photo-BzW8jvQg.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DdRB9FIr.js","assets/Pourboires-CyBF4uCP.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DZhI1eCT.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DViAsBcN.js","assets/Prets-wY0nZYYM.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DAVqL6FE.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CAVEfY-j.js","assets/previsions-pur-C45K2WF1.js","assets/primes-de-seuil-pur-CfpWK1RZ.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BBOdxz2c.js","assets/Projets-COO7WDEE.css","assets/projets-DFYN1p-L.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CyYIR2I1.js","assets/purify.es-BwoZCkIS.js","assets/qr-D2mMFszs.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DeRD71RT.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B3V3cnws.js","assets/Recommandations-CSnKfs-T.js","assets/regler-BxTPqhA5.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-o5lwQYQW.js","assets/releve-des-avis-Cx0lUz0o.js","assets/SalonFoyer-BazzlJuU.js","assets/sceau-DnwSmMZg.js","assets/secretariat-admin-Cn6_o0Rb.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DuhU-ssY.js","assets/seuils-CB4-NzVc.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DuDvqbTg.js","assets/SignerUnPdf-7TiJTdAb.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DVsK-QB_.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BUxU8SOT.js","assets/systeme-BT1eBXHN.css","assets/Tableau-86UKvrTW.js","assets/tableau-de-bord-donnees-BOYEO2fc.js","assets/temps-BXZCd-FF.js","assets/Textes-B28ilmg9.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DU0WH1Ts.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DrcFhbrf.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-tzZzCaSA.js","assets/TpeDePoche-8wg2nhDV.js","assets/Tresorerie-BJ8bbuF-.js","assets/Tresorerie-DZETscyM.css","assets/trone-CSN2k7vr.css","assets/trone-DNiuKWK2.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BubwASAr.js","assets/useClotureDuJour-B5eBgsSX.js","assets/visios-vyQZVaIy.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CVzrHezh.js","assets/_admin-CzilzBrr.js","assets/_contrat-Bu0k95SD.js","assets/_piece-Cg_P1TqU.js","assets/_reuni-DJwc6_CD.js","assets/_shared-C17iWBqc.js","assets/_signature-ChvkUz4g.js","assets/_ui-BrUDlmuM.css","assets/_ui-DTKZjuiq.js"];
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
