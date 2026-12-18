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
const BUILD = "20261218183320";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-D01uBOXb.js","assets/Abonnements-DE30GJmt.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DCRUo3Rm.js","assets/Acces-D9kulgrS.js","assets/accord-des-nouvelles-pur-BC9-qh0A.js","assets/adresse-de-la-caisse-pur-DwGNV_OA.js","assets/AFaire-BSHPWmMb.js","assets/afaire-CIm6mQgf.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-CEchiH5p.js","assets/Agents-DzC2Ee5f.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BZhusg_G.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-CCbZhJZO.js","assets/Analytics-BIlbwnEd.js","assets/App-Bh1ZJw7t.js","assets/Appels-Bi9y_c6b.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Dr4q8Nw9.js","assets/AtelierDesContenus-CGKXLJ1n.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BBjdi6jC.js","assets/Aujourdhui-Co_mxhot.js","assets/Aujourdhui-Djho2Cv5.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DGBYqYHO.js","assets/avant-le-fauteuil-lecture-DnegDOkf.js","assets/AvantLeFauteuil-DVa8SC-f.js","assets/avis-fiches-BaAWmtOC.js","assets/avis-google-pont-DEN69EBh.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DkENvUS_.js","assets/BadgeEssai-BYWdKDCl.js","assets/BadgeSuggere-D7wjMGv5.js","assets/besoins-C3febN7J.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CagXnMNv.js","assets/bilan-B-bfPYR0.css","assets/bilan-fHYtWKrt.js","assets/BilanMensuel-oVy1Qgm2.js","assets/Branches-BQWjfUY9.js","assets/bridges-CEnR5CRM.js","assets/browser-BzBbrBKd.js","assets/cagnotte-B08altFi.js","assets/Caisse-BmaS815d.css","assets/Caisse-DO03sy34.js","assets/caisse-du-jour-pur-BtcMmYks.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-B9ltxPwa.js","assets/caisse-fluide-pur-PW5L3DlZ.js","assets/Caisses-yxpMtOyI.js","assets/Calendrier-B0UvefA9.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DsLfCIJ2.js","assets/Carnet-BpT32Yi9.js","assets/carte-CMrSBm9s.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DjbMdXip.js","assets/CartesCadeaux-B0gbzRw0.js","assets/Catalogue-CPT9oQLq.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CodsVLlE.js","assets/ce-que-savait-la-fenetre-pur-D_zdHeJy.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-z583ShcV.js","assets/Cercle-Dz-cDqQb.js","assets/certificat-DF6F3v35.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DjA4y8ke.js","assets/ChiffreDesPrestations-B6HvehXS.js","assets/Classement-BKYeo4iZ.js","assets/classement-IIYocd2g.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CJ1jrWmP.js","assets/cloture-du-jour-CGTQipAf.js","assets/ClotureDuTiroir-CL2qxNrH.js","assets/Coffre-jSAXYg5W.js","assets/collecte-mtn-Ao_hK8rz.js","assets/components-BdmIX4pu.js","assets/compte-BfHkYBG3.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DyrjqeAt.js","assets/Comptes-C36Tkydv.js","assets/compteur-des-remises-pur-qO4uukKk.js","assets/Comptoir-BgkuN2SJ.js","assets/consultation-CRW6QcWf.css","assets/consultation-DyBfsBeo.js","assets/Consultations-XdRAtb1o.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DRGEFFUn.js","assets/consultNotes-DxOswucc.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DFaPUP90.js","assets/Conversations-BY1ugRoK.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Biodm6kg.js","assets/currency-Cd0clE4P.js","assets/Customers-BLip-JX3.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CKetqeCC.js","assets/dates-Dfhz3Kep.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-j43Ocuf5.js","assets/Demandes-CIO6nksY.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DKkPEqc8.js","assets/depenses-saisie-Cz9FEgvV.js","assets/Depenses-ypQTdGk4.js","assets/devis-7UTOxtO1.css","assets/devis-remis-C4j3Upf7.js","assets/devis-T8o1VTcN.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-wa69Ck0t.js","assets/diagnostic-locks-CZ8xwiYB.js","assets/diagnostics-au-trone-DEowmcMP.js","assets/Dictee-BgrGV_RR.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-JOJA0v_X.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CpETs6qr.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DplgjX2v.js","assets/Encaissements-BZMRN0iM.js","assets/EnDirect-7jffiuhP.js","assets/enfants-CNTqDRV6.js","assets/Engagements-82PSWdYZ.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DHJhK5Nu.js","assets/engagements-du-mois-C-J0xyQN.js","assets/EntreDeuxSeances-DHpw7g87.js","assets/envoi-de-la-piece-D9-bRgea.js","assets/Equilibre-BhUImiW2.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BHlAMoFz.js","assets/es-BW1fbxWo.js","assets/EtoileDeLAvent-Di-tSIOh.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-ue3c5hr8.js","assets/facture-DXO0f_ln.js","assets/Factures-DztHLRBQ.js","assets/FenetreDeLAgent-D2R3ktVC.js","assets/FenetreDesCivilites-MFo9U-8C.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DdikY9an.js","assets/Fil-BVsZO_lg.js","assets/finances-C8x7Mn4-.css","assets/fon-DlcLhj8H.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-DkJwbeJz.js","assets/Fournisseurs-DO8JLveg.js","assets/foyer-DhkrwsbP.js","assets/gamme-payee-DaDcKCkX.js","assets/Gerard-B9BeD7TH.js","assets/gerard-donnees-BZEiZ3vD.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Domh6bom.js","assets/gestes-du-dossier-qjLoaZ5R.js","assets/GestesDuRendezVous-3pGtZMdb.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BEOZGibv.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-qERVeZ8N.js","assets/ia-centre-CLo8u2BO.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Z0JHpAyf.js","assets/index.es-BDcmV--8.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DYl3hwsV.js","assets/jspdf.es.min-CrbWl_3s.js","assets/JustePrix-ClKmbF7Q.js","assets/kkiapay-CHEQDgdS.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-pT6ARwxq.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DrCbv90R.js","assets/Laboratoire-i-FA3UDR.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-D_kEWtid.js","assets/LaJournee-Dk-jLppR.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-TjgfqaP-.js","assets/le-caissier-pur-D-w9DCoO.js","assets/le-paiement-pur-DphIg71o.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CeUJWvB_.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BfZJuO8w.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-tB2gYTmd.js","assets/les-paiements-Dcyyjtxc.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D1BtVhJP.js","assets/LesRegles-BQcoJ4Fq.js","assets/LettresAuDossier-gVTzOR_2.js","assets/Marketing-C4g83BAL.js","assets/MarketingBranche-DsHr4PDE.js","assets/Marque-Cvho00rl.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CW0w7O_A.js","assets/message-du-foyer-pur-CWTdEXES.js","assets/MesTaches-C5OnnWek.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BGDtaYnK.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-l2KSeKP6.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D1YIlLPj.js","assets/objectifs-S4QmTPso.js","assets/Occupation-DMKog6mt.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CCS62gRz.js","assets/opale-plafond-pur-3Nt8Llbz.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-zm3hhkLU.js","assets/PaieParMtn-B9pM_SLf.js","assets/paliers-CtGRJc8O.js","assets/pannes-des-moyens-DvRU1KM5.js","assets/Parametres-Dgk9ZmqC.js","assets/parcours-VLjLcWXo.js","assets/Parrainages-BuKm9vN5.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CvOLN4oE.js","assets/pdf-CKlEjl0B.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BCSMpdFw.js","assets/Personnel-Br7d25Ya.js","assets/photo-CjuQr-Y0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DsJBDOuz.js","assets/Pourboires-B8VsVbRo.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CrGIcVoI.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-551qpWlr.js","assets/Prets-J-s-n-r5.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-C88Hglpx.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Bw5o2H3y.js","assets/previsions-pur-DZNRYttV.js","assets/primes-de-seuil-pur-BdWSklO3.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DI5mHzcu.js","assets/projets--SZPcGvk.js","assets/Projets-BfqF11YP.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DkzI7UOI.js","assets/purify.es-BwoZCkIS.js","assets/qr-Bk-sMWf_.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DOhqk7Y0.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BzAEhsyz.js","assets/RattacherUneCarte-DYPBIe2E.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-DD32w7FT.js","assets/regler-D6lVMcdf.css","assets/regler-DEo48FJv.js","assets/regler-la-seance-BsjklTQf.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BJZKOBaZ.js","assets/releve-des-avis-CBxvVQIu.js","assets/rubis-effets-pur-Cum9FfFG.js","assets/SalonFoyer-DjlMVlQp.js","assets/sante-des-moyens-CzxrqkAL.js","assets/sceau-i7A1EWfi.js","assets/secretariat-admin-d6tFctcy.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-OIh3vMqD.js","assets/seuils-B2t2oARO.js","assets/seuils-DeJq-K_U.css","assets/Signatures-r2fktQ8F.js","assets/SignerUnPdf-5X51Sk-S.js","assets/SonProchainRituel-BuSTKbed.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-CbsNglXl.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BWATPAfE.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CdVjJT6K.js","assets/systeme-BT1eBXHN.css","assets/Tableau-ByH9W3E5.js","assets/tableau-de-bord-donnees-4Xeq8it9.js","assets/temps-Bq6F1rXG.js","assets/Textes-BW_DNN_I.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DsveRO7A.js","assets/tpe-c731UdYA.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-2NxkkHVf.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DkAb8VNX.js","assets/TraceDuMoyen-CiWVm8RK.js","assets/Tresorerie-DJlKAtTE.js","assets/Tresorerie-DZETscyM.css","assets/trone-7EVOLfO4.css","assets/trone-DK9Ye_YS.js","assets/ui-DuaK5dB7.js","assets/une-piece-un-message-C1jGRtCV.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-B_jr-UyF.js","assets/useClotureDuJour-DH7AKp3G.js","assets/vente-DcJGt0MS.css","assets/visios-Bxm8WUZ9.js","assets/Vitrine-BmxLex_o.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-Dy1tIuL_.js","assets/_contrat-BYqTxG3L.js","assets/_piece-DEMZ7b-f.js","assets/_reuni-CMKoPfA-.js","assets/_shared-CXWf8A9m.js","assets/_signature-DLB3ambJ.js","assets/_ui-CB6RYi5O.js","assets/_ui-DArw8I-7.css"];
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
