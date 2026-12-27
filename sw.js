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
const BUILD = "20261227150342";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-CiXfQgpp.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-ENUHTZv5.js","assets/Academie-6gtZHzcw.js","assets/Acces-D9pgYy3Y.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-CD86JWlk.js","assets/AFaire-CS3K2nMZ.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DBR37e8m.js","assets/agents-donnees-xtNMCHjd.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-7R5eGzu7.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-VZOufWyN.js","assets/Analytics-BAi9IxEn.js","assets/App-BfF1OM_g.js","assets/Appels-BOZNx8d7.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Cvik1MTx.js","assets/AtelierDesContenus-BBhY60ng.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DvXsSYHp.js","assets/Aujourdhui-BPpt3xNZ.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-Di8iJVV7.js","assets/auth-DwD44t8V.js","assets/avant-le-fauteuil-lecture-B_ApYaRl.js","assets/AvantLeFauteuil-B8DfcUzG.js","assets/avis-fiches-Bv5j83Ga.js","assets/avis-google-pont-Bosk_ydf.js","assets/AvisGoogle-CFAMvp1i.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-Bgw1iKos.js","assets/BadgeSuggere-DECFK-Gt.js","assets/besoins-BMAy-Ag2.js","assets/BesoinsEtRegles-BfbDmyWO.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CfEU9Oi2.js","assets/BilanMensuel-Fv1Y_x73.js","assets/Branches-C08SniMq.js","assets/bridges-C6aWVrUo.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-Bh9Gs8E1.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-DNixoC5y.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DnO7iYTV.js","assets/caisse-du-soir-Cq993MYK.js","assets/caisse-fluide-pur-C2S3lX-B.js","assets/Caisse-y4KOl3ip.js","assets/Caisses-mmwPpH7b.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Dwzh-u8v.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-C0fQMWi4.js","assets/Carnet-D1WWyGd7.js","assets/carte-DbxGqwm0.js","assets/carte-j3mrFVrn.css","assets/CarteModal-BukVikGU.js","assets/CartesCadeaux-b4OFfSGa.js","assets/Catalogue-C2mtqdQM.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BRGUgRUU.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-CDNtx6oS.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-8AczSgvV.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DLPfPXky.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-Ab0GF6PT.js","assets/ChiffreDesPrestations-DMthWvZN.js","assets/classement-C1mQbV0i.js","assets/Classement-D5lmEG0S.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CvOTJ7JK.js","assets/ClotureDuTiroir-DNsE3KcY.js","assets/Coffre-rDw2qxlz.js","assets/collecte-mtn-BlxvdXDg.js","assets/components-CXhA70Bq.js","assets/compte-courant-ByzulCEN.js","assets/compte-GIgvVF0n.js","assets/CompteCourant-Dc2_5cWl.js","assets/Comptes-Bv2AfdgD.js","assets/compteur-des-remises-pur-DxuYs6-n.js","assets/Comptoir-izgToBd9.js","assets/consultation-2UCScufY.js","assets/consultation-DyMtnRqI.css","assets/Consultations-6GJlLQZ9.js","assets/consultations-rubis-B1VxZ04v.js","assets/ConsultationsVisios-calxfwxE.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B1kogAqY.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Dra7iUBB.js","assets/Conversations-BHcG8HsQ.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C0oodOt1.js","assets/currency-Cd0clE4P.js","assets/Customers-Btk4kyd5.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CdsXXXr7.js","assets/dates-PCBVmk2p.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CsZ0gEzo.js","assets/Demandes-Bud98nCg.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-ruGbe3Lr.js","assets/Depenses-CLsuHukt.js","assets/depenses-saisie-C926C5tT.js","assets/devis-7UTOxtO1.css","assets/devis-DaAysi2Q.js","assets/devis-remis-C2YNsNVw.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BeVn6dEx.js","assets/diagnostic-locks-DNVV253C.js","assets/diagnostics-au-trone-Mc9vQkNE.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DIo2SncO.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-JqAt7EER.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DMCbCsJC.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CLivJtPR.js","assets/Encaissements-DwN4U19V.js","assets/EnDirect-BxanZSvM.js","assets/enfants-DcpDdiKX.js","assets/Engagements-CdKdNz0x.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BGrZhWQB.js","assets/engagements-du-mois-DVYp5Nct.js","assets/EntreDeuxSeances-CzoDf1zk.js","assets/envoi-de-la-piece-CTedbDt4.js","assets/Equilibre-CiotJUyR.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BdNQuMbY.js","assets/es-CO10ap19.js","assets/EtoileDeLAvent-DWlhgEye.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-CMw-31Dm.js","assets/facture-WjHbtEBo.js","assets/Factures-Bn4Gq75X.js","assets/FenetreDeLAgent-C2ZSVdiI.js","assets/FenetreDesCivilites-nAdCUJix.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BFsI9Uxe.js","assets/Fil-C3N_lQCo.js","assets/finances-C8x7Mn4-.css","assets/fon-dVHQF21B.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-5iJe3n_8.js","assets/fournisseurs-B5Btgn2u.js","assets/foyer-Bwd8jUBH.js","assets/gamme-payee-DwqNFATY.js","assets/Gerard-CXg8Os2L.js","assets/gerard-donnees-BMtbT1mS.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BlZNsGEp.js","assets/gestes-du-dossier-CzhJB92L.js","assets/GestesDuRendezVous-CO38NmHp.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DfFcC0F7.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-84rNgr7N.js","assets/ia-centre-BvmysQZ9.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DWeyHGPR.js","assets/index.es-BEG_HBmY.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Dy4FBL3X.js","assets/jspdf.es.min-CZPvF5e5.js","assets/JustePrix-C4TFodXZ.js","assets/kkiapay-Dss7DvTH.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-_OjvuP82.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CM4k0P_v.js","assets/Laboratoire-BKXuUKjo.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-C7zGG6u4.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-CQAd95ZU.js","assets/LaJournee-OVFqrkOE.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-BklshVt-.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-D7i6gQ4V.js","assets/le-paiement-pur-BaTkVSDH.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-Dd4ktlOf.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CAkI-Zf-.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-QkqbWzXQ.js","assets/les-paiements-oisf-lzt.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-kGaw__nG.js","assets/LesRegles-C_AEG5VJ.js","assets/LettresAuDossier-BSlWbYAK.js","assets/Marketing-DIzM_KBJ.js","assets/MarketingBranche-B1_m4t2T.js","assets/Marque-CFKQZwJh.js","assets/memoire-des-prix-C2mWW9G6.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Cp8em8B7.js","assets/message-du-foyer-pur-B3sduuuQ.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-nTZnChVD.js","assets/MonMois-BLe9pkni.css","assets/MonMois-D46IK-Cj.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-iN75BTRc.js","assets/objectifs-BwdfogIR.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BCQ2J0D2.js","assets/Occupation-DMrmdvvC.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BGGz_tEm.js","assets/opale-plafond-pur-UURQf-yM.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DQmQ9lSX.js","assets/PaieParMtn-Cq4-fpIR.js","assets/paliers-DHJ7b4P7.js","assets/pannes-des-moyens-CrPEoWzr.js","assets/Parametres-DDic9gLY.js","assets/parcours-BLk9rmhx.js","assets/Parrainages-B3d-aLIS.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Cr8t8B1p.js","assets/pdf-BN7E_IYz.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CurB10k_.js","assets/Personnel-shtEYjvf.js","assets/photo-C0CrO1hX.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CaOv7jht.js","assets/Pourboires-CIGbCfWi.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CPKWSZ59.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BBXobVEf.js","assets/Prets-D340eQDF.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-ZJcCVRGd.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CClk8u98.js","assets/previsions-pur-BrvV5-lP.js","assets/primes-de-seuil-pur-wAu54SJH.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DXmAIgbx.js","assets/Projets-COO7WDEE.css","assets/projets-DtI-xTi9.js","assets/Projets-D_OfjE3E.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-oAn_p_jx.js","assets/purify.es-BwoZCkIS.js","assets/qr-DvUECzfG.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BOLad-J6.js","assets/quiz-5qMPWZVi.js","assets/Rapport-h4cy_YzF.js","assets/RattacherUneCarte-DMGTSCsW.js","assets/Recommandations-rLMyXnIX.js","assets/reference-d-un-credit-CcRkEF2M.js","assets/reference-d-un-credit-pur-CGHWo4qp.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-D90HnpJo.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-ME5GrjS9.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-Dht9aqfK.js","assets/Repas-y7IGMiGD.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-C-LJOMtJ.js","assets/rubis-fiches-pur-DZluwroH.js","assets/SalonFoyer-WffGlefL.js","assets/sante-des-moyens-DfygMYAX.js","assets/sceau-BlEdNnwR.js","assets/secretariat-admin-sOjBoOi0.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D2H6hK_p.js","assets/seuils-3E7sWfUU.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BjueKCZy.js","assets/SignerUnPdf-DVtN6Bbx.js","assets/SonProchainRituel-DnX0N3ef.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DHqTDU18.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D9nVMnpn.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-t825Qd06.js","assets/systeme-BT1eBXHN.css","assets/Tableau-D6aVi9lT.js","assets/tableau-de-bord-donnees-BhvIOmAb.js","assets/temps-D3PZgPuf.js","assets/Textes-B9PJRf4P.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DWuO4IjL.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BgR6rmKW.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DKMzDiKE.js","assets/tpe-kkiapay-BLcBx4xO.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-DfSIk_2J.js","assets/TraceDuMoyen-BKgCRtXd.js","assets/Tresorerie-BXf5h_lE.js","assets/Tresorerie-DZETscyM.css","assets/trone-DD7nr2xp.js","assets/trone-NrD5LcxW.css","assets/ui-C82xB-aG.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CTmdp8Yp.js","assets/useClotureDuJour-LrMkBjvl.js","assets/vente-Ch4tUC71.css","assets/visios-hjoRYEt0.js","assets/Vitrine-BvG_nhvS.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-nd2zCDu4.js","assets/_contrat-BpfjyAYd.js","assets/_piece-CNeEybIm.js","assets/_reuni-Di8k4LO7.js","assets/_shared-BejZyJmc.js","assets/_signature-bQQhhDR0.js","assets/_ui-B9OnEs2-.css","assets/_ui-B_v0Tscr.js"];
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
