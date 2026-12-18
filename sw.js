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
const BUILD = "20261218121329";
const A_GARDER = ["./","assets/Abonnements-D-zchV3A.js","assets/abonnements-DmnZ-jwJ.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-De5XRaqn.js","assets/Acces-DU_MD7wl.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/afaire-GkBxYjsB.js","assets/AFaire-p7encDZa.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DFnwT4-N.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-UusO0kO0.js","assets/album-CQB5LQK9.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DTCLVnxc.js","assets/Analytics-CCKm5B0h.js","assets/App-Kj2F6cvn.js","assets/Appels-Cn7sf0M_.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Di1awIrW.js","assets/AtelierDesContenus-28l4ZKna.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DRjHdkkA.js","assets/Aujourdhui--vMIpyqE.js","assets/Aujourdhui-CQT8Mdtg.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Cc-G2NKm.js","assets/avant-le-fauteuil-lecture-Cic-9PMS.js","assets/AvantLeFauteuil-GyZLbzGE.js","assets/avis-fiches-LiNqGR3E.js","assets/avis-google-pont-SU5Cs1Mb.js","assets/AvisGoogle-Ckg3NwA3.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BcqPV7UL.js","assets/BadgeSuggere-BN0pQ2-Y.js","assets/besoins-FKPvv-7N.js","assets/BesoinsEtRegles-BI4RV4qO.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-DuUpcaw-.js","assets/BilanMensuel-D73g7kOj.js","assets/Branches-LvIDwsMi.js","assets/bridges-QNgG1VjV.js","assets/browser-BzBbrBKd.js","assets/cagnotte-oNMlUMMi.js","assets/Caisse-BmaS815d.css","assets/Caisse-BwoUkQTh.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DLgSbW1I.js","assets/caisse-du-soir-DBUYu68v.js","assets/caisse-fluide-pur-BmGrzkuQ.js","assets/Caisses-jmHtokY9.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-nE7vqUqa.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DEnlyy2t.js","assets/Carnet-hd-9Gdhn.js","assets/carte-XpcSFRf3.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CIlTdkMp.js","assets/CartesCadeaux-ClvaZe3e.js","assets/Catalogue-CKYakBeY.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CMAsyOp-.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-DM_KnrOY.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Bc6-BWnY.js","assets/certificat-DmASknHJ.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-wUKMM1BJ.js","assets/ChiffreDesPrestations-DttCte3y.js","assets/classement-b8T1ts6t.js","assets/Classement-BKMutHyX.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Q_jCeAp_.js","assets/cloture-du-jour-CGPHhLLz.js","assets/ClotureDuTiroir-CroPjIb1.js","assets/Coffre-CYwwGJbH.js","assets/collecte-mtn-QcFBWgVP.js","assets/components-B21rIIca.js","assets/compte-courant-ByzulCEN.js","assets/compte-J-VteCnI.js","assets/CompteCourant-almgESQ-.js","assets/Comptes-DIwZC94k.js","assets/compteur-des-remises-pur-C7nnIs7P.js","assets/Comptoir-PMWZ3NWq.js","assets/consultation-CajlixTh.js","assets/consultation-CRW6QcWf.css","assets/Consultations-BnDo_hmd.js","assets/ConsultationsVisios-BP9NtIrS.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-SwzBTURb.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C-VdSKtU.js","assets/Conversations-BPyIlgxo.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bm4jg1cg.js","assets/currency-Cd0clE4P.js","assets/Customers-DqPtMPkO.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-J9UoMzkj.js","assets/dates-BBunr0GT.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BqrMH6If.js","assets/Demandes-7mgUhYnO.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-R7tYg5Ap.js","assets/Depenses-BVF_TXw_.js","assets/depenses-saisie-5nx_5hGg.js","assets/devis-7UTOxtO1.css","assets/devis-remis-D3mYlN96.js","assets/devis-tgUKKDTU.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CuIiPex4.js","assets/diagnostic-locks-COm4M69Y.js","assets/diagnostics-au-trone-DbeUsvqh.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DMr0hR25.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-aNqcePnh.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DIctAy-e.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BUXcEQXN.js","assets/Encaissements-B_xGMRV8.js","assets/EnDirect-0hp3PojW.js","assets/enfants-bkISomiq.js","assets/Engagements-BIXEu8UA.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Dtc_iJq2.js","assets/engagements-du-mois-CosO8FSW.js","assets/EntreDeuxSeances-5HS7gpfp.js","assets/envoi-de-la-piece-BliOCzmo.js","assets/Equilibre--pF70DIu.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-D847vxmh.js","assets/es-Cw2HBHmI.js","assets/EtoileDeLAvent-CCEUAy4i.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-nzabVUue.js","assets/facture-DCaNLiOk.js","assets/Factures-B4W_5MvZ.js","assets/FenetreDeLAgent-DAPOd_vW.js","assets/FenetreDesCivilites-CR5RsaGy.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CEzl_osB.js","assets/Fil-DWkU6WCn.js","assets/finances-C8x7Mn4-.css","assets/fon-DFe6VI5S.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-B3wLRm1B.js","assets/fournisseurs-CaG-Bsk9.js","assets/foyer-OqXUtH-D.js","assets/gamme-payee-CNoc4NHi.js","assets/Gerard-CqFrsQyq.js","assets/gerard-donnees-DUAyFNkc.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-D9PqfclJ.js","assets/gestes-du-dossier-B6-fgZ6h.js","assets/GestesDuRendezVous-BoaHlELQ.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-B9ksGmHY.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DtFfi-wi.js","assets/ia-centre-DJkQ5pxm.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BYDe6hQA.js","assets/index.es-BUnWuXPf.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B8O3_Q5D.js","assets/jspdf.es.min-BGFOJsnI.js","assets/JustePrix-CmSLljbm.js","assets/kkiapay-CHWnk4LR.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-t-2bkmSX.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-B1MbZZrh.js","assets/Laboratoire-BcGGAOCE.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DUzZgv6q.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DEtaFRUx.js","assets/LaMargeReelle-CMUpAAwM.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CKoZa2R2.js","assets/le-paiement-pur-BwSZlICm.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-3EBYenBO.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CY85S7-3.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B7WrANwg.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-XbXTdBHh.js","assets/LesPaiements-Bxug6WzS.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-DVVyZNn3.js","assets/Marketing-DDL75j7o.js","assets/MarketingBranche-xdRPcMNr.js","assets/Marque-CAsEtZuU.js","assets/MesPourboires-BAFBoThR.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DxMTRoBO.js","assets/MesTaches-BqhqIaDM.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-FMfPZz2z.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DO7GIZzc.js","assets/objectifs-BvWvfpXc.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D1W2EthF.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-UtVllEaC.js","assets/opale-6YeIGazY.js","assets/opale-plafond-pur-DaDx2XUZ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DzxcBhe_.js","assets/PaieParMtn-BUVeb-Q4.js","assets/paliers-CYQ4L3em.js","assets/pannes-des-moyens-DsPE6G8U.js","assets/Parametres-DsCm63kp.js","assets/parcours-DDN1INiT.js","assets/Parrainages-CYU4ib_E.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Bxjj7yrF.js","assets/pdf-BblhY7rC.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DNPDEp1K.js","assets/Personnel-BgA0T9Ao.js","assets/photo-Bsmm5Pt1.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DW24StAl.js","assets/Pourboires-Ccviz-BV.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DWBFVVIe.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dn4lcl8A.js","assets/Prets-uUeDfZ6B.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BJ5DgW0N.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BpyOPQZ9.js","assets/previsions-pur-b_CBlNGi.js","assets/primes-de-seuil-pur-2wHu6o7O.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-LfUB0TrW.js","assets/Projets-COO7WDEE.css","assets/Projets-DeSsSg1p.js","assets/projets-Dr9PMdlP.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B5DAcmHH.js","assets/purify.es-BwoZCkIS.js","assets/qr-Ciz66dkZ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CGEE_Y3m.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DPa1uQxq.js","assets/RattacherUneCarte-BZRZLoY3.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-F5B-M4NA.js","assets/regler-BJ8pJVCB.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CnxiXvXf.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/releve-des-avis-DOXa1i-y.js","assets/SalonFoyer-DFenyzCC.js","assets/sante-des-moyens-Pu3QrKm7.js","assets/sceau-BihFSa_E.js","assets/secretariat-admin-BUBm_e90.js","assets/Secretariat-Bg4xoawW.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DLINM2TI.js","assets/Signatures-C2yc3llk.js","assets/SignerUnPdf-BKl6UPIh.js","assets/SonProchainRituel-7DR1omCM.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BeSpNJ8I.css","assets/SonProgramme-DTwnOOWo.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DD37bTnr.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-WqO7w5sc.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-pgvXx2fX.js","assets/Tableau-UY9jjwuO.js","assets/temps-D4D8AWpZ.js","assets/Textes-CpwY9c5s.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CbF4Emnb.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-C6Ye4aLG.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DGnb73V-.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DlOgjlPZ.js","assets/TraceDuMoyen-BP-GNLLM.js","assets/Tresorerie-B0GxvSJK.js","assets/Tresorerie-DZETscyM.css","assets/trone-C0W99NVs.js","assets/trone-CVe5vcbK.css","assets/ui-BCxe1pps.js","assets/une-piece-un-message-BXC95K1X.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CU1h2IyR.js","assets/useClotureDuJour-BN6TImDP.js","assets/vente-DcJGt0MS.css","assets/visios-BrjHD6vd.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-QKFe7IB5.js","assets/_admin-B1I_ACe7.js","assets/_contrat-DC0s1p6m.js","assets/_piece-D0E1A-La.js","assets/_reuni-BFB1m_kL.js","assets/_shared-BbOl2NjO.js","assets/_signature-DZMAqZ9X.js","assets/_ui-DArw8I-7.css","assets/_ui-DKqB_6Fj.js"];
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
