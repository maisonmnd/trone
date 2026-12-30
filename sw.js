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
const BUILD = "20261230133853";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-B_uppU7G.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-grnjn0bY.js","assets/Academie-kuWLikkM.js","assets/Acces-dumYwjMO.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-CUfkWpSX.js","assets/afaire-kfFQ3_xE.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CRSG8rFI.js","assets/agents-donnees-Djh1upjk.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-D235Zs2d.js","assets/AlbumDeLaTete-ov1WJFM-.js","assets/Analytics-D8xBYCGM.js","assets/App-CuGU023U.js","assets/Appels-CK50EvLq.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BIMxr5CZ.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-D5UMU9XX.js","assets/Audience-CZjJk4ZJ.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-Dmin7uMm.js","assets/Aujourdhui-DPv-UbJ3.js","assets/auth-U12lR7u0.js","assets/avant-le-fauteuil-lecture-Cm8_SCKC.js","assets/AvantLeFauteuil-PO18IrDq.js","assets/avis-fiches-xepKVCPW.js","assets/avis-google-pont-C0fOEhL1.js","assets/AvisGoogle-C02BY4Ll.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DuRXOFAJ.js","assets/BadgeSuggere-DhSxmxxf.js","assets/besoins-CaqRZgAS.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DHeglpjN.js","assets/bilan-B-bfPYR0.css","assets/bilan-DQmJolu0.js","assets/BilanMensuel-D8kHRpNX.js","assets/Branches-DNy725yO.js","assets/bridges-BV3c_PFO.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-axAFfIFF.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-CsoIfSLU.js","assets/Caisse-B8zsz0q6.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-2l7-5Djm.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-De22UF5I.js","assets/caisse-fluide-pur-DrXfcKY3.js","assets/Caisses-B9VBXlyN.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DajtegJz.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-d7q2NaLf.js","assets/Carnet-BTJHP4iW.js","assets/carte-11qHCHpT.js","assets/carte-j3mrFVrn.css","assets/CarteModal-iwliq62t.js","assets/CartesCadeaux-CqE6Ngcg.js","assets/Catalogue-D4ScFBN_.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Blsrz3Fd.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande--3h-sje1.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-D-EkSn6U.js","assets/certificat-1eXrTVFT.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-BwbnpaDv.js","assets/ChiffreDesPrestations-DRTgcN4J.js","assets/classement-BLzb6zbw.js","assets/Classement-DFQLvfxg.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BgVcGYlO.js","assets/ClotureDuTiroir-Bw2aZzal.js","assets/Coffre-BxPHHxRX.js","assets/collecte-mtn-CDqqPym0.js","assets/components-CzNlMz6j.js","assets/compte-CHobW4Ja.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DWXp3pRQ.js","assets/Comptes-BhDmmWQk.js","assets/compteur-des-remises-pur-B1MS_Vsa.js","assets/Comptoir-CZAF77sK.js","assets/consultation-D5DIf86j.js","assets/consultation-DyMtnRqI.css","assets/Consultations-AfVIugtR.js","assets/consultations-rubis-De98CkFF.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-NxKs_2LH.js","assets/consultNotes-BH_c7nOS.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CrMVJjVV.js","assets/Conversations-CLL5bs9D.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BiPK-pmm.js","assets/currency-Cd0clE4P.js","assets/Customers-B9Mhzh7_.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-cxjw9upQ.js","assets/dates-C31-NhGq.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Csx3vTYv.js","assets/Demandes-2A1LaN1V.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-vgkOitGo.js","assets/Depenses-BIr_WcYc.js","assets/depenses-saisie-C_sL0bnm.js","assets/devis-7UTOxtO1.css","assets/devis-remis-xr72GXIF.js","assets/devis-xkJaAi11.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-tNwYO3e_.js","assets/diagnostic-locks-DJj8_YuQ.js","assets/diagnostics-au-trone-qsJyEfzU.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DuFUE95N.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-Br2OQEHq.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-iDGI-3tr.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BYHsTHup.js","assets/Encaissements-Dm3ErOZK.js","assets/EnDirect-J21Dj56Q.js","assets/enfants-DRCoBmTc.js","assets/Engagements-Bj2VyLWs.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-oRcJ3Zcq.js","assets/engagements-du-mois-BZuhzv9J.js","assets/EntreDeuxSeances-BNEeh1py.js","assets/envoi-de-la-piece-DytTy37-.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DP8t4nDL.js","assets/equilibre-du-dirigeant-CTRb3Wn6.js","assets/es-H35vYT5-.js","assets/EtoileDeLAvent-EyL8WePd.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-r_j461RX.js","assets/facture-BhA90pQz.js","assets/Factures-BnsSfCfq.js","assets/FenetreDeLAgent-BpLoJOTV.js","assets/FenetreDesCivilites-BRzDefcC.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-B42cFhh2.js","assets/Fil-2swXQXZr.js","assets/finances-C8x7Mn4-.css","assets/fon-ehbzypnD.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-ChnzoNjj.js","assets/fournisseurs-DHst3pfB.js","assets/foyer-Bqy_b3VH.js","assets/gamme-payee-CiEU3Fzk.js","assets/Gerard-Bx3Z9i5c.js","assets/gerard-donnees-Bbfi0cAr.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DhuRd82R.js","assets/gestes-du-dossier-COhPy6pv.js","assets/GestesDuRendezVous-DiUvO8Hl.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BkRNslXd.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BWe89Zcm.js","assets/ia-centre-DGVzyudU.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BI5mlwgE.js","assets/index.es-CnDPMic5.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CErEm4GZ.js","assets/jspdf.es.min-Cw4Evpxx.js","assets/JustePrix-53oUd6gU.js","assets/kkiapay-EzvfUaqn.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BzKeYyfD.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-ByRCmdMQ.js","assets/Laboratoire-DcaH37b7.js","assets/LaConsultation-a-6FL2F8.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DpRuqpMW.js","assets/LaJournee-BLWoQNA9.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-CliRtrYw.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DIjT08ft.js","assets/le-paiement-pur-BfbK1GCc.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-CogzjbPY.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DO7Qk9Vk.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-qpKU0yd-.js","assets/les-paiements-D79JYfhk.js","assets/LesPaiements-BDknOWhr.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Di4XEXGR.js","assets/LettresAuDossier-BAUTA08n.js","assets/Marketing-B71KhQOu.js","assets/MarketingBranche-AGMepFov.js","assets/Marque-DAjnTyKh.js","assets/memoire-des-prix-DH_uzE5k.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Dna5vkVL.js","assets/message-du-foyer-pur-D2YBxjCk.js","assets/MesTaches-BUY2awqW.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-Bv-_kJS9.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C69DdczS.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DPXZ7Tsa.js","assets/objectifs-du-mois-Bfs40kNE.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-DQb5UPtG.js","assets/opale-plafond-pur-BbYru1T1.js","assets/opale-RqEA-pM-.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DT2avZTW.js","assets/PaieParMtn-j1s3lh_N.js","assets/paliers-jctM4pjq.js","assets/pannes-des-moyens-BRjclu1Q.js","assets/Parametres-r8LGEGdW.js","assets/parcours-nqd-KAOv.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-Ls4SCDAs.js","assets/PassageAvantLeFauteuil-CG5CZbB1.js","assets/pdf-KU4mWYNL.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-B3vL7BEY.js","assets/Personnel-CXWSL9Mg.js","assets/photo-BYzZ8zgY.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-5DrkOAmu.js","assets/Pourboires-C_mVaW7e.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DLNBdLAl.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BhBrGsIP.js","assets/Prets-DEqwoXXB.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DeZ9lM27.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-ltsEDLjM.js","assets/previsions-pur-DfM0oeWp.js","assets/primes-de-seuil-pur-D0zhrpLA.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BwEz6jPS.js","assets/Projets-COO7WDEE.css","assets/projets-CtHHxwI-.js","assets/Projets-D3jbTvBw.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BBHN1j6n.js","assets/purify.es-BwoZCkIS.js","assets/qr-DfU7VIxA.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-qC_iHMaV.js","assets/quiz-5qMPWZVi.js","assets/Rapport-mKD1AzR7.js","assets/RattacherUneCarte-DssR98js.js","assets/Recommandations-DNCQExN1.js","assets/reference-d-un-credit-DeEifRrK.js","assets/reference-d-un-credit-pur--WsB6qkv.js","assets/regler-CQI3G2EJ.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DDppT-V5.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-Cv6nDjZ3.js","assets/Repas-BzDEexxx.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-B4am8Ya7.js","assets/rubis-fiches-pur-DZ2GuGxG.js","assets/SalonFoyer-OfOdJ45p.js","assets/sante-des-moyens-6g2TNo0V.js","assets/sceau-gipMJVeF.js","assets/secretariat-admin-B55V4de6.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-X6T77VJq.js","assets/seuils-BoPgDbay.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DgI2Gx9N.js","assets/SignerUnPdf-D9tf9zUg.js","assets/SonProchainRituel-qGbcuw5M.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BybZ8WBB.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-c76ajPHY.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CXdNKOwg.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Bpe3Nrv2.js","assets/tableau-de-bord-donnees-rLmHrOXo.js","assets/temps-MLGrUodf.js","assets/Textes-DLpOzRbT.css","assets/Textes-HDox4sUC.js","assets/tiroirs-BNkpPlzh.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-onBXOzq8.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-B9A9z81q.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/tpe-SdX1TmC1.js","assets/TpeDePoche-BWZ8wvk2.js","assets/TraceDuMoyen-DbNO294U.js","assets/Tresorerie-DL_C-WYE.js","assets/Tresorerie-DZETscyM.css","assets/trone-DKQZg47V.js","assets/trone-NrD5LcxW.css","assets/ui-B5ZBPc1e.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BioW6zDX.js","assets/useClotureDuJour-DbkoIrVU.js","assets/vente-Ch4tUC71.css","assets/visios-BWvzwcXq.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C9O0Lv3N.js","assets/_admin-DIYg1fSr.js","assets/_contrat-D0nzkIRO.js","assets/_piece-DNmp1FZ1.js","assets/_reuni-DThZwKs_.js","assets/_shared-DZXIcnf9.js","assets/_signature-D3a5Dxis.js","assets/_ui-B9OnEs2-.css","assets/_ui-B_gxX0dk.js"];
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
