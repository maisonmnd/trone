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
const BUILD = "20261222085306";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BgBwjjLT.js","assets/abonnements-C24AKzMp.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CNYa1D8N.js","assets/Acces-DD4ywoBJ.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-a6gLa3cY.js","assets/afaire-BtMSRLmI.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-CjlPNz2R.js","assets/Agents-iVKfnEGd.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BGCa6-bx.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-c2SrNF4O.js","assets/Analytics-C_l8OISi.js","assets/App-CdypTzw3.js","assets/Appels-DwtjmKMn.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C9XUYrr3.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DhIVDI8o.js","assets/Audience-hTd1gRmA.js","assets/Aujourdhui-DIahJnbW.js","assets/Aujourdhui-FoWvnPRd.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DM15n0J-.js","assets/avant-le-fauteuil-lecture-Cw9cqrJn.js","assets/AvantLeFauteuil-BokZHXmm.js","assets/avis-fiches-DWU8UP51.js","assets/avis-google-pont-77jo9yWp.js","assets/AvisGoogle-BYkmIxxL.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DdE2gHn0.js","assets/BadgeSuggere-KCncH0LP.js","assets/besoins-CMFtox7f.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-nmh6HDXh.js","assets/bilan-B-bfPYR0.css","assets/bilan-C4A-PF3t.js","assets/BilanMensuel-BJYnj9xD.js","assets/Branches-BcufaAvB.js","assets/bridges-CjWbZkQo.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CEFFHcvy.js","assets/Caisse-BmaS815d.css","assets/Caisse-CnwgByg-.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CwngLjcO.js","assets/caisse-du-soir-DH90EVTo.js","assets/caisse-fluide-pur-CHWe6xUy.js","assets/Caisses-fHy0uFBv.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Gmf8lroW.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-Cp3Vrd2z.js","assets/Carnet-CH9WoTWk.js","assets/carte-BJMIKH2P.js","assets/carte-j3mrFVrn.css","assets/CarteModal-3K5-V2FP.js","assets/CartesCadeaux-wkSLez13.js","assets/Catalogue-BDnYDxTw.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D4IQPOnN.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Bw1xFPz6.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Bg14kDHC.js","assets/certificat-BBcGvGe9.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-I6wopm2I.js","assets/ChiffreDesPrestations-CB6-UwMr.js","assets/classement-BiLoOt6s.js","assets/Classement-BRoVBOwY.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DI4J3pX4.js","assets/cloture-du-jour-W3m65OR3.js","assets/ClotureDuTiroir-B7CtBwba.js","assets/Coffre-Bx8f_pi9.js","assets/collecte-mtn-y9M8mCb0.js","assets/components-1qFMcTRw.js","assets/compte-courant-ByzulCEN.js","assets/compte-CSih3QRU.js","assets/CompteCourant-D4CgfjCY.js","assets/Comptes-B3nYovpz.js","assets/compteur-des-remises-pur-JsFURJyO.js","assets/Comptoir-z8nWjXOn.js","assets/consultation-DXKnwjiw.js","assets/consultation-DyMtnRqI.css","assets/Consultations-reDxsHzQ.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-y0BuQ8f0.js","assets/consultNotes-l0ozIC02.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Cx1R45CT.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-D5CyvPcw.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DFiqeF26.js","assets/currency-Cd0clE4P.js","assets/Customers-n3ogJlkV.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D60G78-N.js","assets/dates-BmvdvFnr.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-LK_cUD50.js","assets/Demandes-DLeAJNFG.js","assets/DepenseEnUnePhrase-1waWx2IY.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BD4LQ_Ve.js","assets/depenses-saisie-waH3tEbQ.js","assets/devis-7UTOxtO1.css","assets/devis-LbDa9rPb.js","assets/devis-remis-Bw58AbON.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BNPa6Rae.js","assets/diagnostic-locks-dg1ZpKkt.js","assets/diagnostics-au-trone-DGIAGwbz.js","assets/Dictee-BZcu_oox.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CPfBDbQ-.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-dBVKQOWO.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Bsgz0va1.js","assets/Encaissements-CZwnYv1K.js","assets/EnDirect-CzoIj7Ng.js","assets/enfants-CYU9X6pD.js","assets/Engagements-Bby7tK2V.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BYBNQRTD.js","assets/engagements-du-mois-CdS7YPrm.js","assets/EntreDeuxSeances-TVyvQt5P.js","assets/envoi-de-la-piece-SVr47-2u.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DetsaFMF.js","assets/Equilibre-iw-HTA9j.js","assets/es-Dx7anw15.js","assets/EtoileDeLAvent-DxdlRmt3.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-C1nvQ5W1.js","assets/facture-CGOgo_VJ.js","assets/Factures-DhZrWe_Q.js","assets/FenetreDeLAgent-CNapvcmz.js","assets/FenetreDesCivilites-CLISmcOW.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CIkdiC8t.js","assets/Fil-BWK8KYcY.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-RvKrm3T8.js","assets/fournisseurs-D_9EDdKF.js","assets/Fournisseurs-emNGZcxG.js","assets/foyer-C1hFUl9W.js","assets/gamme-payee-CpzNxfFD.js","assets/Gerard-BMmNja2r.js","assets/gerard-donnees-B5uDF8Ng.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BmgpfEfK.js","assets/gestes-du-dossier-C-tQQW-v.js","assets/GestesDuRendezVous-BTE0KABF.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DYDTeyAW.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DS198f8x.js","assets/ia-centre-JJ-VzWcA.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-C6XWW_lI.js","assets/index.es-BsXCgpif.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DTHgs-Mx.js","assets/jspdf.es.min-DLE4YxkK.js","assets/JustePrix-Bev7x1M5.js","assets/kkiapay-widget-CgvmrgJz.js","assets/kkiapay-ZIrVkGBc.js","assets/l-equipe-voit-son-mois-pur-DeCPoLTh.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-YjpKrn92.js","assets/Laboratoire-BzcEbV5d.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Dd66SynL.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-ChAPAPbS.js","assets/LaJournee-J2vOXOlf.css","assets/LaJournee-K31xxl18.js","assets/LaMargeReelle-dQNz98tG.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-_OAahM2L.js","assets/le-paiement-pur-Bzv3gtTu.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CbvfVQSW.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-DUF657qN.js","assets/LePoint-B_HurXA0.css","assets/LePoint-DUcL-WJT.js","assets/les-paiements-Wy_VcHBk.js","assets/LesPaiements-B136v21i.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Dqy3rKSg.js","assets/LettresAuDossier-BnV0wrMr.js","assets/Marketing-B94oItMI.js","assets/MarketingBranche-h4iO7FR0.js","assets/Marque-CNIVjPHw.js","assets/MesPourboires-BxTc8rCR.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-B88q5mX7.js","assets/MesTaches-BWQxtQlX.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-hdVaAkx_.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BoEn1cHU.js","assets/objectifs-ClcJYCTZ.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BJYSOCKu.js","assets/Occupation-D9azCxGb.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CUJg926Z.js","assets/opale-plafond-pur-BsJssQmg.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DlBMBdum.js","assets/PaieParMtn-BD0q2_1A.js","assets/paliers-CDKCsZdK.js","assets/pannes-des-moyens-DdaBkxFS.js","assets/Parametres-CQ04mkyX.js","assets/parcours-Dz554HU0.js","assets/Parrainages-CMn-OSgg.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-_QMhTjOH.js","assets/pdf-ChqV4fIw.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CgL3GUVK.js","assets/Personnel-C12_QZbN.js","assets/photo-D2-uMvth.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-C71F6hrO.js","assets/Pourboires-624I0HZv.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CCpJ6vnb.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-9qjLLKb_.js","assets/Prets-Bej828MT.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BaGDMfba.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B5Q_U3X0.js","assets/previsions-pur-i5EN0H8o.js","assets/primes-de-seuil-pur-C6ab-9Of.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CDbNRU9O.js","assets/projets-C1PNi7Cr.js","assets/Projets-COO7WDEE.css","assets/Projets-CzLecVmD.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DSqK_vTk.js","assets/purify.es-BwoZCkIS.js","assets/qr-9TCgWljH.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B7JRLIbC.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CLtA_SFB.js","assets/RattacherUneCarte-KPPwMRjx.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-D2OgOF6X.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BbLbtj2e.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/regler-URVoeAc2.js","assets/releve-des-avis-B4hiwEVF.js","assets/Repas-tWtSZVM_.js","assets/rubis-effets-pur-DToY7JiZ.js","assets/SalonFoyer-B9HsJ1F8.js","assets/sante-des-moyens-gkAlvOGI.js","assets/sceau-CUGEUQZL.js","assets/secretariat-admin-ustXUW47.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DwMQ_aWi.js","assets/seuils-Cx7MtGvG.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BgMo9hhs.js","assets/SignerUnPdf-DvKMjcZs.js","assets/SonProchainRituel-C_gtM6hi.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DrL-XHxc.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CINJONbl.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-A_gzARBK.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BNP7UHGS.js","assets/tableau-de-bord-donnees-Ca75JagK.js","assets/temps-B-REzDVf.js","assets/Textes-Cvp4vcek.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-RWr5Se9G.js","assets/tpe-Cnj9g24r.css","assets/tpe-CwH8m5MI.js","assets/tpe-de-poche-BaNkTs1N.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CqbBWziw.js","assets/TraceDuMoyen-ClhXUfv-.js","assets/Tresorerie-0zNhmnSc.js","assets/Tresorerie-DZETscyM.css","assets/trone-BR6Ajlw2.js","assets/trone-DDxyq_2k.css","assets/ui-HyVzmJ6c.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CbhVSmR3.js","assets/useClotureDuJour-CB1yWizL.js","assets/vente-B273bM6r.css","assets/visios-Dp1IvIHC.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C5ry30Xb.js","assets/_admin-n-b0o-1W.js","assets/_contrat-CCmc0ju3.js","assets/_piece-72oDxmg9.js","assets/_reuni-B1-k7iS9.js","assets/_shared-CzJCCwRi.js","assets/_signature-Bg1Aiycf.js","assets/_ui-DArw8I-7.css","assets/_ui-DJAc8nqq.js"];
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
