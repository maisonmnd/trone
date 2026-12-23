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
const BUILD = "20261223070328";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-14IEo2cX.js","assets/abonnements-DjAJUqth.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CYn4qU1v.js","assets/Acces-F3m7q3BK.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-Bn1ypU6O.js","assets/AFaire-nNEjg-Yc.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CbymrvIB.js","assets/agents-donnees-MKvrD0MG.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-D0Zf0DmQ.js","assets/AlbumDeLaTete-Omghg4Ni.js","assets/Analytics-ZlJ1Uf3x.js","assets/App-BnEdK2wh.js","assets/Appels-D3YY-jAi.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DAF_htIr.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DsLg3UoE.js","assets/Audience-WlALN6_T.js","assets/Aujourdhui-Bavjfist.js","assets/Aujourdhui-BtWpiZQ3.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Bsvinm1Q.js","assets/avant-le-fauteuil-lecture-D8z_D5D_.js","assets/AvantLeFauteuil-D-XTAwsF.js","assets/avis-fiches-DdPZ9tui.js","assets/avis-google-pont-Kg1XYvun.js","assets/AvisGoogle-C8F5AonB.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-h-3FnZV5.js","assets/BadgeSuggere-CZznP_T7.js","assets/besoins-Ccb-nU6J.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Bycx4N-W.js","assets/bilan-B-bfPYR0.css","assets/bilan-BCeiPgV5.js","assets/BilanMensuel-Bu2QlEft.js","assets/Branches-CBbAO0Qq.js","assets/bridges-BSPSv20B.js","assets/browser-BzBbrBKd.js","assets/cagnotte-AmnoxQYJ.js","assets/Caisse-BmaS815d.css","assets/Caisse-Cwt43trF.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DUyZXdIN.js","assets/caisse-du-soir-BxZQ2LUo.js","assets/caisse-fluide-pur-B30BIraf.js","assets/Caisses-DfYSDbyS.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CJXgKqAB.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DP-WuJbh.js","assets/Carnet-CPP-AezA.js","assets/carte-CdErdKAO.js","assets/carte-j3mrFVrn.css","assets/CarteModal-I33TlxA5.js","assets/CartesCadeaux-pL36E7Tj.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-zuds72YG.js","assets/ce-qu-elle-prend-pur-BX1lp1-E.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-D1wqM_xS.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BpRqY2Mm.js","assets/certificat-C8Z_aV6i.css","assets/certificat-CqsXfShm.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-hea9mH4E.js","assets/ChiffreDesPrestations-D0blFPDh.js","assets/Classement-BzOe2wk8.js","assets/classement-pur-DgNYRo7t.js","assets/classement-reoCZ-73.js","assets/classement-T9x-HPwd.css","assets/client-C0XS_IMp.js","assets/cloture-du-jour-DJoDLcVZ.js","assets/ClotureDuTiroir-7WRHPgd1.js","assets/Coffre-5lSeHn7T.js","assets/collecte-mtn-CtOqEN-R.js","assets/components-ml4fszfQ.js","assets/compte-BuD7eQ2t.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DyvT92tY.js","assets/Comptes-CHSulP6M.js","assets/compteur-des-remises-pur-BvrfnKNZ.js","assets/Comptoir-FjS9NdK5.js","assets/consultation-DyMtnRqI.css","assets/consultation-Dz7gN2jp.js","assets/Consultations-Bze0fE_O.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DpqDsz0F.js","assets/consultNotes-4DxkRwfD.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BgPxai-i.js","assets/Conversations-D-bcplLp.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CdEA7yGz.js","assets/currency-Cd0clE4P.js","assets/Customers-iYFQzuhK.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D-7OczwG.js","assets/dates-VGdLe2Ia.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BDa11qsF.js","assets/Demandes-NXKP_IUA.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-ouS9ylsY.js","assets/Depenses-CU4oqTkr.js","assets/depenses-saisie-lGH76G8O.js","assets/devis-7UTOxtO1.css","assets/devis-BQQtJKtq.js","assets/devis-remis-DfrgwNDn.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BlcOeV4i.js","assets/diagnostic-locks-ZLAdHPLt.js","assets/diagnostics-au-trone-1Aq-_099.js","assets/Dictee-BTY1uSNG.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-C5RWQ_SA.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/DOuEllesViennent-TzCYg59a.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-wP4pw9vY.js","assets/Encaissements-BI61GOWM.js","assets/EnDirect-CRD54rH4.js","assets/enfants-CaLQJK7m.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-Co32G21p.js","assets/engagements-coffre-BCijmEwa.js","assets/engagements-du-mois-B8AoYvW0.js","assets/EntreDeuxSeances-Cu_k1tac.js","assets/envoi-de-la-piece-BxyLA-8E.js","assets/Equilibre-Ang8ZUsz.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BrVgCvkC.js","assets/es-Ct9fJs5h.js","assets/EtoileDeLAvent-C5aJjeAO.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DTlhd5Rk.js","assets/facture-C7FlOMB2.js","assets/Factures-FSrP0Rn3.js","assets/FenetreDeLAgent-Dfc20sKV.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDesCivilites-_c1UQ3Ec.js","assets/FenetreDuPoint-zz2RvklB.js","assets/Fil-Do9-vKT_.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-rDhYnnnC.js","assets/fournisseurs-BGCaa6Sy.js","assets/Fournisseurs-BOUcINFl.js","assets/foyer-D1NOvlN8.js","assets/gamme-payee-BSqfHMIW.js","assets/Gerard-CisvZvZe.js","assets/gerard-donnees-BGKajI5i.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CQVw0bek.js","assets/gestes-du-dossier-Dn_GMZoJ.js","assets/GestesDuRendezVous-ClfHtZ7v.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-jyWWsxOk.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BHOX5gfp.js","assets/ia-centre-DjK4qwZw.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-dQ9vTxWF.js","assets/index.es-CVeL7fwj.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B_ftHdSU.js","assets/jspdf.es.min-DPnVoGDl.js","assets/JustePrix-5xFQh22G.js","assets/kkiapay-IrCh7LJ0.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DuG6xhOE.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-caUQQilv.js","assets/Laboratoire-CPq9C6PF.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Bvi-Ww9p.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-CRiRZWCI.js","assets/LaJournee-DjC5Xjh3.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DwjQkiTk.js","assets/le-caissier-pur-DVlE0GdG.js","assets/le-paiement-pur-CIWoVSxW.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CfsMJAPk.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CFOq2XHh.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CTMLuxcY.js","assets/les-paiements-ulIw1B4w.js","assets/LesPaiements-BEDGkcId.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-p1lOlDqq.js","assets/LettresAuDossier-BgZyCtdn.js","assets/Marketing-Bwhg3JpB.js","assets/MarketingBranche-BlAxY1aw.js","assets/Marque-C__hUdRm.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DBHe0CdB.js","assets/message-du-foyer-pur-D2OTL-e5.js","assets/MesTaches-C4D-vYeu.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-g_XDFgOf.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CmATKhJo.js","assets/objectifs-CVXXpTpA.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CGVrHYOb.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-n8XdnBnH.js","assets/opale-6D6K0NuI.js","assets/opale-plafond-pur-CUTG-pIU.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BWxsyLlt.js","assets/PaieParMtn-C0ZU6myu.js","assets/paliers-BD8dOgkq.js","assets/pannes-des-moyens-BnWTF3CR.js","assets/Parametres-xjUIeuQR.js","assets/parcours-Cu3qzh3x.js","assets/Parrainages-CiwKBaPe.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BXUw022x.js","assets/pdf-DeKa1O_w.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-B5SJ6yC3.js","assets/Personnel-CDgu-wlK.js","assets/photo-nToyR3c0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DxikD4nh.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-gZqgUT1i.js","assets/Predictions-BHV5xKAT.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CWR8ES-P.js","assets/Prets-CVHE4-7J.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-ClDvzL4h.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BcHxVRlN.js","assets/previsions-pur-BUg2Hads.js","assets/primes-de-seuil-pur-Bgr7RefX.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-KhO-sNf7.js","assets/projets-Bsx8_edr.js","assets/Projets-COO7WDEE.css","assets/Projets-FsV04ub4.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DjTwb0Sg.js","assets/purify.es-BwoZCkIS.js","assets/qr-CB5Bj5Wo.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CKTCaHcH.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CFfjq_y8.js","assets/RattacherUneCarte-CKFG4wBg.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-CB53dujR.js","assets/regler-CvzwWrd5.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-B-yslXLp.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CywoL43Y.js","assets/Repas-Bz0YUN79.js","assets/rubis-effets-pur-E3FMpqAW.js","assets/SalonFoyer-CRzV6Z6d.js","assets/sante-des-moyens-C26a0U_J.js","assets/sceau-CElNXaoA.js","assets/secretariat-admin-rG2qafbC.js","assets/Secretariat-BCnzOfKO.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-fJray44r.js","assets/Signatures-Dgl2WvSu.js","assets/SignerUnPdf-DZQR2vqe.js","assets/SonProchainRituel-D8NxDyyr.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BDkwaCUz.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-B5kcFrpP.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CttaS7cZ.js","assets/systeme-BT1eBXHN.css","assets/Tableau-ByIe0BAr.js","assets/tableau-de-bord-donnees-zlc7qsAM.js","assets/temps-BPhgbgwZ.js","assets/Textes-BiNMfNkF.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Cr7lKaGa.js","assets/tpe-BkEH7bic.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CW4sPXzM.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DPSuUKn3.js","assets/TraceDuMoyen-BW1x-EQM.js","assets/Tresorerie-C1bU7vjX.js","assets/Tresorerie-DZETscyM.css","assets/trone-DDxyq_2k.css","assets/trone-i36TKDD0.js","assets/ui-H5mHWgFb.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-D0R1y6Zm.js","assets/useClotureDuJour-D39NQ6Vm.js","assets/vente-B273bM6r.css","assets/visios-Pm9ieUMt.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CwceKac8.js","assets/_admin-CoMwRxY1.js","assets/_contrat-C3IPPgsp.js","assets/_piece-DYuUagkO.js","assets/_reuni-CI7AcOq2.js","assets/_shared-BUYDx5nR.js","assets/_signature-DnbGwCXH.js","assets/_ui-CkdzlCZQ.js","assets/_ui-DArw8I-7.css"];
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
