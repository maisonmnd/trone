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
const BUILD = "20261209091848";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-mSfEDx5k.js","assets/abonnements-ylPzDhVK.js","assets/Academie-Z2pImIyN.js","assets/Acces-BU7wW6uX.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/AFaire-BD3Uehj6.js","assets/afaire-cGF0pwUA.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-CTHEM2ly.js","assets/agents-donnees-CTorqdHx.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-4HNUdRO0.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BPRdgcti.js","assets/Analytics-5Z9_W21d.js","assets/App-Dwuq_8yX.js","assets/Appels-CNY5uFFd.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-B8pJ72U3.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-9KUtf51f.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DmJHBpyg.js","assets/Aujourdhui-25SqMLLp.js","assets/Aujourdhui-BcxjKodh.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-gwmUdQUc.js","assets/avant-le-fauteuil-lecture-Bv0Qf8eE.js","assets/AvantLeFauteuil-CViZb5UJ.js","assets/avis-fiches-DjShJ9Po.js","assets/avis-google-pont-BVHcJyyz.js","assets/AvisGoogle-Cs3Nw4T6.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DziCdb1Z.js","assets/BadgeSuggere-Dvn-B6Ik.js","assets/besoins-rNTOhxW7.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Ckl9k20_.js","assets/bilan-B-bfPYR0.css","assets/bilan-BD0RcHKP.js","assets/BilanMensuel-CZbbSxOm.js","assets/Branches-C1QpQjfb.js","assets/bridges-CMeGU2p9.js","assets/browser-BzBbrBKd.js","assets/Caisse-CmvDmf3e.js","assets/caisse-du-jour-pur-BkDyO6kd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CzQjW31s.js","assets/caisse-fluide-pur-D6I8DNNM.js","assets/Caisses-CyNS0hum.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DJlRBv14.js","assets/campagnes-pur-QH3XUmV2.js","assets/Carnet-DNN5rzyg.js","assets/carte-B95U3vK2.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Cfq50TGj.js","assets/CartesCadeaux-BnS3dXpC.js","assets/Catalogue-BlMJ70Ja.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BULVV2wI.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DKwwFJD4.js","assets/certificat-CctbEYZw.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CbRm_22T.js","assets/ChiffreDesPrestations-qLNHc0tj.js","assets/Classement-CClKc5kR.js","assets/classement-EWmlIX8B.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DRiWMqx4.js","assets/cloture-du-jour-B79LrjNq.js","assets/ClotureDuTiroir-BICt-SDy.js","assets/Coffre-BwrjJlLt.js","assets/components-BuATFzSk.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BZnhYmuX.js","assets/Comptes-DAQK3s-L.js","assets/compteur-des-remises-pur-CgsbU6G8.js","assets/consultation-CRW6QcWf.css","assets/consultation-DY0AtT5v.js","assets/Consultations-DmFA2s2o.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-w8W46TTA.js","assets/consultNotes-kYHVh3-D.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DkW8s6mf.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-FMfe-gbS.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-WJIVBdnP.js","assets/currency-Cd0clE4P.js","assets/Customers-B3v0b_7F.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-C4M9xqOV.js","assets/dates-D1xSpSlv.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BuU4dQVW.js","assets/Demandes-TaL9Ri4X.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-RHzVmiAM.js","assets/Depenses-qlKMhEg0.js","assets/depenses-saisie-D8BQ1pJO.js","assets/devis-D-h_DLBj.css","assets/devis-DemBH-3b.js","assets/devis-remis-CjUnfIFc.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CMhBqxjY.js","assets/diagnostics-au-trone-Dmd0u5ec.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CKqQl-4e.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-E8SH7BuU.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DNIqYe0-.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-fcKmlDbb.js","assets/Encaissements-BfoCUqGA.js","assets/EnDirect-UGKZw6HG.js","assets/enfants-D3XdoqNq.js","assets/Engagements-B7OsvyEK.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B4RHdqdl.js","assets/engagements-du-mois-DVWEF2f2.js","assets/EntreDeuxSeances-C0ReGRvY.js","assets/es-DXmfmwoY.js","assets/EtoileDeLAvent-CW23MT0Z.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-8xs0GFMY.js","assets/facture-ZRcfmP_G.js","assets/Factures-M13QWS_q.js","assets/FenetreDeLAgent-mS2zp4WZ.js","assets/FenetreDesCivilites-D9n-tZ5S.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CJMnbWzM.js","assets/Fil-CEGtXUP1.js","assets/finances-C8x7Mn4-.css","assets/fon-C4Nq7PLR.js","assets/fournisseurs-clUW5X6P.js","assets/Fournisseurs-Cph37l-H.js","assets/foyer-CYPe1EGM.js","assets/Gerard-CXoF1OLG.js","assets/gerard-donnees-BdR9hCgc.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-tydWTt23.js","assets/gestes-du-dossier-CDJTxmeo.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Bwbq0H3U.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DzlnPrjg.js","assets/ia-centre-ClN3rqs7.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-4_huZrje.js","assets/index.es-CZHUl_ir.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DfSdmldu.js","assets/jspdf.es.min-HqHyEYS9.js","assets/JustePrix-D2fR4Xnj.js","assets/kkiapay-CU1Bh_Pn.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BU_tkfrE.js","assets/Laboratoire-7RDflZ7z.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DGY8iVsY.js","assets/LaMargeReelle-CY-pLft1.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-B3jHGpuT.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-sBHf5zTa.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DGdUgjwi.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BOi7zDQp.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-CIFd9V4n.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D7KGSLcV.js","assets/LettresAuDossier-C2064F5M.js","assets/LienMndPay-DA9e5MFY.js","assets/Marketing-BVCD2gos.js","assets/MarketingBranche-CLUYsc3y.js","assets/Marque-BJiw5fQa.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DLk0iAHi.js","assets/message-du-foyer-pur-BQXo1R1t.js","assets/MesTaches-By2Ocvx4.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CpRUpBq8.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-KVkSRlBr.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-NMCEYen6.js","assets/objectifs-DyFRUQVj.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-QldR-5Hw.js","assets/opale-DjMCZjvR.js","assets/opale-plafond-pur-SMRlSX-y.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Cey57v9Z.js","assets/PaieParMtn-B9eZaqp3.js","assets/paliers-rY6BrS0P.js","assets/Parametres-Dba3_9TH.js","assets/parcours-ezICLxmE.js","assets/Parrainages-DDnLF3gj.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CynD78CD.js","assets/pdf-CWQnIQkU.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-q1vIfqo3.js","assets/Personnel-Kddcyd65.js","assets/photo-DsFD_2pM.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CaZe-ehS.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DJHPmj-w.js","assets/Predictions-NB1sKg4e.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CF-9s2Hl.js","assets/Prets-BX2c4b7x.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CZKTPQWb.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CMqh24Xa.js","assets/previsions-pur-BWAj10MH.js","assets/primes-de-seuil-pur-_PtWbjsD.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BEcW56T3.js","assets/Projets-COO7WDEE.css","assets/Projets-JjQFvWQ1.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-yNjJz0Ru.js","assets/purify.es-BwoZCkIS.js","assets/qr-CsAqKAcN.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CDVzGhr0.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Fcdg3O-q.js","assets/Recommandations-CpmfWFzc.js","assets/regler-D6lVMcdf.css","assets/regler-DH9XCV0_.js","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-Dq1Mm6IK.js","assets/SalonFoyer-BEGNEbgJ.js","assets/sceau-CiQW00zw.js","assets/secretariat-admin-DYONA5Ct.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-rKbKWYww.js","assets/seuils-DeJq-K_U.css","assets/seuils-IahJ0yqX.js","assets/Signatures-bUakLZMs.js","assets/SignerUnPdf-B52x_fpc.js","assets/supabase-CpPSqsH0.js","assets/Synthese-2aP2w9-B.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Bpc0eeUr.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-CF96I8pi.js","assets/Tableau-OiQ8Vk6u.js","assets/temps-DOA1wO7m.js","assets/Textes-DLpOzRbT.css","assets/Textes-twbJ6aC_.js","assets/tiroirs-C2FMSLDI.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-C5WIzGWm.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CVoFoTqc.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DBAGonKQ.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-XMptVE4Q.js","assets/trone-DBFqutNV.css","assets/trone-DmhRgK8w.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BOdCfoDt.js","assets/useClotureDuJour-CFyPkexM.js","assets/visios-DqoG_BBW.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-cdEWjCGk.js","assets/_admin-DYBHVsu6.js","assets/_contrat-Dm4lKJjj.js","assets/_piece-Dg2_5zUV.js","assets/_reuni-BQtHhRJb.js","assets/_shared-Cp36OHXv.js","assets/_signature-CLVKPuJ9.js","assets/_ui-DArw8I-7.css","assets/_ui-Hvsy4xVF.js"];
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
