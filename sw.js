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
const BUILD = "20261225174422";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-DNtCJjtP.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-EDbOGnZr.js","assets/Academie-C0frE4b0.js","assets/Acces-BGFq2gCO.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-Bw6D9kM-.js","assets/afaire-CrF44ggA.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CPkdbTVj.js","assets/agents-donnees-CjRm8TSc.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-3zyfaa0T.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-D-jvhrNN.js","assets/Analytics-BsArMbde.js","assets/App-BsFnTQlV.js","assets/Appels-DTI0xMTL.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C7EtsNUs.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-z0Kucf7Y.js","assets/Audience-Hr3ldZNo.js","assets/Aujourdhui-BD4l5YAr.js","assets/Aujourdhui-C0detMYK.js","assets/Aujourdhui-CA814B87.css","assets/auth-OkQTR-Bd.js","assets/avant-le-fauteuil-lecture-BMfg3E34.js","assets/AvantLeFauteuil-DbkTbZ5R.js","assets/avis-fiches-zxTVlciu.js","assets/avis-google-pont-CXkoHalL.js","assets/AvisGoogle-BIKKlbSo.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CBL2FttR.js","assets/BadgeSuggere-BpgMOzav.js","assets/besoins-BKmb280K.js","assets/BesoinsEtRegles-BjqqzLf8.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CXM9cCJJ.js","assets/BilanMensuel-PV8FMxQE.js","assets/Branches-DaexI4Ze.js","assets/bridges-DvqSBNTy.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-Bpi4c-26.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-DzXf1rY-.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BWblt21-.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BeNKFb71.js","assets/caisse-fluide-pur-B0N3dABk.js","assets/Caisse-h1JsVovD.js","assets/Caisses-BoWGXBMP.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D99zS1wC.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CRt0WWgj.js","assets/Carnet-YM0VPUWp.js","assets/carte-CyJYj8zP.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CKIo7NhL.js","assets/CartesCadeaux-BSBcwLY4.js","assets/Catalogue-CSM7zrxT.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Dtu8QnfE.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BwiLIdiF.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-ClfYgp8i.js","assets/certificat-C8Z_aV6i.css","assets/certificat-CDN079xv.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-DU3KupBc.js","assets/ChiffreDesPrestations-BFjIx2SV.js","assets/classement-BiCK_15_.js","assets/Classement-CHlAAy8r.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Dvth7dG0.js","assets/ClotureDuTiroir-Bg6bw-xy.js","assets/Coffre-DvtTQcER.js","assets/collecte-mtn-Boy6w2BL.js","assets/components-CEKE413u.js","assets/compte-Cbk-lfgG.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-ChQWgmGF.js","assets/Comptes-CcFju_Nf.js","assets/compteur-des-remises-pur-J3QLGJ9T.js","assets/Comptoir-Cwu9YH7-.js","assets/consultation-DyMtnRqI.css","assets/consultation-WSeOx6lM.js","assets/Consultations-B8ZSeGmr.js","assets/consultations-rubis-CXD3tLsy.js","assets/ConsultationsVisios-DdEUTrZF.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-jBFgVId9.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-izpge3nD.js","assets/Conversations-D3KMEitt.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Df0TO3rK.js","assets/currency-Cd0clE4P.js","assets/Customers-CDIUYUtQ.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DqFXaMpf.js","assets/dates-smpmQM_U.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Bup3xhJ7.js","assets/Demandes-CRQUX3tc.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-UerS8PUq.js","assets/Depenses-jmACD_Qp.js","assets/depenses-saisie-DUxmwh-D.js","assets/devis-7UTOxtO1.css","assets/devis-BgjW2Hjj.js","assets/devis-remis-CfXrPD5E.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BvXwhCDb.js","assets/diagnostic-locks-C5criJN1.js","assets/diagnostics-au-trone-B5HZ-X9V.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-CFVUGA2w.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions--aHJSi2X.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CVVOTZh9.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Pjh4gqly.js","assets/Encaissements-DocG_lvk.js","assets/EnDirect-D-dAEj79.js","assets/enfants-DFtGZLxD.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-CoCkzhoP.js","assets/engagements-coffre-Cx6mk4mQ.js","assets/engagements-du-mois-BbWOEeMT.js","assets/EntreDeuxSeances-BS4RCk9e.js","assets/envoi-de-la-piece-Cb2_c5-M.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BR4Yl0UQ.js","assets/Equilibre-ey5W4MEQ.js","assets/es-BcSDS7My.js","assets/EtoileDeLAvent-tIHjMQcy.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DIrY6O1Q.js","assets/facture-jPGusvjw.js","assets/Factures-DizRICdB.js","assets/FenetreDeLAgent-DEXPt3ie.js","assets/FenetreDesCivilites-CMOmyM3g.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DIiUoHM5.js","assets/Fil-BMUrvjce.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-t8EVXlQU.js","assets/fournisseurs-Bsia7b87.js","assets/Fournisseurs-Cj2_-krA.js","assets/foyer-C3ocnSJm.js","assets/gamme-payee-oU_v-g1l.js","assets/gerard-donnees-WzrjeI5_.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-sMDgRKP_.js","assets/gestes-conversation-dBYEaLZp.js","assets/gestes-du-dossier-k3SDruA3.js","assets/GestesDuRendezVous-CMpL5OAN.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DjhmKxEO.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D0jOz6JJ.js","assets/ia-centre-B7yGcDES.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DC4A4O-D.js","assets/index.es-Cxd2Goxj.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DF_oEfLG.js","assets/jspdf.es.min-DuhrWZkH.js","assets/JustePrix-mdVdmhDw.js","assets/kkiapay-vf-DVthk.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BUQfU291.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DBmFPACi.js","assets/Laboratoire-BbgvJM_5.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-D7OmqMOp.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-D4VV4FzA.js","assets/LaJournee-qOjjg6b4.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-CPew1125.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BjqaMPAX.js","assets/le-paiement-pur-CjTOcS1W.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-Dut1S1I-.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-D_1Zqz5q.js","assets/LePoint-B_HurXA0.css","assets/LePoint-CIXUi7S2.js","assets/les-paiements-D2haWIkv.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CJF61phx.js","assets/LesRegles-BXRMItsH.js","assets/LettresAuDossier-1QKmKl59.js","assets/Marketing-CPFPe55m.js","assets/MarketingBranche-DTMkU0UM.js","assets/Marque-cF9KF-RN.js","assets/memoire-des-prix-Doi1KE1P.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-pvZMmxDG.js","assets/message-du-foyer-pur-CIlYwQfW.js","assets/MesTaches-Bom7izJs.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-BlZ0Tam1.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BaJDcWJQ.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DlZndGYZ.js","assets/objectifs-du-mois-VNO97J4h.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-xf-kf_MR.js","assets/opale-BTgbHObL.js","assets/opale-plafond-pur-P5wGh2wN.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B1pqEBeQ.js","assets/PaieParMtn-DnJKadee.js","assets/paliers-CTAmVoXQ.js","assets/pannes-des-moyens-oeChlY2g.js","assets/Parametres-B7OO9Ran.js","assets/parcours-xAaRUhZP.js","assets/Parrainages-DawirP3h.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BO_JTNdq.js","assets/pdf-D-gsyAGD.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DdQGcz8q.js","assets/Personnel-BmULFXMn.js","assets/photo-XAbHLdyQ.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DKwYHxVu.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-Drv0yBY5.js","assets/Predictions-D2Geq5Et.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DEXHpV9K.js","assets/Prets-BjQj953_.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Bk5nzZDN.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DPJq-Uv9.js","assets/previsions-pur-DeHVhG9J.js","assets/primes-de-seuil-pur-DJyHAw0W.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CqSUSkeI.js","assets/Projets-16rpmV8d.js","assets/projets-CJeRpcCK.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DAQ_9meL.js","assets/purify.es-BwoZCkIS.js","assets/qr-CIt2Iha8.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-xm0j8duc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CN0yIZxZ.js","assets/RattacherUneCarte-eMbT3m-0.js","assets/Recommandations-CfvhjHSj.js","assets/reference-d-un-credit-pur-IaFcGd_n.js","assets/reference-d-un-credit-u4UxgcR-.js","assets/regler-B2FNHQJl.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BK0NmYXq.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-Dx5ljS7N.js","assets/Repas-zlsPrDF5.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-CNRORrW4.js","assets/rubis-fiches-pur-DNBMFRql.js","assets/SalonFoyer-CnuI1o3W.js","assets/sante-des-moyens-uZOCT7V8.js","assets/sceau-BLkVGp2e.js","assets/secretariat-admin-DAyS-MD3.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-OcMhxeKL.js","assets/seuils-DeJq-K_U.css","assets/seuils-Dk53ct7a.js","assets/Signatures-CQ6NgAYq.js","assets/SignerUnPdf-D0Fc84da.js","assets/SonProchainRituel-BAU08I5J.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Eye3wHYI.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Ckjg_02T.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-ztexxjdd.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CPy5aHIV.js","assets/tableau-de-bord-donnees-BoJgEewh.js","assets/temps-BSMPmuXQ.js","assets/Textes-8WNHLX_u.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Fe8th0Nv.js","assets/tpe-ClCbkwtt.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-de-poche-Y1kQMuEV.js","assets/tpe-kkiapay-DjluTJHb.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-C8d_gKvl.js","assets/TraceDuMoyen-BGoKCZOY.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-H2uTiY7N.js","assets/trone-DvLlNOBO.js","assets/trone-NrD5LcxW.css","assets/ui-JmTbfDdk.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-B2j7Alc8.js","assets/useClotureDuJour-BcyYKYmK.js","assets/vente-Ch4tUC71.css","assets/visios-CrFWgcn_.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Dz15RhQd.js","assets/_admin-BWz148Sw.js","assets/_contrat-CUfhWavp.js","assets/_piece-B6nF6KoK.js","assets/_reuni-BizjQNiZ.js","assets/_shared-Ecv5gezy.js","assets/_signature-BFhhcvqR.js","assets/_ui-B9OnEs2-.css","assets/_ui-D1vP_p2M.js"];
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
