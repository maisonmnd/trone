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
const BUILD = "20261218174411";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-D9VbOSxd.js","assets/abonnements-Dn--ev3u.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BeL6osYc.js","assets/Acces-DIgy9wh0.js","assets/accord-des-nouvelles-pur-BC9-qh0A.js","assets/adresse-de-la-caisse-pur-DwGNV_OA.js","assets/AFaire-DwFTdSaT.js","assets/afaire-ZulaRuAN.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CY6I5HTt.js","assets/agents-donnees-CLiu2lFe.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CZNihDgo.js","assets/AlbumDeLaTete-DQoTsclk.js","assets/Analytics-Dj0PR6Tu.js","assets/App-BX1BjSPu.js","assets/Appels-BMDen-FZ.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DQJ94CHT.js","assets/AtelierDesContenus-CTaOq6c0.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DkA2Aoy0.js","assets/Aujourdhui-BVz2k5UZ.js","assets/Aujourdhui-CZbxQvc4.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Djy38RuV.js","assets/avant-le-fauteuil-lecture-D1tK6YL9.js","assets/AvantLeFauteuil-DP24hm59.js","assets/avis-fiches-DVvIibKX.js","assets/avis-google-pont-B_u_1Ll7.js","assets/AvisGoogle-D4xyPV2L.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-3tbX0yyf.js","assets/BadgeSuggere-ZIgB_i4s.js","assets/besoins-ruC7-5al.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CvFXN2fP.js","assets/bilan-B-bfPYR0.css","assets/bilan-DwXa-yTn.js","assets/BilanMensuel-BI1QRW_5.js","assets/Branches-B8NaQQmG.js","assets/bridges-AUxzQn4w.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Cq-kj7ox.js","assets/Caisse-BmaS815d.css","assets/Caisse-DbZMrkzL.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CQ4I3Suy.js","assets/caisse-du-soir-Dd5E_1Ky.js","assets/caisse-fluide-pur-DCAYbSlc.js","assets/Caisses-Cdm6NPit.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C7ALNcVL.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BgEuz6qV.js","assets/Carnet-C39djmPr.js","assets/carte-C894OcPR.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DGbG-nwI.js","assets/CartesCadeaux-smBrRUZW.js","assets/Catalogue-D1BDsyrh.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CxRHwVd5.js","assets/ce-que-savait-la-fenetre-pur-D_zdHeJy.js","assets/CentreDeCommande-DpIa-MVG.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BG0IUyrA.js","assets/certificat-DPlH4Tmm.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-qj8TLnMk.js","assets/ChiffreDesPrestations-Dbx18kzC.js","assets/classement--SzecfDH.js","assets/Classement-C8G4FsrA.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BrPSGnDW.js","assets/cloture-du-jour-D0X_rR3f.js","assets/ClotureDuTiroir-Rcy0DYjt.js","assets/Coffre-B6A8Nxh_.js","assets/collecte-mtn-D3nm1Tb4.js","assets/components-fvnXpZdH.js","assets/compte-courant-ByzulCEN.js","assets/compte-CYyVhpfJ.js","assets/CompteCourant-BXoTgjBR.js","assets/Comptes-BoO_dEta.js","assets/compteur-des-remises-pur-C27nU1cT.js","assets/Comptoir-BWq9dasg.js","assets/consultation-B__5OeIc.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CJly9aVj.js","assets/ConsultationsVisios-D85g89OG.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Ca9SWKEH.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-IyrgcaUK.js","assets/Conversations-BXFhWh8H.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DRZlvEV2.js","assets/currency-Cd0clE4P.js","assets/Customers-BfNibSwl.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D9pkRZfP.js","assets/dates-4dmBpaAe.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CvgNbnVe.js","assets/Demandes-DG1HROc1.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CrNNEWaV.js","assets/Depenses-D1VXHF_v.js","assets/depenses-saisie-CFRfLG2Q.js","assets/devis-7UTOxtO1.css","assets/devis-B-YMIhYC.js","assets/devis-remis-B1_xntv5.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CL7cfL4W.js","assets/diagnostic-locks-D8sSGYdm.js","assets/diagnostics-au-trone-BcroA_13.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-m_-iw-Tx.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DErD6uv_.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Cn3Rs4Qy.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CJAKB-L-.js","assets/Encaissements-Co8ew3sU.js","assets/EnDirect-DIpjXRZ2.js","assets/enfants-Dkaro-qB.js","assets/Engagements-BL3zlyK6.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DKpFOl6t.js","assets/engagements-du-mois-C2BlCGMu.js","assets/EntreDeuxSeances-J4kVPYUc.js","assets/envoi-de-la-piece-CiHxWRE7.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DpgNoS0E.js","assets/equilibre-du-dirigeant-B6I0-ytG.js","assets/es-BBoM8bI8.js","assets/EtoileDeLAvent-BYT256YC.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-CFh_rWH4.js","assets/facture-CR4GZSaI.js","assets/Factures-BJCJC_Fi.js","assets/FenetreDeLAgent-U4JlLJ0K.js","assets/FenetreDesCivilites-CKpHayVS.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dc5Lx7ei.js","assets/Fil-9AH9v9VT.js","assets/finances-C8x7Mn4-.css","assets/fon-C4rBMy7t.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DpfPYdpA.js","assets/fournisseurs-WNMgUMZe.js","assets/foyer-DEGd2D-Y.js","assets/gamme-payee-BgSvsiLL.js","assets/gerard-donnees-DWV5sNDb.js","assets/Gerard-DWeGwh5B.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-B6kpPsX8.js","assets/gestes-du-dossier-BIPZzL_P.js","assets/GestesDuRendezVous-G0J90l-T.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Dgn-oEzw.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CStZMcrh.js","assets/ia-centre-Blu2uRF4.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-C1OhIV44.js","assets/index.es-DctKERZQ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DO10yUoO.js","assets/jspdf.es.min-CLsqkxlu.js","assets/JustePrix-BOUVlHp1.js","assets/kkiapay-Da-Hdw2z.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Bq7_Kr1h.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DBxsSgXN.js","assets/Laboratoire-CqKLzzcW.js","assets/LaConsultation-35_ADu__.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-CEHiyWsX.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-BjfyAZP3.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CkDCGnVT.js","assets/le-paiement-pur-B1bzRCds.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-D92w_Y1_.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BH4vESdy.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-D70-KXMg.js","assets/les-paiements-DJXqi0Vv.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D3p4Lfxv.js","assets/LesRegles-BA_uIifD.js","assets/LettresAuDossier-rNiD7pl-.js","assets/Marketing-BLgP0FBi.js","assets/MarketingBranche-X7N_guAu.js","assets/Marque-B9SwCZEe.js","assets/MesPourboires-BnhWjweP.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-B8XVAnrc.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DkpldJYp.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-C7g5NW4g.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BG5tBqV3.js","assets/objectifs-B9pnYQKg.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-g3Wcq7jI.js","assets/Occupation-Be3fg6qs.js","assets/Occupation-DN4LWQ5V.css","assets/opale-B1nYZR2s.js","assets/opale-plafond-pur-CRtV43cG.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-2GoqqGUW.js","assets/PaieParMtn-CwWHFTWv.js","assets/paliers-BsxYmtwM.js","assets/pannes-des-moyens-Bo777WHh.js","assets/Parametres-CJw-wBM4.js","assets/parcours-C2plpTo8.js","assets/Parrainages-BV4fXzO-.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-WHqu-F4R.js","assets/pdf-C9eLv3lI.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-AjbTPnzI.js","assets/Personnel-BBJtj5V1.js","assets/photo-JfMTbwEX.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-7wzAzwV5.js","assets/Pourboires-8oIaDBuL.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-ClRjs8a2.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CHR0TAaR.js","assets/Prets-C5CPp1Jp.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DCHjjhsU.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-DmO2pIzq.js","assets/Previsions-xi4BfigM.js","assets/primes-de-seuil-pur-95qBSokB.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CPapmvC7.js","assets/Projets-CINOo_Xy.js","assets/Projets-COO7WDEE.css","assets/projets-DR2tBrwo.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B0l9Njq_.js","assets/purify.es-BwoZCkIS.js","assets/qr-Sc1oI1Oc.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BFy0xLsL.js","assets/quiz-5qMPWZVi.js","assets/Rapport-MpsACetY.js","assets/RattacherUneCarte-DrYImJO6.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-D5i6gzD6.js","assets/regler-Bz7nahu1.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-ByL2WDdX.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BJZKOBaZ.js","assets/releve-des-avis-zIprJCfB.js","assets/rubis-effets-pur-BtYAVSaP.js","assets/SalonFoyer-C-Gwk_Xe.js","assets/sante-des-moyens-CQ2xE-d5.js","assets/sceau-Ay-E0JpZ.js","assets/secretariat-admin-o3YKAF5e.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-HCtUS5j_.js","assets/seuils-B8ZgxsvG.js","assets/seuils-DeJq-K_U.css","assets/Signatures-D0YXK4pK.js","assets/SignerUnPdf-DKlfGmBW.js","assets/SonProchainRituel-C26W44q4.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-3d1alR8a.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BFK0sUHn.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BOQdYU7j.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CPmio-eZ.js","assets/tableau-de-bord-donnees-Dz7h7beL.js","assets/temps-GFHgslev.js","assets/Textes-DLpOzRbT.css","assets/Textes-DZXoqWIa.js","assets/tiroirs-7uGZxT_R.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-6mjsj2lV.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BUHhWBc1.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-2OvpGZYV.js","assets/TraceDuMoyen-6WgJPDMU.js","assets/Tresorerie-DYyHsQ9j.js","assets/Tresorerie-DZETscyM.css","assets/trone-7EVOLfO4.css","assets/trone-B3XyILy2.js","assets/ui-ByZ05DMq.js","assets/une-piece-un-message-CMcK6dZR.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-MxxxfuXZ.js","assets/useClotureDuJour-B1ccg9Gj.js","assets/vente-DcJGt0MS.css","assets/visios-CU1V9dlW.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C3mt1wWY.js","assets/_admin-Bnuiq9st.js","assets/_contrat-CRAVNhWh.js","assets/_piece-BJTY5FV3.js","assets/_reuni-Ce-bJOro.js","assets/_shared-Clw9eUw0.js","assets/_signature-DIa2K6L6.js","assets/_ui-CTDQe9wd.js","assets/_ui-DArw8I-7.css"];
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
