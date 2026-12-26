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
const BUILD = "20261226074342";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-DIAVeKAz.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-PbYc5Pnf.js","assets/Academie-BBghRpIQ.js","assets/Acces-DEUJw1hw.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-D_VRdiI_.js","assets/afaire-o6YJ5G_h.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-B9BTYXOx.js","assets/agents-donnees-tuStqlRT.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DfTgZrig.js","assets/AlbumDeLaTete-BEEmar_r.js","assets/Analytics-B3VwXxab.js","assets/App-CgseTeq6.js","assets/Appels-BMZULBJN.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CbrN-fY0.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-C2WfAcWg.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-4fAn1q7N.js","assets/Aujourdhui-BvwpY2pu.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-lKutS870.js","assets/auth-7uAT_NCC.js","assets/avant-le-fauteuil-lecture-tm87LjqK.js","assets/AvantLeFauteuil-CxKZG88E.js","assets/avis-fiches-B0Lffmm3.js","assets/avis-google-pont-vi2H3gDy.js","assets/AvisGoogle-C7apkScz.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DofpOdce.js","assets/BadgeSuggere-C725Nawr.js","assets/besoins-C5RMzwlu.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DMztzn_N.js","assets/bilan-B-bfPYR0.css","assets/bilan-BFoADwO_.js","assets/BilanMensuel-PtwWMNn6.js","assets/Branches-C8Vhzoj3.js","assets/bridges-L4SipuJK.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-D-N_Py3N.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-BwnJuh8p.js","assets/Caisse-BmaS815d.css","assets/Caisse-BMqDpJ5h.js","assets/caisse-du-jour-pur-BoX1dZ19.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-Dk1F73S3.js","assets/caisse-fluide-pur-r9h095FL.js","assets/Caisses-BqXeeQrf.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DRRJfZ4s.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BJAREdwN.js","assets/Carnet-D5jCx0m0.js","assets/carte-j3mrFVrn.css","assets/carte-wHCt5GpL.js","assets/CarteModal-Co3wufCH.js","assets/CartesCadeaux-Be6KbxfG.js","assets/Catalogue-CiX08ueu.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DOAjhjPp.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-KY-PO0HK.js","assets/Cercle-DnmLvdNG.js","assets/certificat-BWWZWBOJ.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur--YlRLhup.js","assets/ChiffreDesPrestations-Bnq4Ckbc.js","assets/classement-B8eYy6fG.js","assets/Classement-C47ngW6D.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Dg1icXaY.js","assets/ClotureDuTiroir-DFiCjR2L.js","assets/Coffre-CQZeuJA1.js","assets/collecte-mtn-1i4jTlAC.js","assets/components-CBTtNCeF.js","assets/compte-BZxDOfLK.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DsBkdWy3.js","assets/Comptes-DvVHuxGw.js","assets/compteur-des-remises-pur-BjUNQzGG.js","assets/Comptoir-BquA8YNR.js","assets/consultation-BSvuNZQq.js","assets/consultation-DyMtnRqI.css","assets/Consultations-QkVvmvKV.js","assets/consultations-rubis-CHFFypEN.js","assets/ConsultationsVisios-CYBTPsm3.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B3eLkY3s.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CEi_HZOy.js","assets/Conversations-0LKq9EAv.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C0RFaGFt.js","assets/currency-Cd0clE4P.js","assets/Customers-pSNFqbUo.js","assets/Dashboard-0wtUndxq.js","assets/Dashboard-BTJPE8sY.css","assets/dates-DpEpQ7K6.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BdFigohV.js","assets/Demandes-BP1DgmvP.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-QHwbwJ1i.js","assets/Depenses-CBuvvrwf.js","assets/depenses-saisie-DriBaPB8.js","assets/devis-7UTOxtO1.css","assets/devis-C4IE55z0.js","assets/devis-remis-BPsZzGtA.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-B96BVKHS.js","assets/diagnostic-locks-7sbH1Utq.js","assets/diagnostics-au-trone-B8MY6RMV.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DvzO8z6m.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-Dk05jD2J.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BUMTk3ek.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C6CmBnIm.js","assets/Encaissements-BrnfaNGd.js","assets/EnDirect-DPxmCHdh.js","assets/enfants-Tw7IpAwp.js","assets/Engagements-ChCGXw0W.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Qq60hKXo.js","assets/engagements-du-mois-CoUt6kDi.js","assets/EntreDeuxSeances-BtLkEqQP.js","assets/envoi-de-la-piece-DncaYhdN.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BYm2fGAJ.js","assets/Equilibre-piecOPtL.js","assets/es-BB23tIVy.js","assets/EtoileDeLAvent-BOdVY6Vh.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-By1RmTQV.js","assets/facture-CWig5dnY.js","assets/Factures-CMrQil-w.js","assets/FenetreDeLAgent-C7HM9P1t.js","assets/FenetreDesCivilites-B7SQeGTw.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-1K4OjUCT.js","assets/Fil-Ba7n4zTV.js","assets/finances-C8x7Mn4-.css","assets/fon-C9cy1GmD.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-Br8rnUl0.js","assets/Fournisseurs-DUw0FysC.js","assets/foyer-4vS7pFzS.js","assets/gamme-payee-C1PDaeDH.js","assets/Gerard-8-Pp3kbb.js","assets/gerard-donnees-Oq30CLHL.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BvIiHSzn.js","assets/gestes-du-dossier-C9R3zwN_.js","assets/GestesDuRendezVous-PXCY_kzr.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DvIhp33E.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-hLsuMus5.js","assets/ia-centre-BdzgpvG7.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DE4MnzmL.js","assets/index.es-DB8YPCBM.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C0zFRIIh.js","assets/jspdf.es.min-BBY-inPj.js","assets/JustePrix-CCP0OL6J.js","assets/kkiapay-DzHQ3MBv.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Cw6EAxVK.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-5QBnIZrT.js","assets/Laboratoire-S06IhzPR.js","assets/LaConsultation-B5oGQ2C6.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-CrN55gsX.js","assets/LaJournee-CtYVgFmV.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-Cs9D-lZL.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BjwPxRVY.js","assets/le-paiement-pur-BsdUoL6C.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-BG5ytUFV.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BvnRttDS.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BquL6CdL.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-CgTmO_6F.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DHdpXquJ.js","assets/LesRegles-BUvh1a9V.js","assets/LettresAuDossier-Bw-eNHt_.js","assets/Marketing-bFntkkx9.js","assets/MarketingBranche-Cv3cx6Yf.js","assets/Marque-C08JszEn.js","assets/memoire-des-prix-CwiyoY1g.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-C_hfzqMs.js","assets/message-du-foyer-pur-wLQdQjhD.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-g-4BVbOi.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DLgbLxxK.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DS6zLIMu.js","assets/objectifs-CjjDSkdA.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B0q93Jg-.js","assets/Occupation-BzUrhO2z.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CLNijYoR.js","assets/opale-plafond-pur-BiVMBwBn.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-ZI2znBGa.js","assets/PaieParMtn-9l_9D64d.js","assets/paliers-DcMKtqUH.js","assets/pannes-des-moyens-BIN1IaMy.js","assets/Parametres-Cx_tW2iN.js","assets/parcours-Dp0DYaEt.js","assets/Parrainages-DrCIOPi4.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-quGGoFZ-.js","assets/pdf-C4yBTzjP.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Bo_D6HQH.js","assets/Personnel-D1f6xlMV.js","assets/photo-B1557nYv.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-C8hhcLwl.js","assets/Pourboires-DdNp-6Ae.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C6rh_Crg.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CcDrMyIK.js","assets/Prets-DrJq-rUn.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-D4eKRMi2.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B16ZpSjn.js","assets/previsions-pur-DFaumHI9.js","assets/primes-de-seuil-pur-B_Q-dSAH.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-AFLls151.js","assets/Projets-CbsGiZl1.js","assets/Projets-COO7WDEE.css","assets/projets-CrRDE6HQ.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DeRr2yJn.js","assets/purify.es-BwoZCkIS.js","assets/qr-cuQ2Q_Pc.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CrgWCXV_.js","assets/quiz-5qMPWZVi.js","assets/Rapport-vW7HsHbh.js","assets/RattacherUneCarte-M6qDCUgY.js","assets/Recommandations-CGhMuEI3.js","assets/reference-d-un-credit-CIfawvqe.js","assets/reference-d-un-credit-pur-Cc4gNoYs.js","assets/regler-D6lVMcdf.css","assets/regler-DiAqxChg.js","assets/regler-la-seance-DmQ5qZpg.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DHJYFXCB.js","assets/Repas-DECoM2nO.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-_9_Ph-SU.js","assets/rubis-fiches-pur-BfR2IaZF.js","assets/SalonFoyer-BPT6qPo3.js","assets/sante-des-moyens-DB-1g6td.js","assets/sceau-CS3uDFUF.js","assets/secretariat-admin-Cf_B7pbO.js","assets/Secretariat-C5bbJoDu.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-s9Ixiwid.js","assets/Signatures-Dp0syGbT.js","assets/SignerUnPdf-ChDCC0Nz.js","assets/SonProchainRituel-DVWfXlEW.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-D6Ab96io.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DRf6o3Ry.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DGneebnj.js","assets/systeme-BT1eBXHN.css","assets/Tableau-30Yy3Er2.js","assets/tableau-de-bord-donnees-DG_FkTNC.js","assets/temps-B2PylqpM.js","assets/Textes-C6tQ5Y37.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BiDLgZxg.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-C_BuG84w.js","assets/tpe-de-poche-fM34HksC.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-DeoV4qpq.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-DDcX2lr8.js","assets/TraceDuMoyen-DD2dmaaV.js","assets/Tresorerie-BJNgDLhc.js","assets/Tresorerie-DZETscyM.css","assets/trone-Coq-j3Ya.js","assets/trone-NrD5LcxW.css","assets/ui-zas9VY-3.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DxrqR6yk.js","assets/useClotureDuJour-BaEr3AEI.js","assets/vente-Ch4tUC71.css","assets/visios-DcDZDA2C.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C6XMfI57.js","assets/_admin-D9lIbFFA.js","assets/_contrat-zAYfkrtw.js","assets/_piece-Bxrcojrp.js","assets/_reuni-CONUYzkm.js","assets/_shared-cPwyZhw6.js","assets/_signature-CYdnAH4o.js","assets/_ui-B9OnEs2-.css","assets/_ui-CjvaiXMi.js"];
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
