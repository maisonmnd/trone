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
const BUILD = "20261218073913";
const A_GARDER = ["./","assets/Abonnements-dckj0xm6.js","assets/abonnements-DfFLgi1z.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-y8ui7nXP.js","assets/Acces-BnMy-jGi.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/AFaire-B2bYROOz.js","assets/afaire-BZEy0X8J.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BXZlBpw1.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-vAtZ2y0_.js","assets/album-BRlxMuW1.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-_1iCwU3g.js","assets/Analytics-CH3bDwGf.js","assets/App-sYf3aIlg.js","assets/Appels-BokUSfrX.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BZv0NVO6.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-B7E6LjUO.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Dgd9--AQ.js","assets/Aujourdhui-DIBZFwSh.js","assets/Aujourdhui-eN9aAfLz.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BsxNLJPU.js","assets/avant-le-fauteuil-lecture-CtaJziK5.js","assets/AvantLeFauteuil-Chszb3wg.js","assets/avis-fiches-21aF7S1v.js","assets/avis-google-pont-BlNoROyX.js","assets/AvisGoogle-By7Wdoju.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DmBWJIIL.js","assets/BadgeSuggere-DtG1qfae.js","assets/besoins-4RATMYaZ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-j0nCsWiR.js","assets/bilan-B-bfPYR0.css","assets/bilan-CBSMl-rK.js","assets/BilanMensuel-yEWIEvMM.js","assets/Branches-feYbcxKO.js","assets/bridges-DTRX4h6N.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Cld6exgL.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-Ba3o28k6.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-R8jYr8Ji.js","assets/Caisse-DvE1lnba.js","assets/caisse-fluide-pur-B1fb0fPJ.js","assets/Caisses-jGTIcjhc.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-hzh0joAe.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DGJhICQA.js","assets/Carnet-CHDEJJ02.js","assets/carte-BkXrH2Jf.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CKetvmAU.js","assets/CartesCadeaux--6Eqt1D_.js","assets/Catalogue-DzSYAiby.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Bte3MTDN.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-BW7NRvAB.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CjwFjb4p.js","assets/certificat-BIwTdRHz.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BV_NFY1V.js","assets/ChiffreDesPrestations-bHS8HPgI.js","assets/classement-BSXsCeIp.js","assets/Classement-CuejCYCX.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DPdx5bo1.js","assets/cloture-du-jour-yDpBFqGD.js","assets/ClotureDuTiroir-B301M4Dw.js","assets/Coffre-C0gYJdgN.js","assets/collecte-mtn-FMOLNNGM.js","assets/components-C5EaOkMG.js","assets/compte-courant-ByzulCEN.js","assets/compte-P-BsjSVA.js","assets/CompteCourant-DNTU7B0V.js","assets/Comptes-7P4bNSOF.js","assets/compteur-des-remises-pur-P2lYLa1I.js","assets/Comptoir-Dvsz63d9.js","assets/consultation-CRW6QcWf.css","assets/consultation-DQruO26I.js","assets/Consultations-BxGIXVLb.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DZyxzutu.js","assets/consultNotes-CKDWJcb4.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-tPlmQckP.js","assets/Conversations-CugFYXkB.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DEBMQ76S.js","assets/currency-Cd0clE4P.js","assets/Customers-B7xDmt3E.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-VgCUtoX7.js","assets/dates-C4TaQge0.js","assets/DemanderAPerle-B7k0JUU6.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-k9ACYwPg.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-mSfnLQzq.js","assets/Depenses-BL7KtY6F.js","assets/depenses-saisie-B6BXpzre.js","assets/devis-7UTOxtO1.css","assets/devis-B-YBb5A1.js","assets/devis-remis-Erxc6reG.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DcdLEF89.js","assets/diagnostic-locks-CCyYXIdX.js","assets/diagnostics-au-trone-CCgPc2dj.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-kDyGmLPM.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-mW8cBSTj.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Dag521xm.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BjnD4dcd.js","assets/Encaissements-DTDbrNwO.js","assets/EnDirect-rVmyGyJr.js","assets/enfants-DUFv0_8U.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-CNXZrQen.js","assets/engagements-coffre-DF2Yc2Ev.js","assets/engagements-du-mois-Djw2hC2A.js","assets/EntreDeuxSeances-g3lOkz85.js","assets/envoi-de-la-piece-BOMLyNaB.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DeSHRb0z.js","assets/equilibre-du-dirigeant-BFWVOM0o.js","assets/es-D6SwakYr.js","assets/EtoileDeLAvent-B6yBBNmQ.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-Dt1nXf5M.js","assets/facture-CvfL4lWE.js","assets/Factures-CIjfXkLj.js","assets/FenetreDeLAgent-mwk14Qd-.js","assets/FenetreDesCivilites-CE9j1Sna.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DkRZUrWj.js","assets/Fil-PCUT-VzA.js","assets/finances-C8x7Mn4-.css","assets/fon-g1_hq-mB.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-CDllh8Vl.js","assets/Fournisseurs-UXKCMY9p.js","assets/foyer-FwUvoP2J.js","assets/gamme-payee-Ci2rTGNU.js","assets/Gerard-CH0zvZbg.js","assets/gerard-donnees-BcyvUHzp.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C7e2UhTI.js","assets/gestes-du-dossier-DGILuQKX.js","assets/GestesDuRendezVous-Bxjkzy5Q.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-3s4xMgRE.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D_0yjybP.js","assets/ia-centre-Di63tse9.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-bEyOfaZT.js","assets/index.es-BC3JiEy1.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D8CjiJbl.js","assets/jspdf.es.min-NRyalzgZ.js","assets/JustePrix-Dll1ByUz.js","assets/kkiapay-Cq2ef2wT.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-J3t5NJl5.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DsW2mEBy.js","assets/Laboratoire-CMk81SEK.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Bx3ZrJ-6.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-xOaHWeZm.js","assets/LaMargeReelle-DOL0wK_r.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Di_-TYvk.js","assets/le-paiement-pur-C1Z9MhEu.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-C_o5K25e.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-1eCx_R7q.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-Bfku7FO9.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-Ch-IgKEX.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-m72keeMd.js","assets/LettresAuDossier-BS58IQNr.js","assets/LienMndPay-C6YFO778.js","assets/Marketing-DU3Gqtme.js","assets/MarketingBranche-Be9fXf-s.js","assets/Marque-Cg_zTLRf.js","assets/MesPourboires-BHIzYOlS.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-JpX8ck31.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-dJXJP-Dc.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-D_OiipnQ.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-w2mOoBoH.js","assets/objectifs-BKYCjzBm.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DZvkcS9l.js","assets/Occupation-BsL9OmO4.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CRq17OAL.js","assets/opale-plafond-pur-DKQzlqKW.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Doefe-0Q.js","assets/PaieParMtn-CLebbs68.js","assets/paliers-CnOgqrmX.js","assets/pannes-des-moyens-CETb-NoW.js","assets/Parametres-BmFLFgOP.js","assets/parcours-BfwSuku8.js","assets/Parrainages-DgsjicLp.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CLScrtXy.js","assets/pdf-COpUUBbZ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Bp-1UZHY.js","assets/Personnel-C1cjeYGp.js","assets/photo-D3DGcL1P.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-wRgz3VnT.js","assets/Pourboires-B0wyH3u2.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BG6sDrQo.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-RjRXveIR.js","assets/Prets-CDeT4uXW.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DVoRnhWq.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CwS6EDdx.js","assets/previsions-pur-4NJxNdYq.js","assets/primes-de-seuil-pur-Dlu2hgh_.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BAXyejvb.js","assets/Projets-COO7WDEE.css","assets/Projets-DESG8C29.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BFNp-sAn.js","assets/purify.es-BwoZCkIS.js","assets/qr-BxIR0uRS.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CR7Gcq6e.js","assets/quiz-5qMPWZVi.js","assets/Rapport-De9k0BYm.js","assets/RattacherUneCarte-CGFyGREu.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-CeX61UIq.js","assets/regler-D6lVMcdf.css","assets/regler-HHjHNTDV.js","assets/regler-la-seance-CXQ6FD20.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/releve-des-avis-V3rqDsVf.js","assets/SalonFoyer-DOmZ0dwB.js","assets/sante-des-moyens-BQHdBqcq.js","assets/sceau-CDx8TYTW.js","assets/secretariat-admin-Cj0jWn1g.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DVsznMJl.js","assets/seuils-CYs5Tggh.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CFOB6Q6c.js","assets/SignerUnPdf-ClDnFQEn.js","assets/SonProchainRituel-BR_XnqBV.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-J0WErqBu.js","assets/SyntheseGraphes-t-R92mTn.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Cat6y_gL.js","assets/tableau-de-bord-donnees-BQT7BBiA.js","assets/temps-BffYqAAs.js","assets/Textes-CFh_oeFi.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-Bmh-t8QG.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-IPBt5e5F.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DIUh9iWx.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BqxR8Sfm.js","assets/TraceDuMoyen-YvsL3eXG.js","assets/Tresorerie-BofP9m2T.js","assets/Tresorerie-DZETscyM.css","assets/trone-CVe5vcbK.css","assets/trone-DcvuorSi.js","assets/ui-FzXXFUI-.js","assets/une-piece-un-message-CzI6EqeI.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Bti7FE_2.js","assets/useClotureDuJour-Cpv8xM_6.js","assets/vente-JgRCjpEv.css","assets/visios-xMmJVHSq.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CXbx98N5.js","assets/_admin-D3iwYglq.js","assets/_contrat-D7dwgyX5.js","assets/_piece-S09zFOwx.js","assets/_reuni-BYfg3dbC.js","assets/_shared-WTlBaLSE.js","assets/_signature-BIqNetDm.js","assets/_ui-DArw8I-7.css","assets/_ui-mXcJtReW.js"];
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
