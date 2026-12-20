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
const BUILD = "20261220183256";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-Ck3fCq97.js","assets/abonnements-CLRTcml4.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BYo7YhcC.js","assets/Acces-CdtYLlxY.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-Dn44dQDE.js","assets/afaire-BlVKSq8O.js","assets/AFaire-BQwQDsNx.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DfbZutaf.js","assets/Agents-Dyan6j2f.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-Cv6DQeL0.js","assets/AlbumDeLaTete-DmVnV_Ea.js","assets/Analytics-CL_-WGbv.js","assets/App-BOeoiqmV.js","assets/Appels-Bgk3Hk-b.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Cth9h3SJ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-q59NlM7E.js","assets/Audience-Cb-cA7C-.js","assets/Aujourdhui-Dzg-8bux.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-_hPC1KE0.js","assets/auth-Bbuz_sZ8.js","assets/avant-le-fauteuil-lecture-BD4VDyea.js","assets/AvantLeFauteuil-DQ-Q4N6l.js","assets/avis-fiches-Cs_pDODV.js","assets/avis-google-pont-DCPrJtp7.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-D_8KTIYi.js","assets/BadgeEssai-Qdi__Pz6.js","assets/BadgeSuggere-VY5IArKM.js","assets/besoins-CUPZtnRg.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BmLDMukN.js","assets/bilan-B-bfPYR0.css","assets/bilan-Cu2EmmQk.js","assets/BilanMensuel-DsN7w-4a.js","assets/Branches-BwtWhzhW.js","assets/bridges-D6pDTlrg.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BdGbdxkT.js","assets/Caisse-BmaS815d.css","assets/Caisse-Br0ApLKz.js","assets/caisse-du-jour-pur-BkkKuJ5m.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-B2WzhCl6.js","assets/caisse-fluide-pur-CwBMDjcJ.js","assets/Caisses-gv_49ZKa.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CkR0z3AB.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-D5qpGR8e.js","assets/Carnet-CmZxEe82.js","assets/carte-j3mrFVrn.css","assets/carte-xYdqPfWo.js","assets/CarteModal-BxHqVMYs.js","assets/CartesCadeaux-HttPRXow.js","assets/Catalogue-Bwymrh8d.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CIwuKbgN.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-DqVLKoBN.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C2pH8vx0.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DcW4Ji7o.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DY7D5BGV.js","assets/ChiffreDesPrestations-RWhYNpbV.js","assets/Classement-CSwePkRP.js","assets/classement-CzB9UoKX.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-3xKc8ldz.js","assets/cloture-du-jour-DZx2LL_-.js","assets/ClotureDuTiroir-DBM07K8V.js","assets/Coffre-CJjahtTs.js","assets/collecte-mtn-CBkhxDxQ.js","assets/components-C1xI094d.js","assets/compte-courant-ByzulCEN.js","assets/compte-l2qdba3R.js","assets/CompteCourant-M8grrJWN.js","assets/Comptes-Dc6JAPLJ.js","assets/compteur-des-remises-pur-CUPQ-4kp.js","assets/Comptoir-CM5Jd_13.js","assets/consultation-Bkiy3hTp.js","assets/consultation-DyMtnRqI.css","assets/Consultations-CtpDI6kL.js","assets/ConsultationsVisios-D4Kd8LMC.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DdCr_Wnc.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DJJLe10U.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-nEqTrrSO.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CjO-B_FC.js","assets/currency-Cd0clE4P.js","assets/Customers-CCfEl2Cy.js","assets/Dashboard-BpHBFQUa.js","assets/Dashboard-BTJPE8sY.css","assets/dates-ukUrmTHv.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-hxt7P0Pc.js","assets/Demandes-BkcxP4TL.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DI61N_9s.js","assets/depenses-saisie-4WpBTPOq.js","assets/Depenses-uO7HrYbZ.js","assets/devis-7UTOxtO1.css","assets/devis-Bk0CCgnF.js","assets/devis-remis-CglS59Cu.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BXLFEZm5.js","assets/diagnostic-locks-CdUeSHUS.js","assets/diagnostics-au-trone-BgTdrR14.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DvF9UyNT.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-bRqm6b7u.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Ccbl9qBA.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Da_6nxmt.js","assets/Encaissements-Df52RnsH.js","assets/EnDirect-BhJ8iUM6.js","assets/enfants-Br_m7nZ6.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C5GZ7tev.js","assets/engagements-du-mois-CKWbOGrP.js","assets/Engagements-vs1IwtPe.js","assets/EntreDeuxSeances-CnajzAQX.js","assets/envoi-de-la-piece-CPtp6ScT.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DQoI9CQW.js","assets/equilibre-du-dirigeant-B_FYdOtv.js","assets/es-BfDFgOqh.js","assets/EtoileDeLAvent-DpVr8gcX.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-Cw6Kb8rU.js","assets/facture-tPKpcmNC.js","assets/Factures-DhiV6OFu.js","assets/FenetreDeLAgent-KUqXm4-M.js","assets/FenetreDesCivilites-DPrGsxfV.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dgxeh3Jv.js","assets/Fil-vJeqYSYu.js","assets/finances-C8x7Mn4-.css","assets/fon-CzvqOxPf.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BwkB0GbO.js","assets/Fournisseurs-Sgs8csIt.js","assets/foyer-5bYkSy-1.js","assets/gamme-payee-C7CIhx9h.js","assets/Gerard-asmNHIAl.js","assets/gerard-donnees-Dic6E4eI.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DdPPjSVv.js","assets/gestes-du-dossier-DsR39bnB.js","assets/GestesDuRendezVous-BVK1U47B.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C-dy4pL9.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CtOzR3_Q.js","assets/ia-centre-BKSVxeTn.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CTNTv6n2.js","assets/index.es-DQ_1WO2v.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-65oAGrK_.js","assets/jspdf.es.min-yJp9FqAu.js","assets/JustePrix-BXbrsfjc.js","assets/kkiapay-BX4GB2tI.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DvEnALH3.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CjLtTdlc.js","assets/Laboratoire-CusZtyxK.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Ds4-CcuB.js","assets/LaJournee-Cb2uSWNh.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-CUNndwEJ.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BbfzpsXp.js","assets/le-paiement-pur-zKotVOcI.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BqlN91uu.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BJxUQx9i.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-Bk-7yNhP.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BAILoMfR.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-YP_My9JK.js","assets/LesRegles-B0drMq1A.js","assets/LettresAuDossier-DQgsqDTL.js","assets/Marketing-Di5tGjCM.js","assets/MarketingBranche-mdHYRaIt.js","assets/Marque-DTgCldJt.js","assets/MesPourboires-80zuCXdU.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-CEl6d-tY.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dmel2TNl.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-f1H9xMp1.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DCo_2p-u.js","assets/objectifs-CDO4Lxrf.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DR8XUTHE.js","assets/Occupation-Bmbx1H6S.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CxxoaHTT.js","assets/opale-plafond-pur-MYLJf2Ex.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CwBZYnmR.js","assets/PaieParMtn-DMrP1Yj6.js","assets/paliers-CnWw412Q.js","assets/pannes-des-moyens-DdHwymGF.js","assets/Parametres-DR5pYA4-.js","assets/parcours-DqzOA7c3.js","assets/Parrainages-B35ECcQy.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Dh1ZrqHt.js","assets/pdf-dhKd-162.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-qpS8e8z8.js","assets/Personnel-1yUP2AvC.js","assets/photo-DHXUwqVv.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D6n8IyKW.js","assets/Pourboires-D90Vl444.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Dk4VT_KH.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dcm9PrC5.js","assets/Prets-C1baXVl-.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BmkzQSex.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-D9uObB8s.js","assets/previsions-pur-DaoNNuOE.js","assets/primes-de-seuil-pur-CdfRJFak.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-hMXqSCJs.js","assets/Projets-BC_K_6_-.js","assets/Projets-COO7WDEE.css","assets/projets-CrUdaO0j.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CEa8_FNW.js","assets/purify.es-BwoZCkIS.js","assets/qr-CTKl55Ny.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Cdr6uwFB.js","assets/quiz-5qMPWZVi.js","assets/Rapport-tCQ2D-uA.js","assets/RattacherUneCarte-CGfoPayr.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-DNyG6Lx4.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BEYZ3bqK.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/regler-xu3gmrlE.js","assets/releve-des-avis-CVcZluDC.js","assets/rubis-effets-pur-ByLCSuOy.js","assets/SalonFoyer-DIgV__JN.js","assets/sante-des-moyens-BHh_-npA.js","assets/sceau-D2sBow3g.js","assets/secretariat-admin-Ao9inkYJ.js","assets/Secretariat-CJhPdNov.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BlokiDH7.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BsI1U1Ys.js","assets/SignerUnPdf-CiZrBVan.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-SsdovYMf.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BVC7Ed57.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D4srP_Ai.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Bi_XsetV.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CNemubb1.js","assets/tableau-de-bord-donnees-CeeWx44e.js","assets/temps-CQGji1UE.js","assets/Textes-DLpOzRbT.css","assets/Textes-DoUU8Ai1.js","assets/tiroirs-C5-OQB0x.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CD7ZNFvO.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BZEc0_LA.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-B-AFIvsj.js","assets/TraceDuMoyen-DEKQrcYs.js","assets/Tresorerie-B1f8NDTa.js","assets/Tresorerie-DZETscyM.css","assets/trone-BsxYW3Ra.css","assets/trone-RSA5SVvb.js","assets/ui-BFCTo3A2.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Ce-GkxCe.js","assets/useClotureDuJour-DMNaX4ke.js","assets/vente-B273bM6r.css","assets/visios-DqMX-93N.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CddnWQhv.js","assets/_admin-DRAAyIag.js","assets/_contrat-Bs_smVaW.js","assets/_piece-DLB2GIjZ.js","assets/_reuni-BcPQ5t3E.js","assets/_shared-CE5ESION.js","assets/_signature-C0WXs-Ih.js","assets/_ui-C7esM48I.js","assets/_ui-DArw8I-7.css"];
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
