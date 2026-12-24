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
const BUILD = "20261224022420";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-B1V_8oQ6.js","assets/abonnements-BnZiVg8r.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CFozA0Xj.js","assets/Acces-BtuBzXQx.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-B7Qz0V6a.js","assets/AFaire-BupIwcgr.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BZmui7d2.js","assets/agents-donnees-BSn1bO0g.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Br41LA0k.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BXG2XL-p.js","assets/Analytics-pAIWPA1q.js","assets/App-I7zj2rUw.js","assets/Appels-DHlvvcyd.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CLLQ2EpA.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DuofWWXZ.js","assets/Audience-J43JWTH1.js","assets/Aujourdhui-DLzl2ATh.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-sdP8ogis.js","assets/auth-D_EddK-N.js","assets/avant-le-fauteuil-lecture-Bo4h-j5x.js","assets/AvantLeFauteuil-Bm4XWzxk.js","assets/avis-fiches-D1CEcWri.js","assets/avis-google-pont-XIyvPxlN.js","assets/AvisGoogle-BSoiD1se.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DeO78njE.js","assets/BadgeSuggere-BUJIZ1n1.js","assets/besoins-cGLSBWu_.js","assets/BesoinsEtRegles-7izhKCL-.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-DtqUMFRl.js","assets/BilanMensuel-CFYIkqlu.js","assets/Branches-B0SResza.js","assets/bridges-C5GsF3eJ.js","assets/browser-BzBbrBKd.js","assets/cagnotte-nVK7fY45.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-D4YUCqzj.js","assets/caisse-du-soir-DseqslKB.js","assets/caisse-fluide-pur-CINaVym_.js","assets/Caisse-GZBLXwH0.js","assets/Caisses-DCPZfMLk.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Dq-NDws6.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BgH47cgz.js","assets/Carnet-RWB78qye.js","assets/carte-Ca0VsHG3.js","assets/carte-j3mrFVrn.css","assets/CarteModal-BYm4wkVz.js","assets/CartesCadeaux-kXVPy5cV.js","assets/Catalogue-DXOaqLqL.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-1FQ8mSgi.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BXvOc-KD.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DgL0vCTh.js","assets/certificat-C8Z_aV6i.css","assets/certificat-IC_BsEhX.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Ccj0aggB.js","assets/ChiffreDesPrestations-iLKKnMNN.js","assets/classement-CJDKpNOC.js","assets/Classement-d0BCQzAd.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-lQ8Il2OE.js","assets/cloture-du-jour-BzcT0xwA.js","assets/ClotureDuTiroir-DcrF5-8u.js","assets/Coffre-D7uxXpHS.js","assets/collecte-mtn-DWOHOl0l.js","assets/components-CW3AtLZf.js","assets/compte-courant-ByzulCEN.js","assets/compte-CQB2cZRl.js","assets/CompteCourant-DA0f_Z_y.js","assets/Comptes-CnjMMFS6.js","assets/compteur-des-remises-pur-LGazPOjw.js","assets/Comptoir-B4WNyVkV.js","assets/consultation-DyMtnRqI.css","assets/consultation-MBmAQwb1.js","assets/Consultations-DTTrovbk.js","assets/consultations-rubis-rHWd3NdE.js","assets/ConsultationsVisios-CLOLED60.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BBewXVF9.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BDxcMS2z.js","assets/Conversations-BbqKhGxR.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CZLZWRP_.js","assets/currency-Cd0clE4P.js","assets/Customers-Dq9j5jD8.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-TD5AzhzO.js","assets/dates-mOHsJqK2.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DqgsDJPv.js","assets/Demandes-W5Y_SoRk.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CXFTdx3M.js","assets/Depenses-BUFiKp3q.js","assets/depenses-saisie-Dl6-YZt-.js","assets/devis-7UTOxtO1.css","assets/devis-DelebVfJ.js","assets/devis-remis-BlHaHtXu.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D21tQA2W.js","assets/diagnostic-locks-C5y9FtDz.js","assets/diagnostics-au-trone-CoeWrNYR.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DyM1vIby.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Dkq5bOJi.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BIbcxzA7.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-5twVidXL.js","assets/Encaissements-vHdEpMHR.js","assets/EnDirect-GRJL-7A3.js","assets/enfants-B3KH9eIT.js","assets/Engagements-BbRHzNP1.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-D7ZwdBu4.js","assets/engagements-du-mois-Cgjmu701.js","assets/EntreDeuxSeances-5C_72ku9.js","assets/envoi-de-la-piece-BEgGvLDR.js","assets/Equilibre-BHrthLOx.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-um5s7i9s.js","assets/es-BtHtsIk5.js","assets/EtoileDeLAvent-kD7f6Krq.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-C7nNN9Q5.js","assets/facture-Cc5B-_pv.js","assets/Factures-BYYImDBD.js","assets/FenetreDeLAgent-Dum-4hgk.js","assets/FenetreDesCivilites-CnypQzFZ.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DnhDeZQz.js","assets/Fil-DBLGgHpn.js","assets/finances-C8x7Mn4-.css","assets/fon-DSbHkRqx.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-CBCQHdxy.js","assets/fournisseurs-CfE4qnBy.js","assets/foyer-C7cQrtVi.js","assets/gamme-payee-Da3JsoNM.js","assets/Gerard-C0DG03mR.js","assets/gerard-donnees--G4xwDIw.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Cv0ZnWKZ.js","assets/gestes-du-dossier-DVjge0_1.js","assets/GestesDuRendezVous-Dwma5ooN.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CNj-MXgy.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CxdlFP3X.js","assets/ia-centre-BQxuwrCP.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CWSl2iVG.js","assets/index.es-D6tLMpYu.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BnnyjXSC.js","assets/jspdf.es.min-CB0wyiqb.js","assets/JustePrix-BO1q5kUJ.js","assets/kkiapay-CUoQvvSE.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-d9WxHEqU.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Dwsh2k2I.js","assets/Laboratoire-BBAG0wNN.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-T2OSu6SQ.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-C8pW_yu0.js","assets/LaJournee-B78ZZLlB.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-KTkYL3De.js","assets/le-caissier-pur-DKnWb5Hb.js","assets/le-paiement-pur-u3aokpPX.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DhhTT8cX.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-df2Y2MXW.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BncKv1Dg.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-D9PjcKQ-.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DX4PawZ0.js","assets/LesRegles-BBSPcFvH.js","assets/LettresAuDossier-B1IXE6zp.js","assets/Marketing-CgakPH8K.js","assets/MarketingBranche-D8_cIeCx.js","assets/Marque-XXHe0-YD.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-_1_DdOQy.js","assets/message-du-foyer-pur-IeU8L_KO.js","assets/MesTaches-7ygu0xpP.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-r_o2uWb6.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Cl-TdpqL.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CPQTqueb.js","assets/objectifs-jc394pRi.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-DUR0LaaC.js","assets/opale-Bauj70BZ.js","assets/opale-plafond-pur-C4MCRHHj.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DnTIdJXO.js","assets/PaieParMtn-Di3M3egA.js","assets/paliers-DMYbdJ6d.js","assets/pannes-des-moyens-CTKG2Qy_.js","assets/Parametres-uWxz0pM3.js","assets/parcours-DeZ81JJ1.js","assets/Parrainages-CjsD2Bi5.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D3cnxL3j.js","assets/pdf-DkBIFMtb.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BzDgG3AU.js","assets/Personnel-D2b9dBA-.js","assets/photo-BLPoxTR0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-COu89S2a.js","assets/Pourboires-C1RE_q_H.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D8ZVY_K0.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-GuUBVVPA.js","assets/Prets-DHOxEAEj.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Cvr6cq78.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Cs41O1aK.js","assets/previsions-pur-CdpQxE8s.js","assets/primes-de-seuil-pur-DjnFPGpX.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DhUDDxjf.js","assets/projets-Cb8flxy4.js","assets/Projets-CiFRpgel.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BdI7CBhl.js","assets/purify.es-BwoZCkIS.js","assets/qr-BuOM-Pos.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C6LYZzSS.js","assets/quiz-5qMPWZVi.js","assets/Rapport-rZWvtAud.js","assets/RattacherUneCarte-Bfpp2rFx.js","assets/Recommandations-DNYcoCPZ.js","assets/regler-D6lVMcdf.css","assets/regler-DA_le8U1.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-la-seance-YHNfF_Do.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-BBr8ZjxS.js","assets/Repas-DvE8i-ep.js","assets/rubis-effets-pur-CoDCQ0bi.js","assets/SalonFoyer-BZ-_A1on.js","assets/sante-des-moyens-DgJe29Ti.js","assets/sceau-DTC9XE22.js","assets/secretariat-admin-AUVfe_Vv.js","assets/Secretariat-BmRQK3-B.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CaDpTFhH.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Cl_syc8e.js","assets/SignerUnPdf-DIcHUKBK.js","assets/SonProchainRituel-5Mpbq8Di.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BIqzIUru.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DFiYHi6l.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Bsv-e0uO.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B9n1SvvP.js","assets/tableau-de-bord-donnees-DSOo1gMK.js","assets/temps-BiV-kV3k.js","assets/Textes-DLpOzRbT.css","assets/Textes-fLJBOJ42.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DRt1xCZe.js","assets/tpe-Cnj9g24r.css","assets/tpe-CvAhupT9.js","assets/tpe-de-poche-DiESxwq4.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-C1gdMPA1.js","assets/TraceDuMoyen-2ca90piC.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-D_lPiK3Q.js","assets/trone-CL5LAmvf.js","assets/trone-DJCIglad.css","assets/ui-COyYehye.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BwkeOqUg.js","assets/useClotureDuJour-CAK2ezwX.js","assets/vente-B273bM6r.css","assets/visios-DBkJ8hlq.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DmBR-QID.js","assets/_admin-BGK24tEI.js","assets/_contrat-VtOE52IT.js","assets/_piece-BOUkJkst.js","assets/_reuni-QnlYm4Nh.js","assets/_shared-CQcI39fe.js","assets/_signature-rXgIQGTY.js","assets/_ui-DArw8I-7.css","assets/_ui-T44ZJIWr.js"];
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
