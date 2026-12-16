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
const BUILD = "20261216210950";
const A_GARDER = ["./","assets/Abonnements-BFf64aMf.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-rTqHTCXp.js","assets/Academie-CmF9eqOJ.js","assets/Acces-O-KuBIZ7.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/afaire-CQTuy1B2.js","assets/AFaire-DYDyU3IM.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-D2Yd5Lrt.js","assets/agents-donnees-N-Y-rFQM.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CUKP0Lfs.js","assets/AlbumDeLaTete-DWScgKnQ.js","assets/Analytics-CjiXu-PD.js","assets/App-Dvl_MZy3.js","assets/Appels-Nf7wkWZ-.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CXtBknM-.js","assets/AtelierDesContenus-CNBBg5We.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-eCnoN-ui.js","assets/Aujourdhui-B1gt4QRk.js","assets/Aujourdhui-Dd2gd9BG.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DIeSkJrB.js","assets/avant-le-fauteuil-lecture-_jfhI2Cl.js","assets/AvantLeFauteuil-VVw09euU.js","assets/avis-fiches-D3BN3GPi.js","assets/avis-google-pont-C-q91dGD.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DlgqsK41.js","assets/BadgeEssai-CGqOFFjw.js","assets/BadgeSuggere-bh2weuEU.js","assets/besoins-BR45V-d2.js","assets/BesoinsEtRegles-BBBb2H8U.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CUa_Rvx_.js","assets/BilanMensuel-CR9NRv3B.js","assets/Branches-Csk6ZIyD.js","assets/bridges-_-Dk29oq.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BcaoYnbA.js","assets/Caisse-BmaS815d.css","assets/Caisse-D-A9irQ8.js","assets/caisse-du-jour-pur-BIBogRow.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BeQ_oGtb.js","assets/caisse-fluide-pur-DhNYzVEz.js","assets/Caisses-CzbWGC9Z.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-UkR0kEJp.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DVJhrfUy.js","assets/Carnet-DUum8epv.js","assets/carte-BWYhXa0V.js","assets/carte-_W_-xBPj.css","assets/CarteModal-OEFUE0fj.js","assets/CartesCadeaux-D1gFjbo6.js","assets/Catalogue-C5PL-d3h.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BIjuQuzm.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-DOtObQNv.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Cg-2YcBQ.js","assets/certificat-Dab32bCn.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B4K725P_.js","assets/ChiffreDesPrestations-DA6PRV70.js","assets/classement-32y5J1V-.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/Classement-YkR_-Sh8.js","assets/client-VMiWuInQ.js","assets/cloture-du-jour-DAL7ZfPi.js","assets/ClotureDuTiroir-BTVrQRZX.js","assets/Coffre-CXWITMZO.js","assets/collecte-mtn-CeolwWrL.js","assets/components-51-H50hd.js","assets/compte-CboJeUPJ.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Br1eKvzi.js","assets/Comptes-DqAx1gWZ.js","assets/compteur-des-remises-pur-BHGEzVoR.js","assets/Comptoir-B-0vcrEs.js","assets/consultation-CmKg7o6X.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DZzOgcaZ.js","assets/ConsultationsVisios-DfoFVcMN.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-D1qIMxv1.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BqqhgkXZ.js","assets/Conversations-BYtBhdFw.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CpL6FpW2.js","assets/currency-Cd0clE4P.js","assets/Customers-ChzG1Vin.js","assets/Dashboard-BbjrU0WM.js","assets/Dashboard-BTJPE8sY.css","assets/dates-D5LI0wll.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-v_DlGpXc.js","assets/Demandes-CXkhjP48.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Diueh16S.js","assets/Depenses-Dso_Q6Eo.js","assets/depenses-saisie-DmNexcsB.js","assets/devis-D-h_DLBj.css","assets/devis-DlNcXaWl.js","assets/devis-remis-wDniF7Re.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-2QDWX9Kd.js","assets/diagnostics-au-trone-BLpqgGzE.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DUDBSOs5.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Bx4gPDmp.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-iCnJ_w0m.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DjjTJdJd.js","assets/Encaissements-re1ZSffo.js","assets/EnDirect-F-CBeBE0.js","assets/enfants-UTww91Er.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BNMkVw7c.js","assets/Engagements-DTMH9ZXG.js","assets/engagements-du-mois-nGqj5wiA.js","assets/EntreDeuxSeances-Km-9FQAY.js","assets/envoi-de-la-piece-BjTHa5U9.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-D27rgh7J.js","assets/equilibre-du-dirigeant-BWfjqVhX.js","assets/es-BArPZwIi.js","assets/EtoileDeLAvent-BrrPsd93.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-D3Di-qSm.js","assets/facture-DVVV_WWk.js","assets/Factures-v4moLmTH.js","assets/FenetreDeLAgent-CTLmK_U5.js","assets/FenetreDesCivilites-DjTh6FMk.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BOJ-V2i-.js","assets/Fil-C_1YjyrI.js","assets/finances-C8x7Mn4-.css","assets/fon-DJsqfrdY.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-B9Mbw3g2.js","assets/fournisseurs-C5H-FEnF.js","assets/foyer-Dq139DQJ.js","assets/gamme-payee-BtGecglI.js","assets/gerard-donnees-C0ueSI2q.js","assets/Gerard-DSNRNgvU.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-S2YffKmj.js","assets/gestes-du-dossier-D1TquHK5.js","assets/GestesDuRendezVous-5O8OTtG5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DHwtrPVO.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-aTDuTtid.js","assets/ia-centre-Bfd-paeG.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CfN8C7fS.js","assets/index.es-Bll7JqkH.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-StEFszgi.js","assets/jspdf.es.min-CcQVqh2k.js","assets/JustePrix-ChSh_jTi.js","assets/kkiapay-BynRgCqz.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BoPH25Yv.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BOdCGE4q.js","assets/Laboratoire-D4NHIsk2.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BqZMUSmW.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-qchAXnB0.js","assets/le-caissier-pur-L1wodXuq.js","assets/le-paiement-pur-BvlSfyIi.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BN79G1po.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DQtfexDC.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DTDu9NRo.js","assets/les-paiements-B8iSzhz2.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CGQY-7Mu.js","assets/LettresAuDossier-CVYxkedV.js","assets/LienMndPay-DjvvV7q4.js","assets/Marketing-DwyeJD5c.js","assets/MarketingBranche-Bdtpdndp.js","assets/Marque-C0Dl5eEi.js","assets/MesPourboires-BTQVoWUv.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-Dlw0PRMI.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-D8t1QTuh.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CuMqtvLC.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-uNf9In8R.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DGjDePg6.js","assets/objectifs-du-mois-pSLCiRw-.js","assets/Occupation-amwlUl8m.js","assets/Occupation-DN4LWQ5V.css","assets/opale-D-AFaL98.js","assets/opale-plafond-pur-D1IrbcgA.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-U0DDurnN.js","assets/PaieParMtn-DzXfkOMr.js","assets/paliers-DQ_s210V.js","assets/pannes-des-moyens-C1z7tnW9.js","assets/Parametres-pA7BrhCe.js","assets/parcours-B7HUzWkx.js","assets/Parrainages-Cw3JBHER.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-b3o23S9P.js","assets/pdf-BPCW0btS.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-D1QNvA-P.js","assets/Personnel-CRaMsVA0.js","assets/photo-CFBwSaVe.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-3-zBu82N.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-OcPQwPvB.js","assets/Predictions-m-yBD0vI.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CWIdSif-.js","assets/Prets-DgX1t0K5.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-Dyvf14rD.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B-IDUzII.js","assets/previsions-pur-CKoG0u2G.js","assets/primes-de-seuil-pur-D-KNokHO.js","assets/processus-pur-BQfB0v1T.js","assets/projets-C05jIMf2.js","assets/Projets-COO7WDEE.css","assets/Projets-CSU3O1nA.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Duga8bvh.js","assets/purify.es-BwoZCkIS.js","assets/qr-DFDWH_WO.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Dnzw6WCU.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BAd5IYor.js","assets/RattacherUneCarte-C0Ckha-N.js","assets/Recommandations-CAd0EHmR.js","assets/regler-C20niDwn.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-la-seance-_LjaTsjC.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-DNSv3EVU.js","assets/SalonFoyer-Dyq8sRKU.js","assets/sante-des-moyens-BD9iH9C1.js","assets/sceau-KV9SlOvW.js","assets/secretariat-admin-D_wCgSLW.js","assets/Secretariat-BqD_izYI.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CUh5_SYC.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CLG59JNo.js","assets/SignerUnPdf-DR1vsQUV.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DNTbrHPU.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-wXaGXX5a.js","assets/SyntheseGraphes-BgTK6WPD.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CEooxIEa.js","assets/tableau-de-bord-donnees-CrbaZINi.js","assets/temps-99gp0gF2.js","assets/Textes-DLpOzRbT.css","assets/Textes-FZN8Sle0.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CzEkAkoA.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-gwZ8XyDZ.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-seTr5HL0.js","assets/TpeDePoche-DcXsVnHU.js","assets/TraceDuMoyen-D09-DPjX.js","assets/Tresorerie-CfSUde4h.js","assets/Tresorerie-DZETscyM.css","assets/trone-BBJ44XcM.js","assets/trone-CVe5vcbK.css","assets/ui-QEnmZLzs.js","assets/une-piece-un-message-BhZ3ris4.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DHkEIRjD.js","assets/useClotureDuJour-B7ndz3ro.js","assets/vente-JgRCjpEv.css","assets/visios-CvzCRr1f.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-HRsm2Ieb.js","assets/_admin-DA1rHzFd.js","assets/_contrat-5l1gC6vQ.js","assets/_piece-6yqt0F-U.js","assets/_reuni-CCezdSic.js","assets/_shared-BuYYEPGA.js","assets/_signature-CIvoaAZL.js","assets/_ui-1dkGeS12.js","assets/_ui-DArw8I-7.css"];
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
