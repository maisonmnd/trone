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
const BUILD = "20261223050503";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-CeLHAJHg.js","assets/Abonnements-CkRyMAWG.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-D7RxSRpf.js","assets/Acces-B75z2Nbt.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-Cg9sCRlq.js","assets/AFaire-DXvXX418.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-CPNT0Y52.js","assets/Agents-K_b1kd7c.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BkKM_czt.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-CyX_tr88.js","assets/Analytics-B6XYLpLm.js","assets/App-Do53S_3j.js","assets/Appels-Woph2dLZ.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BPCemH4L.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DuGBWGmD.js","assets/Audience-CEOXO_9B.js","assets/Aujourdhui-BnF4DUx0.js","assets/Aujourdhui-BZ9ud9DD.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-D9bZI25p.js","assets/avant-le-fauteuil-lecture-9NSknTju.js","assets/AvantLeFauteuil-ByuYeRpr.js","assets/avis-fiches-CXlG98pv.js","assets/avis-google-pont-BREYiO82.js","assets/AvisGoogle-CTMGuPzF.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CR4-dCvI.js","assets/BadgeSuggere-Bju7Pg3o.js","assets/besoins-DPS6Z8C9.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D7PjcaT6.js","assets/bilan-B-bfPYR0.css","assets/bilan-DPFzuRMF.js","assets/BilanMensuel-DuEp2sMR.js","assets/Branches-DBKNuh-v.js","assets/bridges-BoEXf-X4.js","assets/browser-BzBbrBKd.js","assets/cagnotte-0w8GqOaR.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BU9479Ww.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BWJBftqM.js","assets/caisse-fluide-pur-BLobn2fV.js","assets/Caisse-i_dM-_8K.js","assets/Caisses-DQ4-SMHN.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-G0qufnq6.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-5criy26V.js","assets/Carnet-Co_Jkt_T.js","assets/carte-C_h2rI96.js","assets/carte-j3mrFVrn.css","assets/CarteModal-TSGW8Con.js","assets/CartesCadeaux-jvFtuJ2x.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-V5esjbvB.js","assets/ce-qu-elle-prend-pur-Y-en9qKr.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BY_gm6TD.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-JEORHrJd.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DRZMJ772.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Dvt-6MnZ.js","assets/ChiffreDesPrestations-BOGXswB0.js","assets/classement-BQLcMxh_.js","assets/Classement-DzCR4wS2.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Dz0CZDw6.js","assets/cloture-du-jour-04WhHa1S.js","assets/ClotureDuTiroir-BOmNHiAb.js","assets/Coffre-BzSwwp5T.js","assets/collecte-mtn-DNfkxBHF.js","assets/components-CRohUeEM.js","assets/compte-courant-ByzulCEN.js","assets/compte-DlN6LDJn.js","assets/CompteCourant-DgVCCQ3n.js","assets/Comptes-BW1AE7ok.js","assets/compteur-des-remises-pur-DpOuD4u2.js","assets/Comptoir-CCLSFw3r.js","assets/consultation-DyMtnRqI.css","assets/consultation-Zm2vSgJ2.js","assets/Consultations-CoK-KkF_.js","assets/ConsultationsVisios-BgLaBGrl.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CMpHt_RJ.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-xgQtJsJR.js","assets/Conversations-CdxNCbkY.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CgIjawyv.js","assets/currency-Cd0clE4P.js","assets/Customers-DtX528GD.js","assets/Dashboard-6S0ZNBaY.js","assets/Dashboard-BTJPE8sY.css","assets/dates-DSpkbpmE.js","assets/DemanderAPerle-aNJMv8iP.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-CpQUq7S0.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DtcemGox.js","assets/Depenses-DzPQX6_3.js","assets/depenses-saisie-D-NVSWtL.js","assets/devis-7UTOxtO1.css","assets/devis-DT84GgM7.js","assets/devis-remis-NZdUMeH0.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-bJTv1r6J.js","assets/diagnostic-locks-C4dHqLb_.js","assets/diagnostics-au-trone-Cqk5_OxB.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CUsIGD96.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BckvAh5g.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/DOuEllesViennent-WUPQD3fw.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-By0MASIV.js","assets/Encaissements-DG97VtaM.js","assets/EnDirect-ouolPlFh.js","assets/enfants-l8lGD9II.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CQjakXqU.js","assets/Engagements-CoILvRVc.js","assets/engagements-du-mois-Ds6RV0G5.js","assets/EntreDeuxSeances-ChbVE0Nt.js","assets/envoi-de-la-piece-CRQZnbFn.js","assets/Equilibre-CMVX91sn.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BuqhIQEK.js","assets/es-AeJul2KQ.js","assets/EtoileDeLAvent-BhDxOGZG.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DVq2xDiE.js","assets/facture-BSX5PCfW.js","assets/Factures-DDyrwrVB.js","assets/FenetreDeLAgent-B9tm4nw4.js","assets/FenetreDesCivilites-CweTmt4g.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BnwJAvUH.js","assets/Fil-f53cYrP1.js","assets/finances-C8x7Mn4-.css","assets/fon-D21PQsFV.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-BLhlwvRt.js","assets/fournisseurs-D-zYBmub.js","assets/foyer-CEue36DM.js","assets/gamme-payee-Bl4Zy2wj.js","assets/Gerard-CC0yOw3d.js","assets/gerard-donnees-D2Q8cWvF.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-ETNiF1G2.js","assets/gestes-du-dossier-LT2YLrSr.js","assets/GestesDuRendezVous-grOK6JGX.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-D1TYBHML.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Be2sYFtk.js","assets/ia-centre-BXkTrD1V.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-C03zJKwk.js","assets/index.es-CwRmT5ub.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BrQuZm96.js","assets/jspdf.es.min-iUm4mPYI.js","assets/JustePrix-DN5v0GZl.js","assets/kkiapay-DBcv5odb.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DRkvX3pZ.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-C9krffSo.js","assets/Laboratoire-PWuFvqnO.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DDYj5GiI.js","assets/LaFenetreDesPrix-Ba33cAaO.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaJournee-Dtrhh6-m.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-CZrNNp4a.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BfwDzFA0.js","assets/le-paiement-pur-Dm97QpFe.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-Bl_O9yZF.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BNGChNJf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-19qNmeis.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-Dtfhk14G.js","assets/LesPaiements-Abf3tKSW.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-CF_GrBBr.js","assets/LettresAuDossier-D7JIu9Zg.js","assets/Marketing-BcTt2MPy.js","assets/MarketingBranche-COhADbHR.js","assets/Marque-B7BLhbXV.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Dgfx5PB5.js","assets/message-du-foyer-pur-DEG8Ini3.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dx6BYbe6.js","assets/MonMois-BLe9pkni.css","assets/MonMois-D3ZMOKG0.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-IOX31B5J.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Cg25UCxV.js","assets/objectifs-KSiHrrho.js","assets/Occupation-BI9xxPsG.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BMyLGMyy.js","assets/opale-plafond-pur-CtlJV_1D.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DUX_lmwa.js","assets/PaieParMtn-0pRMFKiJ.js","assets/paliers-BaZBkkug.js","assets/pannes-des-moyens-6SME26uZ.js","assets/Parametres-CBSkGFGv.js","assets/parcours-CTkdhUO5.js","assets/Parrainages-4ShYBrjx.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BpPkru02.js","assets/pdf-VJcNm7C7.js","assets/pdf-z13aLSYE.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DzZBMCep.js","assets/Personnel-hpodTxl4.js","assets/photo-CDtVwDQr.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BamtMpea.js","assets/Pourboires-CBjIONYh.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CkpL1uwX.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dmrbd9Ai.js","assets/Prets-DUrBkM3N.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-tyJV-2oW.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CAYPRuvi.js","assets/previsions-pur-CZlI6nKm.js","assets/primes-de-seuil-pur-D3dZduag.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-m5LGmINv.js","assets/projets-6zKHwuu5.js","assets/Projets-COO7WDEE.css","assets/Projets-fzeienu8.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CEZcYas3.js","assets/purify.es-BwoZCkIS.js","assets/qr-CVfKH6Sb.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Wv-hGW4V.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CKp1l9CX.js","assets/RattacherUneCarte-DVQAFgGo.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-uPozXTOc.js","assets/regler-BTkEsRXG.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CEUyw6sf.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CuNmXIz5.js","assets/Repas-BwBZXqi6.js","assets/rubis-effets-pur-C64IKIoL.js","assets/SalonFoyer-CN1kJhYl.js","assets/sante-des-moyens-BaMuqT3y.js","assets/sceau-D6ks5tl4.js","assets/secretariat-admin-CAgh03MU.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-z9BWX1Xa.js","assets/seuils-BRzoN6Ad.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CUu-MeTD.js","assets/SignerUnPdf-BTPkI44O.js","assets/SonProchainRituel-BTwxPkdu.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-C7ZGAAon.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BCdSsx5Z.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-wvT_PiBk.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BnSNDYl3.js","assets/tableau-de-bord-donnees-13knv0MP.js","assets/temps-BrTntclT.js","assets/Textes-DLpOzRbT.css","assets/Textes-JwRRMpm-.js","assets/tiroirs-BwCDmz1R.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-CqYJRFhZ.js","assets/tpe-de-poche-JsQVJPo8.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BTzbLR6w.js","assets/TraceDuMoyen-opWNQoqn.js","assets/Tresorerie-Dqbd1Cgi.js","assets/Tresorerie-DZETscyM.css","assets/trone-Ca2Kl_p7.js","assets/trone-DDxyq_2k.css","assets/ui-BTgSuZtN.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-6qoALZsG.js","assets/useClotureDuJour-4aeBB8eu.js","assets/vente-B273bM6r.css","assets/visios-Cf1lC77w.js","assets/Vitrine-Br2oz6-t.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-D8WIwzUL.js","assets/_contrat-DQ5zfsTt.js","assets/_piece-D8Pwq_46.js","assets/_reuni-C4Tl6cJ-.js","assets/_shared-frIOiZ-0.js","assets/_signature-D8EjHGkO.js","assets/_ui-BFLFcVQ7.js","assets/_ui-DArw8I-7.css"];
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
