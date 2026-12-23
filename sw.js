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
const BUILD = "20261223093511";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-DWT-Xrv-.js","assets/Abonnements-gK2rgDVU.js","assets/Academie-CqzmVv_B.js","assets/Acces-D92VOtRV.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-CKHnn7s7.js","assets/afaire-Drz1sISf.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CcXo04HJ.js","assets/agents-donnees-HPqHOZdu.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DCC6iJGz.js","assets/AlbumDeLaTete-Bmgnh87N.js","assets/Analytics-BtmIGCJn.js","assets/App-DXHHyAg0.js","assets/Appels-hk9jIvWH.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DQ2Oh5l7.js","assets/AtelierDesContenus-BGOM9UTB.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DejZmzHD.js","assets/Aujourdhui-BGhFTthl.js","assets/Aujourdhui-C9ZSY2Rl.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-C0D0uyUU.js","assets/avant-le-fauteuil-lecture-DGjDCz5w.js","assets/AvantLeFauteuil-flPcaO71.js","assets/avis-fiches-VibyBAZg.js","assets/avis-google-pont--uomwIVF.js","assets/AvisGoogle-Cjoff6hO.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CTzFXat9.js","assets/BadgeSuggere-BUN2Ng-E.js","assets/besoins-8NOM-nIw.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Dmsg_zGi.js","assets/bilan-B-bfPYR0.css","assets/bilan-b3WbxHLD.js","assets/BilanMensuel-CyTH_-PS.js","assets/Branches-BLkSZ_HM.js","assets/bridges-2lalAW32.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BO1beVn4.js","assets/Caisse-BeRbsCVD.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-wzMJCZpH.js","assets/caisse-du-soir-DTmrtBHc.js","assets/caisse-fluide-pur-CQzUy0A3.js","assets/Caisses-L7HzxpJf.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CXdU1Ryg.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CCgtPoVq.js","assets/Carnet-DIEMGX-V.js","assets/carte-BRdTLP6-.js","assets/carte-j3mrFVrn.css","assets/CarteModal-BegFG18K.js","assets/CartesCadeaux-CL0iZ0vE.js","assets/Catalogue-8dG0dw2m.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D7OQ1K-M.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BOfVpDpO.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CS5uqMcN.js","assets/certificat-C8Z_aV6i.css","assets/certificat-Dpn8tkpx.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CiXuXJVN.js","assets/ChiffreDesPrestations-DyTecN2_.js","assets/classement-B2Zggcru.js","assets/Classement-DMyUgKU3.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CRLuWZkY.js","assets/cloture-du-jour-B4FShngA.js","assets/ClotureDuTiroir-DC3VLZYm.js","assets/Coffre-BHRgLh17.js","assets/collecte-mtn-X_tJOuSe.js","assets/components-D9BFXhFr.js","assets/compte-CH_Cao8B.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Br_gGVEf.js","assets/Comptes-DBZOrxTd.js","assets/compteur-des-remises-pur-CL-iHAPw.js","assets/Comptoir-BgMU8im-.js","assets/consultation-DGvr6Val.js","assets/consultation-DyMtnRqI.css","assets/Consultations-DfdUSsjQ.js","assets/consultations-rubis-qyT7C-0X.js","assets/ConsultationsVisios-D2rcflet.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BsS2sbhV.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BlZzlsT3.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DlZbGT0U.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C0odLcTA.js","assets/currency-Cd0clE4P.js","assets/Customers-BKWR_YUg.js","assets/Dashboard-98qApFrB.js","assets/Dashboard-BTJPE8sY.css","assets/dates-Dhl5D9o1.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BgMKOnYT.js","assets/Demandes-Atd4dAcU.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DA_k1rjZ.js","assets/Depenses-B6GLH6AZ.js","assets/depenses-saisie-Ca1Xqzb5.js","assets/devis-7UTOxtO1.css","assets/devis-CZuFlAkT.js","assets/devis-remis-DMUP5sxJ.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CaMVanBc.js","assets/diagnostic-locks-DpWEQkiV.js","assets/diagnostics-au-trone-B0zdVp5G.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CQafbm2q.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BAxOg0_E.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BcEF0Nah.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BwjNrcJx.js","assets/Encaissements-CqesDQru.js","assets/EnDirect-DNOURarS.js","assets/enfants-DIl-Vkoq.js","assets/Engagements-BpPpdFbg.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-ZtppBlxt.js","assets/engagements-du-mois-BMd-SgAk.js","assets/EntreDeuxSeances-Cb3rMcuX.js","assets/envoi-de-la-piece-BvlaTzK_.js","assets/Equilibre-C-vmZRAH.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-Cf1eRX6h.js","assets/es-DcVVZuQp.js","assets/EtoileDeLAvent-BecOOQtp.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-B4RWcBg7.js","assets/facture-B23yWngh.js","assets/Factures-Dd5hYjQY.js","assets/FenetreDeLAgent-afK4R06c.js","assets/FenetreDesCivilites-Btp303ZN.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CFqAPOA8.js","assets/Fil-C1jCVIVP.js","assets/finances-C8x7Mn4-.css","assets/fon-DPFyC-36.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-B7o5Q4If.js","assets/Fournisseurs-BlslDTZ3.js","assets/foyer-B6TE72b7.js","assets/gamme-payee-Blkq--e1.js","assets/gerard-donnees-rQyFzgLe.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-tRFduk3i.js","assets/gestes-conversation-bNPb0U23.js","assets/gestes-du-dossier-zs1AN9I9.js","assets/GestesDuRendezVous-afMwu3fw.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CldUACxh.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-TPNXKGCl.js","assets/ia-centre-3_Gb07P4.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CmNY9PxV.js","assets/index.es-C4pcHJMG.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D1l62OaT.js","assets/jspdf.es.min-BkZHK3q4.js","assets/JustePrix-WwF8d7Y6.js","assets/kkiapay-1a0ag77J.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B_WAKTck.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DPpN1_Ae.js","assets/Laboratoire-DUw_XtE-.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-YPfUDPKp.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DBGt-rRw.js","assets/LaJournee-J2vOXOlf.css","assets/LaJournee-unN_mI0R.js","assets/LaMargeReelle-D5ZyOnpw.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-l1HignlR.js","assets/le-paiement-pur-CgreGztk.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DYemEgAz.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CNMt9ald.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CwfMDIQx.js","assets/les-paiements-Iz3x0ZsI.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-da2SafVS.js","assets/LesRegles-Zzi9h8jt.js","assets/LettresAuDossier-C-4a39uW.js","assets/Marketing-Mp_dh1pM.js","assets/MarketingBranche-Cr52dvRT.js","assets/Marque-D0okJUqp.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-D5TiWY69.js","assets/message-du-foyer-pur-C_Mfmuhv.js","assets/MesTaches-BlOVmJ08.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-CE18P-kQ.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DTNr557y.js","assets/objectifs-C5utw6qs.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B6bJSQI5.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-sHUr0V7U.js","assets/opale-plafond-pur-JfUchAn6.js","assets/opale-r5rs1ey-.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BQvlgkfg.js","assets/PaieParMtn-CGR2vaZr.js","assets/paliers-CdN4V1UD.js","assets/pannes-des-moyens-DzFzW0F2.js","assets/Parametres-5btYBKLQ.js","assets/parcours-T6mG1RDl.js","assets/Parrainages-CfMbawYR.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DLyiNN1J.js","assets/pdf-C09IGXLn.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CltkrQtV.js","assets/Personnel-bT5S2M5m.js","assets/photo-DMAyLokX.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DNYoqvfm.js","assets/Pourboires-CP1IH65s.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C4hMamni.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-0aiNNi5J.js","assets/Prets-BJ5BMe0D.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BgUnsOYP.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-D31KqT7j.js","assets/Previsions-wY2Wq22X.js","assets/primes-de-seuil-pur-D-wuaTJH.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BlxudI3d.js","assets/projets-BTrYvoOx.js","assets/Projets-COO7WDEE.css","assets/Projets-FryugqTy.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BJ6mCgDq.js","assets/purify.es-BwoZCkIS.js","assets/qr-fUhmLy-4.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Ltrteu5D.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BnlW1Rxz.js","assets/RattacherUneCarte-CvcfVel7.js","assets/Recommandations-CsCfW0Et.js","assets/regler-D6lVMcdf.css","assets/regler-DdMoFAI8.js","assets/regler-la-seance-B3hyzNwD.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DnfAIAow.js","assets/Repas-XQP7QIpV.js","assets/rubis-effets-pur-CMuywX0H.js","assets/SalonFoyer-DMsrLy1c.js","assets/sante-des-moyens-BEnoQ44_.js","assets/sceau-D8ioOy8s.js","assets/secretariat-admin-1xb1NJmU.js","assets/Secretariat-CgqTThSi.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-Yct86uYY.js","assets/Signatures-Cu3JD26f.js","assets/SignerUnPdf-CLQi12oU.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DX0nF4ZJ.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DGAQ-BJP.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BwdHDnc9.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-MdeDGcF3.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BhN_Lcc-.js","assets/tableau-de-bord-donnees-CWqAlJWO.js","assets/temps-B6chjJt3.js","assets/Textes-DLpOzRbT.css","assets/Textes-iw0gPEir.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Dagz2x95.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BXwrm1AH.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-q0-cQqIK.js","assets/TpeDePoche-BMS_qmjW.js","assets/TraceDuMoyen-DahoKAu5.js","assets/Tresorerie-DdOJQ48b.js","assets/Tresorerie-DZETscyM.css","assets/trone-D5XtikKZ.js","assets/trone-DJCIglad.css","assets/ui-D6bowU8x.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CelQ2tM_.js","assets/useClotureDuJour-CdxrEThR.js","assets/vente-B273bM6r.css","assets/visios-DG-otLLI.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Dg8YaQlO.js","assets/_admin-BwacXKH9.js","assets/_contrat-BXKtaJD4.js","assets/_piece-BeUeZ_Lk.js","assets/_reuni-Dif_Rgzb.js","assets/_shared-DqoHuryf.js","assets/_signature-Cx6PliQ7.js","assets/_ui-Bt7N0r2s.js","assets/_ui-DArw8I-7.css"];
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
