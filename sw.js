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
const BUILD = "20261209074726";
const A_GARDER = ["./","assets/Abonnements-0X7zzZJh.js","assets/abonnements-C-EZaf8T.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CFUhl4T7.js","assets/Acces-BIonZe-O.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/afaire-CeY29M1O.js","assets/AFaire-jPLfu7z5.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-Cyxl8VIH.js","assets/agents-donnees-DFLtEbwe.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-I-ff3qfP.js","assets/AlbumDeLaTete-D9YUHx4W.js","assets/Analytics-CuDk4ATk.js","assets/App-CrFr0vhU.js","assets/Appels-CB4lyk97.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-CTh8a3fv.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DQg1n-NH.js","assets/Audience-q-N_H7XD.js","assets/Aujourdhui-CRge0AwZ.js","assets/Aujourdhui-fxHjdmeU.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CWv4b3PQ.js","assets/avant-le-fauteuil-lecture-CzzsCJJJ.js","assets/AvantLeFauteuil-xe96k5oO.js","assets/avis-fiches-CtpXPx4v.js","assets/avis-google-pont-CU01aynA.js","assets/AvisGoogle-B1cueFer.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DjQtgQmk.js","assets/BadgeSuggere-Dn4OAxwR.js","assets/besoins-CdcSkx9a.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C6S74ea2.js","assets/bilan-B-bfPYR0.css","assets/bilan-C_ut8sEi.js","assets/BilanMensuel-UWr8tA68.js","assets/Branches-Dhv1g5q9.js","assets/bridges-DMTH5gBD.js","assets/browser-BzBbrBKd.js","assets/Caisse-C1JUTuL1.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CBmk2IRb.js","assets/caisse-du-soir-CXcGp-8u.js","assets/caisse-fluide-pur-lBnBT0B9.js","assets/Caisses-BS1F5v8T.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DF2Ws4SI.js","assets/campagnes-pur-C6NwjvpP.js","assets/Carnet-CfDK45nX.js","assets/carte-CAS6Qh9m.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DnfgP8NL.js","assets/CartesCadeaux-Dt4fDSym.js","assets/Catalogue-DY_CQZCE.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-DUTH2S95.js","assets/Cercle-B7cTb7DP.js","assets/certificat-DZGkShPp.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-2h4ezpGr.js","assets/ChiffreDesPrestations-DrmqA8E3.js","assets/Classement-D4mWwlQY.js","assets/classement-LhELGazW.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BBudlEX8.js","assets/cloture-du-jour-D_ZTHs2n.js","assets/ClotureDuTiroir-CJ6IQh3z.js","assets/Coffre-C4-kkbTl.js","assets/components-jqkPcWiq.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-B1NDrDIo.js","assets/Comptes--kcx38gc.js","assets/compteur-des-remises-pur-sIBlOBKG.js","assets/consultation-20MTKooW.js","assets/consultation-CRW6QcWf.css","assets/Consultations-B2hOLx4n.js","assets/ConsultationsVisios-Bd6nuY5g.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CuGrP2V4.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-Cre9EZjw.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-PytHKQr5.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BhKNEfa3.js","assets/currency-Cd0clE4P.js","assets/Customers-CkQEcI5B.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-mWneGJmm.js","assets/dates-D7Y0kuSa.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DEwrRpjQ.js","assets/Demandes-BhZzzshn.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-pNjfQmYJ.js","assets/Depenses-CkCgAMGN.js","assets/depenses-saisie-fug8lrpR.js","assets/devis-D-h_DLBj.css","assets/devis-DYZxxtcj.js","assets/devis-remis-DK5GJeb7.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-C_Ycx-KM.js","assets/diagnostics-au-trone-ClAJ682R.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-lNruuUiE.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DBQ7GqSj.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DUIjP6lk.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CFfO4at1.js","assets/Encaissements-BY05EGvL.js","assets/EnDirect-B7Sl48rz.js","assets/enfants-Ctx_3tuE.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-FCVPxy3s.js","assets/engagements-du-mois-DMajBjDx.js","assets/Engagements-v5-AmfDe.js","assets/EntreDeuxSeances-kywg_W2O.js","assets/es-Dv0-ev1T.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BpU7kfET.js","assets/facture-BbY9ceIi.js","assets/Factures-H9f9bzAo.js","assets/FenetreDeLAgent-8l8eFSHa.js","assets/FenetreDesCivilites-BjBwoe9q.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-9-42D_Sh.js","assets/Fil-C2BmdXuW.js","assets/finances-C8x7Mn4-.css","assets/fon-BKaZ8lUr.js","assets/Fournisseurs-CMR6URWN.js","assets/fournisseurs-SrTpJ6Kr.js","assets/foyer-Xxn42xzi.js","assets/Gerard-Da3i-ga9.js","assets/gerard-donnees-DX9cfpwL.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-Bish7OM9.js","assets/gestes-du-dossier-DHyapXzp.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-9Zx-bABu.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BPRL8IM-.js","assets/ia-centre-Dtla4_xz.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CI-UCktO.js","assets/index.es-STuwrKlD.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B11Ts73y.js","assets/jspdf.es.min-DlUjSegl.js","assets/JustePrix-ViIGQR7V.js","assets/kkiapay-Dwl_GrCh.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BbAXVKBK.js","assets/Laboratoire-CG56wn4b.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DfH1YUQ8.js","assets/LaMargeReelle-Di6JL6zL.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CWjiD9K5.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BMhkXlMO.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B52acVTN.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DrMWgjTY.js","assets/les-paiements-wdyOfKRK.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CsZXQg_7.js","assets/LettresAuDossier-B3BG9RLQ.js","assets/LienMndPay-DxDHZJPs.js","assets/Marketing-DpZUMDUr.js","assets/MarketingBranche-Tcl5d5nd.js","assets/Marque-DNRt40pv.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CTSgxtI1.js","assets/message-du-foyer-pur-DIMHupae.js","assets/MesTaches-bde1vrOs.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Clr2z0DS.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CXHDQ77m.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-Dloxtwt7.js","assets/objectifs-du-mois-DhDMslic.js","assets/Occupation-D3ueu4uz.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CBVz5As2.js","assets/opale-plafond-pur-pf_Tau6d.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-D_sYtXwO.js","assets/PaieParMtn-DuB_TlB-.js","assets/paliers-PtWrb2vo.js","assets/Parametres-cfCOl2KS.js","assets/parcours-nu3NIF_h.js","assets/Parrainages-CbbMm9ap.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DHXqHXSc.js","assets/pdf-CoHSrARr.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DOr6KOx2.js","assets/Personnel-ofWmOWi4.js","assets/photo-B-l-avQ6.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D_UXWHCn.js","assets/Pourboires-C13F9W2s.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CrI5GF2X.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CZGIohHz.js","assets/Prets-j6i3A2mp.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BXoL2XXj.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Cwr6VNFh.js","assets/previsions-pur-DZxsYxo3.js","assets/primes-de-seuil-pur-Drcng-rH.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BOeAtxY6.js","assets/Projets-COO7WDEE.css","assets/Projets-EHgjMVC5.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DQXQh5od.js","assets/purify.es-BwoZCkIS.js","assets/qr-GPElsIT2.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-D03ROzPZ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DTApJhU0.js","assets/Recommandations-C1wfuCZt.js","assets/regler-CnjnP5OX.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-Dq61bYfu.js","assets/SalonFoyer-DBqas1Ct.js","assets/sceau-CINIEZQR.js","assets/secretariat-admin-BSqiWSud.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-THjffrV4.js","assets/seuils-DeJq-K_U.css","assets/seuils-DphfEE4S.js","assets/Signatures-CPfYW2LO.js","assets/SignerUnPdf-CBI2tSfH.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-B948D_vk.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D9iKdvfq.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-Cnd266Ah.js","assets/Tableau-DNn2cTol.js","assets/temps-BLE4ABGI.js","assets/Textes-BtHlt7pG.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DoJ9sEw8.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-D1THbsUA.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-DeR8ltLo.js","assets/TpeDePoche-QO1JOF6G.js","assets/Tresorerie-DmRM79TS.js","assets/Tresorerie-DZETscyM.css","assets/trone-71bu014M.css","assets/trone-gt74hbMx.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-C8Va-r4N.js","assets/useClotureDuJour-M-TXLhA2.js","assets/visios-Dw_cxHGS.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CgS71sAg.js","assets/_admin-Bl_17n8G.js","assets/_contrat-DEIcCNYY.js","assets/_piece-Cn3Ls_WG.js","assets/_reuni-Dy5LF970.js","assets/_shared-DVKgTF71.js","assets/_signature-DeaxEnSb.js","assets/_ui-BrUDlmuM.css","assets/_ui-Cgzvpi1b.js"];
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
