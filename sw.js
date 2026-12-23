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
const BUILD = "20261223165651";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-B55bRcm7.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-XANutgS5.js","assets/Academie-B6nglbhV.js","assets/Acces-6fyZs3lE.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-C9ZhB08f.js","assets/afaire-cS4Brkiq.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-Dp1cvVOO.js","assets/Agents-DPWVW4JO.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-CSD_Au_6.js","assets/AlbumDeLaTete-DCwownBM.js","assets/Analytics-B6NMIQee.js","assets/App-oczxP46u.js","assets/Appels-BnoA1XVv.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-KS0oarS3.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DzYjXmYD.js","assets/Audience-BoU9L64f.js","assets/Aujourdhui-6SceH96M.js","assets/Aujourdhui-B875POkM.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DNS1jfGi.js","assets/avant-le-fauteuil-lecture-DvO3SKvK.js","assets/AvantLeFauteuil-BJnpfOhk.js","assets/avis-fiches-BZWn4YNO.js","assets/avis-google-pont-Cd9dAx4E.js","assets/AvisGoogle-Bg1ii91r.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BvcGbOY3.js","assets/BadgeSuggere-BImIguiA.js","assets/besoins-BcjsnpXM.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D5Nw1lYX.js","assets/bilan-B-bfPYR0.css","assets/bilan-CWppKmw0.js","assets/BilanMensuel-DZViN3Jf.js","assets/Branches-CW0A7KjV.js","assets/bridges-PWAgL6Q9.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DKfpbitE.js","assets/Caisse-BmaS815d.css","assets/Caisse-CZ8bNbLc.js","assets/caisse-du-jour-pur-BdkibDuC.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-6Zt58Nad.js","assets/caisse-fluide-pur-BCkeDAgp.js","assets/Caisses-DB-I14Pi.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DCs3RriL.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-wuq9AX8Q.js","assets/Carnet-e1p_AH6l.js","assets/carte-C33Dga71.js","assets/carte-j3mrFVrn.css","assets/CarteModal-3Jmuyjzt.js","assets/CartesCadeaux-DTVDDRyI.js","assets/Catalogue-DYjkhw22.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CKRFGgYg.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-Dy1Ylhcs.js","assets/Cercle-CjpsYCXK.js","assets/certificat-C8Z_aV6i.css","assets/certificat-Dnd4Wx_i.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-dHpMYvmg.js","assets/ChiffreDesPrestations-CWUGfD6k.js","assets/Classement-CBh5DK79.js","assets/classement-CfgV7tzK.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C1VRg8OU.js","assets/cloture-du-jour-D5Jc1GBZ.js","assets/ClotureDuTiroir-CJVAV_57.js","assets/Coffre-BitgNXP6.js","assets/collecte-mtn-Cnh6CAzk.js","assets/components-DWxUiMoF.js","assets/compte-BkRNAztf.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DfjjWfCx.js","assets/Comptes-D-x_9PJu.js","assets/compteur-des-remises-pur-VXIkBfWm.js","assets/Comptoir-CUOeofNr.js","assets/consultation-4UzoFUbB.js","assets/consultation-DyMtnRqI.css","assets/Consultations-DY7aOi1F.js","assets/consultations-rubis-pqc-ok6o.js","assets/ConsultationsVisios-CKd9lIfZ.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DYUHtR4t.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BN0TO3G-.js","assets/Conversations-B7DG4QC7.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CIYzI9kh.js","assets/currency-Cd0clE4P.js","assets/Customers-DB_u44YT.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DCehnBH5.js","assets/dates-CzJH5UVf.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-smVsOut7.js","assets/Demandes-D7CBCL5-.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DR_iv9KQ.js","assets/depenses-saisie-BzLB18ZC.js","assets/Depenses-XMecareG.js","assets/devis-7UTOxtO1.css","assets/devis-DKBsr7tm.js","assets/devis-remis-kgycgd9Q.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CiJqpQF7.js","assets/diagnostic-locks-CExJrsZf.js","assets/diagnostics-au-trone-D69f7Q98.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DXWQ8KL_.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-C9gDaczg.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Odhhp1xe.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CDLOxX04.js","assets/Encaissements-D0i-E4VP.js","assets/EnDirect-C3Rucotl.js","assets/enfants-CUDMayIh.js","assets/Engagements-CaUh75OE.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CDVRm0gH.js","assets/engagements-du-mois-CkOJ93_g.js","assets/EntreDeuxSeances-BSLDExuz.js","assets/envoi-de-la-piece-Brcu9yUN.js","assets/Equilibre-1_kleRk0.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DdzhBQaC.js","assets/es-CleZ6ANV.js","assets/EtoileDeLAvent-BPsJgdmZ.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DHjfRBbY.js","assets/facture-C41BvsFw.js","assets/Factures-BpX4zlRE.js","assets/FenetreDeLAgent-DuDOq_LM.js","assets/FenetreDesCivilites-C_GxC7W9.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CjbvWvy2.js","assets/Fil-DM0Px2Yu.js","assets/finances-C8x7Mn4-.css","assets/fon-Db9uYjqr.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-BSbvEAzg.js","assets/fournisseurs-gySFIW79.js","assets/foyer-B3VQvNGR.js","assets/gamme-payee-CZJ9224p.js","assets/Gerard-C40YNV7H.js","assets/gerard-donnees-DKS3W7t8.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-geBxfiG1.js","assets/gestes-du-dossier-vJpthv0t.js","assets/GestesDuRendezVous-INkhMyxG.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BA7opKnV.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BLozaM_Y.js","assets/ia-centre-BQSYyf47.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-C04-WHqt.js","assets/index.es-Caam8G2-.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BqeS4trG.js","assets/jspdf.es.min-Bc5rT9CK.js","assets/JustePrix-DQgAKbHn.js","assets/kkiapay-B4osQBA1.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-SAtDaVp-.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Dh8TWSGc.js","assets/Laboratoire-CQw0Wg5Y.js","assets/LaConsultation-Bd2PYym6.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-CsfF4Pow.js","assets/LaJournee-DFbu52Wo.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-1Gs9ksEJ.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DG1lwpIU.js","assets/le-paiement-pur-COlb9Ay7.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BVXboiIp.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DEweKHa3.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-uJcN3YKc.js","assets/les-paiements-BdA5xDph.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-MGtQCTbd.js","assets/LesRegles-DVbM4mdz.js","assets/LettresAuDossier-BAsi-9HI.js","assets/Marketing-C9vMRniU.js","assets/MarketingBranche-CQhBzQTt.js","assets/Marque-FsCcGasU.js","assets/MesPourboires-Cc5RM6-z.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-wPkDVpt7.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Ci_Rc6N6.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DOarhlC1.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DjqCQtCH.js","assets/objectifs-Coui3Ndz.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C-dJAd27.js","assets/Occupation-CBCgXX93.js","assets/Occupation-DN4LWQ5V.css","assets/opale-bradOzLO.js","assets/opale-plafond-pur-Bnwu9hM9.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-zybgT3qt.js","assets/PaieParMtn-DZuXWhhD.js","assets/paliers-CX-_wbYY.js","assets/pannes-des-moyens-ldrh64PY.js","assets/Parametres-jOJ9JIgA.js","assets/parcours-gyhlxKRo.js","assets/Parrainages-3_BoC4RQ.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BVLz4Vzd.js","assets/pdf-CsL6d_1H.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-D1nKKBqD.js","assets/Personnel-UzJa2FeK.js","assets/photo-DoVKQMgX.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CUHo2hzf.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DqPx6wQi.js","assets/Predictions-D79mHPIV.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-SXM8PQQ3.js","assets/Prets-DqpD-CiA.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-kOfoqYF9.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Be29_ZgX.js","assets/previsions-pur-D0ZSh2Kk.js","assets/primes-de-seuil-pur-CEUgGSwo.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CCGrfh_d.js","assets/projets-BkuqlR7A.js","assets/Projets-BMXM97XO.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DN2N6zvY.js","assets/purify.es-BwoZCkIS.js","assets/qr-C6C1KtyQ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BHjF3nyc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BTOlkpBZ.js","assets/RattacherUneCarte-vhCRclUv.js","assets/Recommandations-CBQrLs0d.js","assets/regler-C9mIZLoq.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BcDLPHug.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-BX2Dwo4z.js","assets/Repas-B2Ltea3w.js","assets/rubis-effets-pur-BtFaLK9V.js","assets/SalonFoyer-8ikH4_jb.js","assets/sante-des-moyens-ByBhAzom.js","assets/sceau-_8itCqw9.js","assets/secretariat-admin-B6rjHXms.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-zc8E1Qeb.js","assets/seuils-DeJq-K_U.css","assets/seuils-G29xmFaX.js","assets/Signatures-VML0GT4f.js","assets/SignerUnPdf-C0niEma3.js","assets/SonProchainRituel-BxwA4NVz.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BbA2f6aM.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CQ9LjDd-.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CAAK2xqa.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Cqgqj_S4.js","assets/tableau-de-bord-donnees-Bm6f-As9.js","assets/temps-C-GGcbWW.js","assets/Textes-CajJWdPR.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CsOOlllZ.js","assets/tpe-Cnj9g24r.css","assets/tpe-CsoNsqhl.js","assets/tpe-de-poche-BHI_G1BZ.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-Dls9uvEM.js","assets/TraceDuMoyen-BNiGxCQz.js","assets/Tresorerie-Dr_clPoi.js","assets/Tresorerie-DZETscyM.css","assets/trone-DJCIglad.css","assets/trone-Dkt9VohL.js","assets/ui-B381oYHy.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-cDsGceYg.js","assets/useClotureDuJour-DmmY-CIS.js","assets/vente-B273bM6r.css","assets/visios-B0U_1FnD.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DtKRFMkW.js","assets/_admin-B-HO8SiZ.js","assets/_contrat-G70guOKt.js","assets/_piece-Bo2o1JQ9.js","assets/_reuni-Bfv3rV6-.js","assets/_shared-VwWIoe5n.js","assets/_signature-2DlLlsqi.js","assets/_ui-4m3BEbQt.js","assets/_ui-DArw8I-7.css"];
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
