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
const BUILD = "20261224025749";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-BbdO3keM.js","assets/Abonnements-D8E7e9Yd.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-f3XBwJuU.js","assets/Acces-C1bHVm4b.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-7mQb_R9D.js","assets/afaire-_uypu-jj.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-aJX0fmu6.js","assets/Agents-Dvu1p3Dk.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DDlVCJw2.js","assets/AlbumDeLaTete-DjUIccik.js","assets/Analytics-DD9eUVn9.js","assets/App-Cu_bR-yk.js","assets/Appels-BGGSkCIK.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bxbi_1xI.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-D8IuSjZh.js","assets/Audience-BvmN96Vu.js","assets/Aujourdhui-CsRi1HoB.js","assets/Aujourdhui-CTvBJUKh.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-C2xyjmDo.js","assets/avant-le-fauteuil-lecture-ChTjArdg.js","assets/AvantLeFauteuil-BEECf5Yq.js","assets/avis-fiches-Hk5Feyl7.js","assets/avis-google-pont-DUe6MzR5.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DnfsGPew.js","assets/BadgeEssai-C5ZVfDnE.js","assets/BadgeSuggere-3DBipcgq.js","assets/besoins-Cj-UvMly.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Bnt8IsZY.js","assets/bilan-B-bfPYR0.css","assets/bilan-nUDpKfzk.js","assets/BilanMensuel-Cc3BXKo3.js","assets/Branches-Df4wE2Ci.js","assets/bridges-BHgm13h4.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CXPgnNz8.js","assets/Caisse-BmaS815d.css","assets/Caisse-DGojire9.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-Nsc7cTuk.js","assets/caisse-du-soir-DmO2F7gB.js","assets/caisse-fluide-pur-gCz2ZPi_.js","assets/Caisses-ChPqLiGJ.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CPnwwOKK.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-B5zjqI8r.js","assets/Carnet-DOiBgGC5.js","assets/carte-FfRnNYmo.js","assets/carte-j3mrFVrn.css","assets/CarteModal-Ch5npzWi.js","assets/CartesCadeaux-BeCkULda.js","assets/Catalogue-DNtAPqVE.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CEgJNRHb.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BRKZHOGb.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DD5od_nq.js","assets/certificat-BPmxtHqd.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Dj_kh6n9.js","assets/ChiffreDesPrestations-7yeqfWSf.js","assets/classement-C1OP7DlL.js","assets/Classement-CL3WeLkA.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CNm56m8R.js","assets/cloture-du-jour-DtKeUE-z.js","assets/ClotureDuTiroir-CQGmDNxA.js","assets/Coffre-DvJ3EiDu.js","assets/collecte-mtn-DSTwYUY3.js","assets/components-C57jfjnA.js","assets/compte-courant-ByzulCEN.js","assets/compte-yUl4b1h_.js","assets/CompteCourant-oUx-4108.js","assets/Comptes-DfHgZ2iI.js","assets/compteur-des-remises-pur-COLL8U0r.js","assets/Comptoir-DTcRkqcB.js","assets/consultation-BIaSAwKl.js","assets/consultation-DyMtnRqI.css","assets/Consultations-iPunENoy.js","assets/consultations-rubis-CGLRLznz.js","assets/ConsultationsVisios-DHKijBPg.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BzoRhjyS.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DiJxyALA.js","assets/Conversations-Bq8zYLW4.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-geNcf7TC.js","assets/currency-Cd0clE4P.js","assets/Customers-DnoAMoiO.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-C5UjoP_g.js","assets/dates-BRJVRG-q.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CINiK7Cs.js","assets/Demandes-BnqjfD9v.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BYXHwYbQ.js","assets/Depenses-BLM8_4Dp.js","assets/depenses-saisie-89_CCe4T.js","assets/devis-7UTOxtO1.css","assets/devis-BwlkvkZi.js","assets/devis-remis-CNwXe9pH.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-Cz7ox7U1.js","assets/diagnostic-locks-OJj71EKi.js","assets/diagnostics-au-trone-BW16_DQx.js","assets/Dictee-B7K_ol87.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-D-pxiPOL.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BrAUefwH.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CKS4TAvM.js","assets/Encaissements-TZt4ZW2b.js","assets/EnDirect-B1K1ivPO.js","assets/enfants-DTw5Q-e1.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DsTzjOQk.js","assets/Engagements-D4VsYicF.js","assets/engagements-du-mois-DMzBMAxd.js","assets/EntreDeuxSeances-ClVAlM8j.js","assets/envoi-de-la-piece-BTvMwpeq.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CRTrFJjG.js","assets/Equilibre-ZCNmmkVg.js","assets/es-Dy3Bq_JW.js","assets/EtoileDeLAvent-BoEqrcc1.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-1WGiCEIY.js","assets/facture-CamrUr-b.js","assets/Factures-BnWhIUGG.js","assets/FenetreDeLAgent-B3uxr9Iv.js","assets/FenetreDesCivilites-DJar1Iyx.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CMo4DKZJ.js","assets/Fil-DSni4OeS.js","assets/finances-C8x7Mn4-.css","assets/fon-D69Twq2n.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-CiE-honQ.js","assets/fournisseurs-Du0BgPDs.js","assets/foyer-DOVvxIgZ.js","assets/gamme-payee-FhtfMTZV.js","assets/Gerard-ChtS_b2M.js","assets/gerard-donnees-B1WZXjS_.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CUoXE2Vy.js","assets/gestes-du-dossier-BZ-7-0ql.js","assets/GestesDuRendezVous-BUtWEK5H.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BKMQtmO0.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BRhFWi4y.js","assets/ia-centre-BjTiL8un.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DoCnVJ70.js","assets/index.es-qRquAK4V.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Cle2D-bh.js","assets/jspdf.es.min-chHww9dZ.js","assets/JustePrix-7It00fzn.js","assets/kkiapay-CHFft05L.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-D08_8BMX.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DJgRT2Ph.js","assets/Laboratoire-lRhJu2Pa.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CzEGoMM3.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DzT5nE0R.js","assets/LaJournee-BwN5tR7f.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-vTxsVhe2.js","assets/le-caissier-pur-BpZiAU8R.js","assets/le-paiement-pur-u4JbwjOA.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DfQ7-62W.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-Iy5hGlnS.js","assets/LePoint-B_HurXA0.css","assets/LePoint-Cd6pVwlr.js","assets/les-paiements-2TrVYrKq.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CF53NklM.js","assets/LesRegles-D99iIJJX.js","assets/LettresAuDossier-CD5eDxbE.js","assets/Marketing-rQ8RcqW8.js","assets/MarketingBranche-qMHt_Sr8.js","assets/Marque-CwcKqCbW.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-GZRB24Cb.js","assets/message-du-foyer-pur-BAuPbRze.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dfb1WYFp.js","assets/MonMois-Bbhf9pka.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CkLXlVqP.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BFRaY_Vm.js","assets/objectifs-gOFM0Dt8.js","assets/Occupation-CiRheABL.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CLAnzU9N.js","assets/opale-plafond-pur-DwFk1h0o.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-xhOuMUcT.js","assets/PaieParMtn-a7iWZByj.js","assets/paliers-CfnqFaWm.js","assets/pannes-des-moyens-DzMuRQgv.js","assets/Parametres-D-kpryfG.js","assets/parcours-CHVoEXE1.js","assets/Parrainages-DS12tRgQ.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C1IfpRWJ.js","assets/pdf-CVYHJh3Z.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DYr6VTqb.js","assets/Personnel-B3FapMko.js","assets/photo-uG-VA_p9.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-h2wBymIX.js","assets/Pourboires-C9vAzhhr.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CFk322eG.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B6BEWukW.js","assets/Prets-v-ZJ9fbI.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BdMVyuMb.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BihstZm-.js","assets/previsions-pur-Bk4vr1L9.js","assets/primes-de-seuil-pur-Ck-kt9VR.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-B59YK5Xq.js","assets/Projets-COO7WDEE.css","assets/projets-DaR1pXoH.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-qvfjaZiq.js","assets/protocoles-B4c7EHWS.js","assets/purify.es-BwoZCkIS.js","assets/qr-BkyvE27I.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C9FKD2xp.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BJQrTjMA.js","assets/RattacherUneCarte-KmrNJSYK.js","assets/Recommandations-CIQX1kW-.js","assets/regler-D6lVMcdf.css","assets/regler-KaiM1eO3.js","assets/regler-la-seance-CtLAZ7CX.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DDegItan.js","assets/Repas-Brx6ePPt.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-B8Ld1fyl.js","assets/SalonFoyer-CJdJ2jYH.js","assets/sante-des-moyens-BlGRnQVd.js","assets/sceau-CvfA8n76.js","assets/secretariat-admin-DrdAyDNA.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Dp_TA5gH.js","assets/seuils-Dba6wWUa.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BUtbXe-k.js","assets/SignerUnPdf-DBGHRKXh.js","assets/SonProchainRituel-D1GqqKlD.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BAVbtgsP.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DwVB7coN.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D2cqJWD4.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CFLCj0D1.js","assets/tableau-de-bord-donnees-BgGzw_fY.js","assets/temps-bWn7zGts.js","assets/Textes-DLpOzRbT.css","assets/Textes-oiVIPYIX.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CTLA6Ozd.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Dx0X6H7n.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-QYQdbm6z.js","assets/TpeDePoche-Cg3sSAK7.js","assets/TraceDuMoyen-BO_HR8XD.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-EZV9oPWn.js","assets/trone-Bb-aYoPT.js","assets/trone-DJCIglad.css","assets/ui-CW0tCA9g.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BHwg87fA.js","assets/useClotureDuJour-Cwj9NfEG.js","assets/vente-B273bM6r.css","assets/visios-CXVOQtnQ.js","assets/Vitrine-BepS-Me6.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-wh6khNIO.js","assets/_contrat-uRFiIe0U.js","assets/_piece-CmBhtaHC.js","assets/_reuni-4GYlpvgA.js","assets/_shared-CQWzoEg6.js","assets/_signature-CDGKxvey.js","assets/_ui-D4ox6Pa9.js","assets/_ui-DArw8I-7.css"];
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
