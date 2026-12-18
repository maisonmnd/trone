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
const BUILD = "20261218170631";
const A_GARDER = ["./","assets/Abonnements-BTuaicrL.js","assets/abonnements-DbfS1ojG.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DKQ0LCY6.js","assets/Acces-BBBTrXCP.js","assets/accord-des-nouvelles-pur-C_Lj1Dr_.js","assets/adresse-de-la-caisse-pur-DTK0ouHz.js","assets/AFaire-Dgx2MHHW.js","assets/afaire-DjjzPEVQ.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BZQISAjW.js","assets/agents-donnees-DJk162m2.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DfC2o4om.js","assets/AlbumDeLaTete-z867OCiu.js","assets/Analytics-B86mUUyN.js","assets/App-CEljD7Le.js","assets/Appels-BgNtSFtF.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BK4Pt2j3.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-Bmivsk0Y.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-M0pZgOUC.js","assets/Aujourdhui-BrzYttZq.js","assets/Aujourdhui-CUMhMMjd.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CxZSpejD.js","assets/avant-le-fauteuil-lecture-BzBoK347.js","assets/AvantLeFauteuil-C6A7w7C5.js","assets/avis-fiches-C7KGxK2i.js","assets/avis-google-pont-CZ17d4j-.js","assets/AvisGoogle-B_SmqVNq.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-ClCA4tUQ.js","assets/BadgeSuggere-DQH-y0kk.js","assets/besoins-C-JqWFzk.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BQsMqv4T.js","assets/bilan-B-bfPYR0.css","assets/bilan-HWMTMzQZ.js","assets/BilanMensuel-7fZ1LXx9.js","assets/Branches-DbcgM0KY.js","assets/bridges-BhyPULnU.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CFAuuYeY.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-B4Uz3AwG.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BAJc0zVN.js","assets/Caisse-Dvo5WzAE.js","assets/caisse-fluide-pur-DOkk86Ck.js","assets/Caisses-CtWo8tnR.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DiXUmKr3.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DwlMayPe.js","assets/Carnet-HyCrTwrk.js","assets/carte-DcbVJKT1.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Cg2_hXkQ.js","assets/CartesCadeaux-BIDyn-xQ.js","assets/Catalogue-BxX15Ia0.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-3N4dqItW.js","assets/ce-que-savait-la-fenetre-pur-CEAzmevZ.js","assets/CentreDeCommande-CfHYBftg.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-B2hrllDc.js","assets/certificat-DyfBjEi1.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BMESD68f.js","assets/ChiffreDesPrestations-CA7QtGco.js","assets/classement-BIftIUWk.js","assets/Classement-DN0TjW0x.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CbDmWHkh.js","assets/cloture-du-jour-M00toybg.js","assets/ClotureDuTiroir-Cwo8zRE4.js","assets/Coffre-DA1oLhJe.js","assets/collecte-mtn-wwf819dM.js","assets/components-Cl-nb60J.js","assets/compte-5ykqBH02.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-o86bYVy8.js","assets/Comptes-BAA1A5xI.js","assets/compteur-des-remises-pur-BkE_BEuL.js","assets/Comptoir-jPUVTOEC.js","assets/consultation-CC5LGusY.js","assets/consultation-CRW6QcWf.css","assets/Consultations-D67STWDD.js","assets/ConsultationsVisios-1rRhLZAa.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-usbtMOr7.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BK2_dBBa.js","assets/Conversations-BJHrXt4J.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Fu3iLHST.js","assets/currency-Cd0clE4P.js","assets/Customers-Cd0E635T.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-x0R0MiFe.js","assets/dates-B_GGHm1p.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-obCumxVc.js","assets/Demandes-BQTBM6Z0.js","assets/DepenseEnUnePhrase-asB3yIph.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-CridR-Rd.js","assets/depenses-saisie-DIW3XHrq.js","assets/devis-7UTOxtO1.css","assets/devis-D0RAKY-_.js","assets/devis-remis-D3g4rsXf.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D452qqCh.js","assets/diagnostic-locks-DdNQXzhh.js","assets/diagnostics-au-trone-BVt5aVKx.js","assets/Dictee-Bg8XiiYb.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-aD9qlT_V.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CqOZiUhn.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Bs3CkqFC.js","assets/Encaissements-CvxMaf2X.js","assets/EnDirect-DdxL9E5n.js","assets/enfants-B5TpBxNw.js","assets/Engagements-Cc8W_z8N.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DVhNLYqY.js","assets/engagements-du-mois-CM8wDTXO.js","assets/EntreDeuxSeances-QC4t7Q1v.js","assets/envoi-de-la-piece-Yf1xPLtD.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DTWpvVGT.js","assets/equilibre-du-dirigeant-DytGhEs4.js","assets/es-B3kgcdiZ.js","assets/EtoileDeLAvent-Ce6bCg4G.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DVwZYnuc.js","assets/facture-BAseZIi6.js","assets/Factures-CUmipEIY.js","assets/FenetreDeLAgent-DU_p7_vH.js","assets/FenetreDesCivilites-BtroRc-Z.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BaRI281T.js","assets/Fil-C9qHAPXX.js","assets/finances-C8x7Mn4-.css","assets/fon-BrjsNapi.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BrcRlS3I.js","assets/Fournisseurs-FmBEHA82.js","assets/foyer-DMuFlB5l.js","assets/gamme-payee-ZqJghvJQ.js","assets/Gerard-BbalA4Xt.js","assets/gerard-donnees-DLNW1Gcx.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DKqIthQs.js","assets/gestes-du-dossier-CF2vGcfH.js","assets/GestesDuRendezVous-DWjgtJ-1.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DwqhPI03.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-f8sg6ral.js","assets/ia-centre-Bn4mVMii.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-mYQLUW01.js","assets/index.es-0OmNq4Dm.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DDGxBxQu.js","assets/jspdf.es.min-CNQcTXKe.js","assets/JustePrix-8xNv7o7l.js","assets/kkiapay-CciXovmb.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Cr3vBerM.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CeMDjAvh.js","assets/Laboratoire-C9bbVpmv.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CYT3qkaq.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DOPuE6UG.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-EZhOMPB4.js","assets/le-caissier-pur-CL2WPTJ_.js","assets/le-paiement-pur-DUI-IwHd.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BHUQp8GS.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DPOVUwAp.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-8tK7kY9s.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BJ5l6pnv.js","assets/LesPaiements-BBLlbap3.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-CJQ8-x4y.js","assets/LettresAuDossier-C1lQSZaQ.js","assets/Marketing-BuFI-epj.js","assets/MarketingBranche-d9JqVAf6.js","assets/Marque-DBJ-C8Vm.js","assets/MesPourboires-Blrewqbm.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-C44CpoF1.js","assets/MesTaches-BxeSqohj.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-ChZ5JJmN.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DCwcBkR3.js","assets/objectifs-CK1P-EDf.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DwFhZ81R.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-MkGrLazp.js","assets/opale-CDJ-FG5d.js","assets/opale-plafond-pur-BQBIwqyY.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Dqd5fCCW.js","assets/PaieParMtn-CBed309e.js","assets/paliers-C6xwjj81.js","assets/pannes-des-moyens-sa3OQJ2s.js","assets/Parametres-DQe2ONeR.js","assets/parcours-DFj8NmEh.js","assets/Parrainages-D5RkGXiU.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C6vAMPEl.js","assets/pdf-Dd3i-jZE.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CIc7N0z0.js","assets/Personnel-B7e-w7Hx.js","assets/photo-C95XE9uf.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BQD-TKyw.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DLVat7qF.js","assets/Predictions-oxe7QcTq.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BdhL1EQs.js","assets/Prets-DYJ_MR-B.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BqWjaX9s.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CqWmEhrJ.js","assets/previsions-pur-PFprc0Vw.js","assets/primes-de-seuil-pur-D1O2Rq9x.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BttWV_XX.js","assets/Projets-CBqVTQiZ.js","assets/projets-CD_0Ut7-.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-FI6cWJhC.js","assets/purify.es-BwoZCkIS.js","assets/qr-52ClHvf_.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-G9_fiVC2.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CQjiSMUw.js","assets/RattacherUneCarte-BbY2SRqr.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-WzMZ831w.js","assets/regler-Cz4xWLBw.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DwAHKsjB.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-D3sonsox.js","assets/releve-des-avis-D1gRDHkv.js","assets/rubis-effets-pur-BLGmD-5c.js","assets/SalonFoyer-CpgZ-jg7.js","assets/sante-des-moyens-BZZss2me.js","assets/sceau-BGZPgCGf.js","assets/secretariat-admin-CUjg7cXx.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-IHvuPbGy.js","assets/seuils-CCcnhDeg.js","assets/seuils-DeJq-K_U.css","assets/Signatures-C43hcsbj.js","assets/SignerUnPdf-DWNaBuI4.js","assets/SonProchainRituel-CLj81jNO.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-Bfzk5HK4.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BMZ9nUvX.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CgbRTw7a.js","assets/systeme-BT1eBXHN.css","assets/Tableau--DALFUI7.js","assets/tableau-de-bord-donnees-C8kzxyVD.js","assets/temps-OyW5UHlO.js","assets/Textes-DLpOzRbT.css","assets/Textes-DrngIdqi.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-TyRMotF1.js","assets/tpe-Btgn8cSj.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DpFEGtYM.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-K8Iwgh5O.js","assets/TraceDuMoyen-CSuw0YdN.js","assets/Tresorerie-4pPmt3NB.js","assets/Tresorerie-DZETscyM.css","assets/trone-7EVOLfO4.css","assets/trone-emryqueR.js","assets/ui-R8eOeX4X.js","assets/une-piece-un-message-D_mJRCFg.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DnwyDpJA.js","assets/useClotureDuJour-Cx26-T_Z.js","assets/vente-DcJGt0MS.css","assets/visios-qRlxe21J.js","assets/Vitrine-1nrcMMeq.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-z3ldLIIn.js","assets/_contrat-B47_wv2e.js","assets/_piece-DHfomCgz.js","assets/_reuni-BJlXykq0.js","assets/_shared-DFMyShoO.js","assets/_signature-CUassxfl.js","assets/_ui-DArw8I-7.css","assets/_ui-DBQ7bl40.js"];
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
