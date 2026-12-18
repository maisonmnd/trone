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
const BUILD = "20261218164044";
const A_GARDER = ["./","assets/abonnements-Ae91Eo_d.js","assets/Abonnements-BBM6DSt1.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-QdwTqX33.js","assets/Acces-CYCWoNQS.js","assets/accord-des-nouvelles-pur-C_Lj1Dr_.js","assets/adresse-de-la-caisse-pur-DTK0ouHz.js","assets/AFaire-BaiYLLjV.js","assets/afaire-BUbuu9ei.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BOfGpqdN.js","assets/Agents-DX07g7Lc.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BnznERNN.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Cu0QRvGc.js","assets/Analytics-CoRvPxIO.js","assets/App-Dxs9pnAc.js","assets/Appels-6-42SV54.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CGMIB3rq.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-BzFASyMN.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Ca5eVtty.js","assets/Aujourdhui-BL2ILpU2.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-pFH4Cph-.js","assets/auth-BtJ-hzCR.js","assets/avant-le-fauteuil-lecture-CaeOfj1n.js","assets/AvantLeFauteuil-s7Pjcx9X.js","assets/avis-fiches-B10sVoQY.js","assets/avis-google-pont-DVarpeoe.js","assets/AvisGoogle-B6xgEFk1.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-ve4nj2YY.js","assets/BadgeSuggere-rMkgFM38.js","assets/besoins-5X05Ko39.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-De1-9ONL.js","assets/bilan-B-bfPYR0.css","assets/bilan-Ds4E8Tdt.js","assets/BilanMensuel-D_TGPQmR.js","assets/Branches-CemElevE.js","assets/bridges-DVzXMx5M.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DXcyafB0.js","assets/Caisse-Bm6SzsAY.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CBkp411q.js","assets/caisse-du-soir-CamCBrRs.js","assets/caisse-fluide-pur-DstOzVYS.js","assets/Caisses-BJqIIsum.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C55RF_ZW.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BdOkhnXH.js","assets/Carnet-CR6xFGM1.js","assets/carte-CSeRtAVP.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BvW8TgtA.js","assets/CartesCadeaux-Cu0Cq99m.js","assets/Catalogue-CEteiY9U.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Dk55M2uv.js","assets/ce-que-savait-la-fenetre-pur-CEAzmevZ.js","assets/CentreDeCommande-DkYCzUWw.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CYC0BLXP.js","assets/certificat-DMssOB3n.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BQYTVyQ6.js","assets/ChiffreDesPrestations-Bi-lbF3D.js","assets/Classement-CSsrOCCQ.js","assets/classement-DypS3rmj.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BijGg53F.js","assets/cloture-du-jour-DQZugTQc.js","assets/ClotureDuTiroir-Dvf7mjBA.js","assets/Coffre-LXHlKk8T.js","assets/collecte-mtn-jLELRaxI.js","assets/components-Bg3p7HEd.js","assets/compte-courant-ByzulCEN.js","assets/compte-PY4yQ2Vy.js","assets/CompteCourant-DuCylluZ.js","assets/Comptes-BL5La3Ps.js","assets/compteur-des-remises-pur-d-Xoh8Fc.js","assets/Comptoir-D8f6Cz33.js","assets/consultation-BqvDv-Fc.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CVUUqGNj.js","assets/ConsultationsVisios-D4JlKZnl.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DdCvZjyK.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BEonE3wA.js","assets/Conversations-BFz9MUfS.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C3rj1xJy.js","assets/currency-Cd0clE4P.js","assets/Customers-C2g4Hz2k.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DJWgAJpT.js","assets/dates-BhfU8fc6.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CURo2b7Z.js","assets/Demandes-B2-e4OfI.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CfLLFH1O.js","assets/Depenses-Bx375oen.js","assets/depenses-saisie-DRcCEHZ2.js","assets/devis-7UTOxtO1.css","assets/devis-DIWuaSi4.js","assets/devis-remis-DXR34QQ_.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-faYHKJBu.js","assets/diagnostic-locks-DHyBRNEP.js","assets/diagnostics-au-trone-Xk3T_n_b.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DVB8sEv4.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BxVIMP-H.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DXEIrKU2.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BkPnXlvT.js","assets/Encaissements-CzgJ7CuY.js","assets/EnDirect-ydzHqxpF.js","assets/enfants-BCncqAaD.js","assets/Engagements-BY1Xpjrf.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BnW5Gykq.js","assets/engagements-du-mois-Cu0vVZ7Q.js","assets/EntreDeuxSeances-U-4Fd7zK.js","assets/envoi-de-la-piece-GbOvoAz2.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-D4TtT4m8.js","assets/equilibre-du-dirigeant-oWPFqnx9.js","assets/es-C9zjl5fx.js","assets/EtoileDeLAvent-DS6O0XTe.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-Dm1wTQhR.js","assets/facture-CnsPP3lj.js","assets/Factures-CZWwDD0v.js","assets/FenetreDeLAgent-Bm8TghKY.js","assets/FenetreDesCivilites-WZ3lKfbn.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-5JbCp-kq.js","assets/Fil-DNL3kdkU.js","assets/finances-C8x7Mn4-.css","assets/fon-4NqI2tli.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-CLD3jmeV.js","assets/Fournisseurs-D1Ydefus.js","assets/foyer-DlrYd0Ub.js","assets/gamme-payee-D2P7wwHF.js","assets/gerard-donnees-DdBoJrCj.js","assets/Gerard-DYVMmGQ8.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DZQCQYVN.js","assets/gestes-du-dossier-CIp8BHw6.js","assets/GestesDuRendezVous-BD8d100o.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DdpPjiQn.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bg3Fcjtc.js","assets/ia-centre-k-VxPYFD.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DEG9Gcz2.js","assets/index.es-qebYc2T8.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CPWCSt-Y.js","assets/jspdf.es.min-BNGBLYoz.js","assets/JustePrix-BQo7Xvd0.js","assets/kkiapay-CGQP3A9A.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DbtekXOf.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DTXAwBv0.js","assets/Laboratoire-BbCC03rz.js","assets/LaConsultation-BEWhRuLG.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DsytVWKf.js","assets/LaMargeReelle-CgjRqdcs.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CJkkWlYv.js","assets/le-paiement-pur-CSAXe7w3.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-B9LaQ-RJ.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-HmMemB-e.js","assets/LePoint-BQpo0PZV.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-B1ao4vrm.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DYMk8abL.js","assets/LesRegles-CmVf80Uy.js","assets/LettresAuDossier-yEm7RxHQ.js","assets/Marketing-BFvpN2kb.js","assets/MarketingBranche-Dc9w-DSv.js","assets/Marque-V3GwsSCJ.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-r8fGolCa.js","assets/message-du-foyer-pur-CINavGoo.js","assets/MesTaches-BhSOLVQj.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cd4E7HFo.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CoK9qWsz.js","assets/objectifs-cNHn0IA0.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BiK7CPOC.js","assets/Occupation-BkXZXU_d.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DlLvgbHB.js","assets/opale-plafond-pur-D4DeruSH.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DtEx8oyD.js","assets/PaieParMtn-DIX1FtPP.js","assets/paliers-BlWDlY5M.js","assets/pannes-des-moyens-CfIW8bJy.js","assets/Parametres-C4RpMTZr.js","assets/parcours-xgNQuTr6.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-z5aDTLbV.js","assets/PassageAvantLeFauteuil-ok8tJiEM.js","assets/pdf-Dc5UU3Mj.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DOVlyknj.js","assets/Personnel-C4iC7wOU.js","assets/photo-B8y2708d.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-huK3rpFD.js","assets/Pourboires-DBmMpMeu.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-pnp9QgtQ.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C6TCBXzK.js","assets/Prets-CqcOmBmn.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DYJejkmi.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CP6Y_0qX.js","assets/previsions-pur-BpsZ012v.js","assets/primes-de-seuil-pur-BjYA0wHT.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CGeLLN9s.js","assets/projets-B54QLJTC.js","assets/Projets-BrH8oYvd.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DhRPR-YT.js","assets/purify.es-BwoZCkIS.js","assets/qr-qBzRV7AE.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BxzH4fs9.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CMbPBlYA.js","assets/RattacherUneCarte-nAQaNtda.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-CfnGC7yC.js","assets/regler-D6lVMcdf.css","assets/regler-DXQ7t5ez.js","assets/regler-la-seance-Dfn55kIk.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-D3sonsox.js","assets/releve-des-avis-Bev2eeZw.js","assets/rubis-effets-pur-a9XBcJ0g.js","assets/SalonFoyer-BGCuRzZi.js","assets/sante-des-moyens-DHLnBTbz.js","assets/sceau-CXu32ZS6.js","assets/secretariat-admin-dGUSWjM4.js","assets/Secretariat-BF2T5Uld.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CPN3qen-.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Dxeuc9xF.js","assets/SignerUnPdf-DjIRfR9J.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DzJxtIhP.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BtHNKCSi.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BZnDB03j.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-COz77GYV.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-DVGGoRTB.js","assets/Tableau-DEjx97xv.js","assets/temps-KjXYrGjb.js","assets/Textes-CzW1jDpp.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-pRYxW4fG.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CZesSyP7.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-RSsfGxI0.js","assets/TpeDePoche-B-IABBKn.js","assets/TraceDuMoyen-_DSL4gMQ.js","assets/Tresorerie-CH1PTL6T.js","assets/Tresorerie-DZETscyM.css","assets/trone-7EVOLfO4.css","assets/trone-C40ht-UR.js","assets/ui-KOtPGg7M.js","assets/une-piece-un-message-BHKn54Nt.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CJe2VHdS.js","assets/useClotureDuJour-ANiVVrJv.js","assets/vente-DcJGt0MS.css","assets/visios-BIFu3Iaf.js","assets/Vitrine-Bb25OMZK.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-930AR41p.js","assets/_contrat-_uetOV3g.js","assets/_piece-IV7kgPm0.js","assets/_reuni-CeOK5l36.js","assets/_shared-DlGT1tVA.js","assets/_signature-DNBHwlmZ.js","assets/_ui-B3YHL7qB.js","assets/_ui-DArw8I-7.css"];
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
