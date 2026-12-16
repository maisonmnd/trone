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
const BUILD = "20261216181927";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-juyhQsz5.js","assets/abonnements-OVENYS4J.js","assets/Academie-BT33d-WU.js","assets/Acces-Ccp_5VaG.js","assets/accord-des-nouvelles-pur-BLdU6R1T.js","assets/adresse-de-la-caisse-pur-BBhtvEd3.js","assets/afaire-BccK-YQN.js","assets/AFaire-CZVakTQj.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CboeCpoy.js","assets/agents-donnees-CBIxBwsL.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Bl6Cxdut.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-C9L0Z_yM.js","assets/Analytics-f0s3uVlD.js","assets/App-DNMyh_th.js","assets/Appels-CVI5mLm1.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-VRCE9srO.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Dbo11a2h.js","assets/Audience-x5DqRC40.js","assets/Aujourdhui-2oC1-xgP.js","assets/Aujourdhui-CqRnU9_h.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Di64LZbE.js","assets/avant-le-fauteuil-lecture-BUnDJJbg.js","assets/AvantLeFauteuil-D8e868u6.js","assets/avis-fiches-DzEf5pZP.js","assets/avis-google-pont-Ctb1wGqa.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DryN5joK.js","assets/BadgeEssai-Jx4Eu9cz.js","assets/BadgeSuggere-CM85AXcn.js","assets/besoins-DYfNTIzx.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BtAZTHNa.js","assets/bilan-B-bfPYR0.css","assets/bilan-B7SFlRvh.js","assets/BilanMensuel-DbgGmUJW.js","assets/Branches-BQFfOFwf.js","assets/bridges-DSXPuO6k.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CrtVogZO.js","assets/Caisse-BmaS815d.css","assets/Caisse-DBgorwzU.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-vYOimVj-.js","assets/caisse-du-soir-s-nkV6o6.js","assets/caisse-fluide-pur-tjJnst2G.js","assets/Caisses-jRnDAph0.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BNq1yq2z.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-7WWDovEQ.js","assets/Carnet-D5W6bJWz.js","assets/carte-BT5rt3jq.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DR5vYHpi.js","assets/CartesCadeaux-D6Z0DouC.js","assets/Catalogue-CF6EsOll.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-B1G2p8Mi.js","assets/ce-que-savait-la-fenetre-pur-BtO778EO.js","assets/CentreDeCommande-DFJkhoBj.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CSuGV-P7.js","assets/certificat-B8ONqVtB.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DNOfOFGE.js","assets/ChiffreDesPrestations-BdZCHEw6.js","assets/Classement-CghXm0D_.js","assets/classement-CUqqx8rG.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CJRcap42.js","assets/cloture-du-jour-Kflu4l0T.js","assets/ClotureDuTiroir-SSHKIbQK.js","assets/Coffre-CaUa7fxZ.js","assets/collecte-mtn-BxCAHO7q.js","assets/components-sQkGeukx.js","assets/compte-CoIRx1Ev.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Bcdt2alx.js","assets/Comptes-CcLdRkFE.js","assets/compteur-des-remises-pur-DS6eeIFD.js","assets/Comptoir-BKICpNXp.js","assets/consultation-Boyoe9xa.js","assets/consultation-CRW6QcWf.css","assets/Consultations-6js29l1Y.js","assets/ConsultationsVisios-B4mNErM6.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-cd_sodpu.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Cx-MpyuB.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-D6Xiydjj.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Domtc4G0.js","assets/currency-Cd0clE4P.js","assets/Customers-CHu5VNCL.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-byoeG8Pk.js","assets/dates-EzSYOX74.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BUHPqEeJ.js","assets/Demandes-D_HeZYKa.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C9Vq4Z5e.js","assets/Depenses-B9PFewOs.js","assets/depenses-saisie-D8JmJiUb.js","assets/devis-D-h_DLBj.css","assets/devis-Hv2wqBxs.js","assets/devis-remis--tLJHE4U.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BCaWedQ_.js","assets/diagnostics-au-trone-Ddeu28sE.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CiWns6DB.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-HtgxbWrG.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CnoKjrom.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BG3ERPsr.js","assets/Encaissements-a6o22rZ8.js","assets/EnDirect-Ci1ff2UA.js","assets/enfants-Drfzr1Un.js","assets/Engagements-BLu_8b1d.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-D1CGMO8o.js","assets/engagements-du-mois-CyBXsKhd.js","assets/EntreDeuxSeances-pjZOoa2K.js","assets/envoi-de-la-piece-Scr-_Z3j.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BO5sKdDx.js","assets/Equilibre-KcA9A8_v.js","assets/es-DmsM-nHt.js","assets/EtoileDeLAvent-Dx_cnZwy.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-C15cP9JL.js","assets/facture-CMj5ve1V.js","assets/Factures-2kLGpx_l.js","assets/FenetreDeLAgent-AFNq0wmp.js","assets/FenetreDesCivilites-cDMexdKz.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DjxQj9cp.js","assets/Fil-CwWPXxxN.js","assets/finances-C8x7Mn4-.css","assets/fon-Bmso9MQT.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-CwoxL83a.js","assets/Fournisseurs-o3dPIMPd.js","assets/foyer-G9XpC0I4.js","assets/gamme-payee-aBIb_67H.js","assets/Gerard-B0cH7mnE.js","assets/gerard-donnees-BFZI658D.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BfSkqngI.js","assets/gestes-du-dossier-EKayufpc.js","assets/GestesDuRendezVous-CEMFoBJT.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BMsSbk40.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BfTmJBWU.js","assets/ia-centre-ClGEMFvj.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-aKa4JODA.js","assets/index.es-jKzP5rLh.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DuupCKQQ.js","assets/jspdf.es.min-Cga-X0_5.js","assets/JustePrix-DklzIcvE.js","assets/kkiapay-C62EcUb3.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BMhLo8u5.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-B5LSqJHi.js","assets/Laboratoire-Cu-WiX0X.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Cwu8hIpd.js","assets/LaMargeReelle-Cr5KLhut.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CFITKzKy.js","assets/le-paiement-pur-C7CfXm6R.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-TM2vrERN.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-Ds6F7CnH.js","assets/LePoint-BGxOSIO2.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-m2xC6DDn.js","assets/LesPaiements-BzSt5RhR.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CYGNbRvc.js","assets/LienMndPay-nxIKL-nZ.js","assets/Marketing-BVgCDK-9.js","assets/MarketingBranche-68YKgzB7.js","assets/Marque-BymCXpNz.js","assets/MesPourboires-BJyhYQLl.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DB3qENzG.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DKmyITPc.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-OierLqtr.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DWigQOHO.js","assets/objectifs-CTJqIO_R.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-1sjpjkb6.js","assets/Occupation-D7ynsklf.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DxIIyPsc.js","assets/opale-plafond-pur-BvIhbKmO.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DUhYddf_.js","assets/PaieParMtn-0SKrFXSa.js","assets/paliers-CM0V8dmi.js","assets/pannes-des-moyens-C6iu9gtL.js","assets/Parametres-BcATgv4M.js","assets/parcours-q5sClKEF.js","assets/Parrainages-DjzkmzXq.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-B20Cb6Fj.js","assets/pdf-BydtnYtL.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CVcuwm8i.js","assets/Personnel-Bmmsd_Nr.js","assets/photo-BPA2YNOB.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DT0DhjQp.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-eZ7B7IKd.js","assets/Predictions-D1bQGQNI.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C06KXM8E.js","assets/Prets-53wCiW_W.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-kesSz4Gg.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B0J0LGdU.js","assets/previsions-pur-Cy_4sXX3.js","assets/primes-de-seuil-pur-D8DBr4NF.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-CjfzHF1G.js","assets/Projets-COO7WDEE.css","assets/projets-DkoWNooh.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C3abDuEr.js","assets/purify.es-BwoZCkIS.js","assets/qr-96iKZ968.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-PDpAiF93.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CSbeyY8Y.js","assets/RattacherUneCarte-_zEKxoMm.js","assets/Recommandations-DALG11fl.js","assets/regler-D4qKOIAC.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CJ8OfnOA.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-B90qWdNt.js","assets/releve-des-avis-CdBzI6ug.js","assets/SalonFoyer-DBVpYS6J.js","assets/sante-des-moyens-Dc4Xbclq.js","assets/sceau-BQoO9kOP.js","assets/secretariat-admin-C4DUsZWc.js","assets/Secretariat-CJ3Rmcoi.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CMrGJ1eF.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BGzLdrd9.js","assets/SignerUnPdf-BYqNPOqX.js","assets/SonProchainRituel-CGzCVzeD.css","assets/SonProchainRituel-DvbdY5OP.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BbdM9T0G.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Ba3LCSeI.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BTHFSDDn.js","assets/tableau-de-bord-donnees-DOne5c5r.js","assets/temps-DAyTGbbw.js","assets/Textes-CXueLwnv.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-C2ZTZvHw.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Be-TSdv4.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-Dn_Dcpvl.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-ClwzcbVF.js","assets/TraceDuMoyen-Czvig-mA.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-tSDEWMPa.js","assets/trone-Dkm4WbO1.js","assets/trone-ELV82omE.css","assets/ui-twZB0OV3.js","assets/une-piece-un-message-DQlRlP3f.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-O_KckNXr.js","assets/useClotureDuJour-CNRewx4h.js","assets/vente-JgRCjpEv.css","assets/visios-DqYB8Y0G.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DTOM6d2A.js","assets/_admin-Bt-i23Mb.js","assets/_contrat-YGtfJY5S.js","assets/_piece-CqKN9ptL.js","assets/_reuni-BYudIWu4.js","assets/_shared-Ww_yupWh.js","assets/_signature-BT10s2Pm.js","assets/_ui-CqnEOBi2.js","assets/_ui-DArw8I-7.css"];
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
