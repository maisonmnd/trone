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
const BUILD = "20261203172508";
const A_GARDER = ["./","assets/abonnements-C18smcfN.js","assets/Abonnements-D1LXZs8U.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Df6DPGgE.js","assets/Acces-DQZlR7Or.js","assets/accord-des-nouvelles-pur-YOwAH7UV.js","assets/AFaire-CTVYtkUA.js","assets/afaire-CX7iuRp8.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-BUhWiATg.js","assets/agents-donnees-DiirlD11.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CnJBR1oj.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-C2J9Ncrc.js","assets/Analytics-DohVrgAG.js","assets/App-Wuf8Z0Qi.js","assets/Appels-BjVv1dcp.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DEjYD_Ev.js","assets/AtelierDesContenus-BnqQK0tx.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Bu7TunAm.js","assets/Aujourdhui-Bz6H5Jdd.js","assets/Aujourdhui-CFT3tjny.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DQaFqmE7.js","assets/avant-le-fauteuil-lecture-DVb4JbC5.js","assets/AvantLeFauteuil-DLDPID2d.js","assets/avis-fiches-BuZpa3qp.js","assets/avis-google-pont-Prq26G4G.js","assets/AvisGoogle-D8O4VEy1.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BJJjCMGv.js","assets/BadgeSuggere-B4cEBEZm.js","assets/besoins-zu5YQYsC.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CrSgP4SU.js","assets/bilan-B-bfPYR0.css","assets/bilan-Dg-G0jXv.js","assets/BilanMensuel-BDTq5fhE.js","assets/Branches-BEU6Ft9a.js","assets/bridges-C6pzyYq0.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CumPkSK1.js","assets/caisse-du-soir-BIpTn4_j.js","assets/Caisse-Dw-OSgZM.js","assets/caisse-fluide-pur-B_tyzx3k.js","assets/Caisses-DV9fakQA.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BWH7WOdC.js","assets/campagnes-pur-BRvHJHOf.js","assets/Carnet-DLZd2hKe.js","assets/carte-gmBUb5Uj.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CA0YET_A.js","assets/CartesCadeaux-BbkPAcJ1.js","assets/Catalogue-Cqi6yyGR.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-CyRbcOnr.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-LvXe0IKY.js","assets/certificat-DtdgnXKZ.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DodlcBCU.js","assets/ChiffreDesPrestations-BOteUf5Q.js","assets/classement-CuQT65-T.js","assets/Classement-DoTX42TO.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-W5wT3y_K.js","assets/cloture-du-jour-BumMVtdH.js","assets/ClotureDuTiroir-DY8jB7KY.js","assets/Coffre-BXLQFP4_.js","assets/components-BS6VC-Mt.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BXdWEyJD.js","assets/Comptes-XGZYRlC_.js","assets/compteur-des-remises-pur-DKVp7P50.js","assets/consultation-C0hd_6np.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CfjhHchK.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-nK93oN56.js","assets/consultNotes-Zp07sBf3.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-CwqE6xA2.js","assets/Conversations-8D2Z6Xmm.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CYFmVO8A.js","assets/currency-Cd0clE4P.js","assets/Customers-Bt-h6YdR.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DWOZTot3.js","assets/dates-DQ-6afet.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-XbD9emO5.js","assets/Demandes-BDzGbOYp.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DUXaksay.js","assets/Depenses-DVx8sfK6.js","assets/depenses-saisie-C5IdluUr.js","assets/devis-CresXI11.js","assets/devis-D-h_DLBj.css","assets/devis-remis-D0aqojpa.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-mY45CL2L.js","assets/diagnostics-au-trone-DXtgrPqV.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C1act4eM.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DrZT_qX7.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CiT-XbSw.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DiCBRS65.js","assets/Encaissements-BeBPn6Hb.js","assets/EnDirect-DoTyi7jy.js","assets/enfants-BfOchaeC.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Tp5h_Z5p.js","assets/Engagements-CxbRqk5N.js","assets/engagements-du-mois-6x-CaTaN.js","assets/EntreDeuxSeances-CPz8jewq.js","assets/es-KY0rcqQe.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-hSD2O9ff.js","assets/facture-CnCKEU1u.js","assets/Factures-BPDdKvFR.js","assets/FenetreDeLAgent-fBGAnWvF.js","assets/FenetreDesCivilites-B5E77bTI.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DhhWojYH.js","assets/Fil-CThpj1lQ.js","assets/finances-C8x7Mn4-.css","assets/fon-CMFv7DYf.js","assets/fournisseurs-DMu2Q205.js","assets/Fournisseurs-h6cAwNgc.js","assets/foyer-BeJwKg1Q.js","assets/Gerard-CHMpsYHC.js","assets/gerard-donnees-8fzgwA69.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-Pmd9WPxs.js","assets/gestes-du-dossier-CBHm1DoQ.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DOXp74jv.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BAAPR-PT.js","assets/ia-centre-BsHqJUlV.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DoBSqXBZ.js","assets/index.es-DREYXbgf.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C40Y_M3E.js","assets/jspdf.es.min-Q_khe8hn.js","assets/JustePrix-BfLL0_GV.js","assets/kkiapay-widget-CgvmrgJz.js","assets/kkiapay-WpZqyDqZ.js","assets/l-equipe-voit-son-mois-pur-DIriqeK4.js","assets/Laboratoire-C490gadj.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-xjImg5OY.js","assets/LaMargeReelle-CP79-Yzg.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BwvGPkon.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-Bwft9JRq.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BI-rvu1A.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-yk1ngk7d.js","assets/les-paiements-B2uTQC-E.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-fq4EZwex.js","assets/LettresAuDossier-DNuFP9Oz.js","assets/LienMndPay-D-W6-fLB.js","assets/Marketing-BTT08x-I.js","assets/MarketingBranche-xo-XyVNl.js","assets/Marque-Dd0e9-Vu.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-PUiQXIoQ.js","assets/message-du-foyer-pur-Pfqa1hjj.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Xch1x9Ei.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cnwc4KQa.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BAf88L7L.js","assets/objectifs--eKQwwIG.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CRrrlUSA.js","assets/Occupation-CDSgXYVd.js","assets/Occupation-DN4LWQ5V.css","assets/opale-bo7asT93.js","assets/opale-plafond-pur-CbddA8ra.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-UkBoGj0r.js","assets/PaieParMtn-C1YL27oe.js","assets/paliers-0-cwmfwJ.js","assets/Parametres-oW-v1sM9.js","assets/parcours-C-jJtmU7.js","assets/Parrainages-FNTZp797.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D2HW9m1C.js","assets/pdf-B9B49AwJ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BeD-pICx.js","assets/Personnel-B4NZ12Vz.js","assets/photo-BJDbZnB5.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DTtnxwrE.js","assets/Pourboires-Bxii9mIf.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D6EmEekL.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CHW1PEs5.js","assets/Prets-DL9LoZcZ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CpRhMUHZ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Co-BeN-u.js","assets/previsions-pur-DSSHn31x.js","assets/primes-de-seuil-pur-CmNpw_dX.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-fLQd93MU.js","assets/Projets-ifhP6Mt5.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-ClY38tlI.js","assets/purify.es-BwoZCkIS.js","assets/qr-DKwJ-8mh.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-KdKswoQY.js","assets/quiz-5qMPWZVi.js","assets/Rapport-D_IBGdiO.js","assets/Recommandations-B0vLcURE.js","assets/regler-BH46xt9d.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-D77OEooY.js","assets/releve-des-avis-DalyjsbN.js","assets/SalonFoyer-DL8S2H89.js","assets/sceau-DxMscT5q.js","assets/secretariat-admin-BUKvIfY5.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D7oc0vFj.js","assets/seuils-DeJq-K_U.css","assets/seuils-r4RZsgx8.js","assets/Signatures-mDBXGKNL.js","assets/SignerUnPdf-j99n1-7Y.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BhLHJa-M.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BkNHDrrh.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CHjBEVIw.js","assets/tableau-de-bord-donnees-DjYwd7EX.js","assets/temps-CPG6tp9H.js","assets/Textes-DLpOzRbT.css","assets/Textes-DP_B0C-G.js","assets/tiroirs-BxbvZfrB.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CjgnXh0Q.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Dm3X8M-E.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DL8588l3.js","assets/Tresorerie-CpXNVZbn.js","assets/Tresorerie-DZETscyM.css","assets/trone-C15Y7XYu.js","assets/trone-DPv2pZgO.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DTHjN36a.js","assets/useClotureDuJour-C-HOv7pp.js","assets/visios-s23HGPuq.js","assets/Vitrine-Be8t0hEF.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-m7Wc1Xg_.js","assets/_contrat--hrZUyyK.js","assets/_piece-BcGqLklc.js","assets/_reuni-DloScfg4.js","assets/_shared-BBsaopg2.js","assets/_signature-DQc-IpA4.js","assets/_ui-BhwQMVdz.js","assets/_ui-BrUDlmuM.css"];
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
