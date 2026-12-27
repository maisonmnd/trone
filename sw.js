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
const BUILD = "20261227152903";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-aSDELauz.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-Wf-fIjIH.js","assets/Academie-BC2Of2yA.js","assets/Acces-B7qDPsqc.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-CWF-KfXN.js","assets/AFaire-_bkqWg08.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CmtyUTY_.js","assets/agents-donnees-B-EmSl_r.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-rFRibVHZ.js","assets/AlbumDeLaTete-B98HOfGD.js","assets/Analytics-D2KVpjdY.js","assets/App-VUjaLPiI.js","assets/Appels-D9vY-5r7.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-caBMnhcS.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DqLYZXBQ.js","assets/Audience-wEvw8wJv.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-ClOuYp8O.js","assets/Aujourdhui-DqS7fR8q.js","assets/auth-CLFwPgHc.js","assets/avant-le-fauteuil-lecture-BaeZBasQ.js","assets/AvantLeFauteuil-DENrGrfZ.js","assets/avis-fiches-BDZADLpl.js","assets/avis-google-pont-E7Rr740X.js","assets/AvisGoogle-CBXDXleH.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CnhxOfwO.js","assets/BadgeSuggere-BR7r0cU1.js","assets/besoins-BXLo1VYc.js","assets/BesoinsEtRegles-Bdmql8Yk.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-BfDhnQie.js","assets/BilanMensuel-HuYfPQ3b.js","assets/Branches-DaaDOhfP.js","assets/bridges-vikYdadx.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-DB3IHQak.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-C7EteZfV.js","assets/Caisse-BmaS815d.css","assets/Caisse-De_VeMLU.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-Dfdl-GW-.js","assets/caisse-du-soir-DECJlDWA.js","assets/caisse-fluide-pur-BxyH_285.js","assets/Caisses-DN4ZlKQ_.js","assets/Calendrier-BGrBT4M2.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-A5LhQvu5.js","assets/Carnet-BjkoN4SA.js","assets/carte-DRk6zR52.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CeNRcS-L.js","assets/CartesCadeaux-D6JGqnWq.js","assets/Catalogue-BIchfu4c.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CmhD1n_B.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-osjBDyaY.js","assets/Cercle-CBYQMTcI.js","assets/certificat-C8Z_aV6i.css","assets/certificat-Cis99MMx.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-InIim7ry.js","assets/ChiffreDesPrestations-DRiaXnK8.js","assets/Classement-0cceH_YV.js","assets/classement-Bc0H2RcM.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Ca7OLXRi.js","assets/ClotureDuTiroir-CAj2Ab8R.js","assets/Coffre-Biax2biL.js","assets/collecte-mtn-DWIvVVWH.js","assets/components-CbY-QurL.js","assets/compte-courant-ByzulCEN.js","assets/compte-CsdNiCGj.js","assets/CompteCourant-DieFnqdT.js","assets/Comptes-RanXYgwF.js","assets/compteur-des-remises-pur-C6zrOyya.js","assets/Comptoir-BSKR9c7g.js","assets/consultation-DyMtnRqI.css","assets/consultation-paJdKH7e.js","assets/Consultations-B-1ieJcL.js","assets/consultations-rubis-ChUJ-G75.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-gNGh6WQR.js","assets/consultNotes-HmAeAN2z.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Bs3TUrWA.js","assets/Conversations-CzF_v7an.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B49aEISJ.js","assets/currency-Cd0clE4P.js","assets/Customers-DarjDinz.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-eg3tXWMe.js","assets/dates-DdTRLkUQ.js","assets/DemanderAPerle-BB3SeBIy.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-YWvHhTSG.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C2gKXCeW.js","assets/Depenses-ECnJ27E1.js","assets/depenses-saisie-D9TQX5H1.js","assets/devis-7UTOxtO1.css","assets/devis-DY9DeDMr.js","assets/devis-remis-DOr0Rvm5.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DeMqCFyg.js","assets/diagnostic-locks-CWyBwUoF.js","assets/diagnostics-au-trone-BDcZAzyF.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-EQTrauPH.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-CjEZP3pX.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Bj3Uybpq.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-RHYP5vEj.js","assets/Encaissements-Bv4CnHh-.js","assets/EnDirect-Cs9_Zned.js","assets/enfants-C9Zg4Swg.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B0wMmtj4.js","assets/Engagements-DqFew7qW.js","assets/engagements-du-mois-D4ENyXZQ.js","assets/EntreDeuxSeances-44x177YK.js","assets/envoi-de-la-piece-Cgrigehi.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DyRv4YN3.js","assets/Equilibre-HKFCvNW4.js","assets/es-BMeH6y0W.js","assets/EtoileDeLAvent-CjukECRH.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DTnEf_eW.js","assets/facture-C1mBGlqO.js","assets/Factures-B0KrW3Y2.js","assets/FenetreDeLAgent-D-ctT-i5.js","assets/FenetreDesCivilites-B_qF418k.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-0A_d8i_a.js","assets/Fil-N-UrvbXK.js","assets/finances-C8x7Mn4-.css","assets/fon-DJnoEu__.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DdjJe6s3.js","assets/fournisseurs-DHQLAYkS.js","assets/foyer-DZCdncKs.js","assets/gamme-payee-BaJJKJv9.js","assets/Gerard--XZzUC3j.js","assets/gerard-donnees-Cjpaw4vY.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DhKfxo-g.js","assets/gestes-du-dossier-0atsJNDC.js","assets/GestesDuRendezVous-BpV3bZg1.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C3UwJxtm.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CsSIangM.js","assets/ia-centre-9Hl9GcWy.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-p8Vq9dkX.js","assets/index.es-B6aexXtz.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CF6zyObm.js","assets/jspdf.es.min-DJn796mW.js","assets/JustePrix-XTMeVIPE.js","assets/kkiapay-2eEPfLMZ.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BrBNAdGU.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BcSqs0eb.js","assets/Laboratoire-B5mOdRcH.js","assets/LaConsultation-644qzsJ0.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-CJ8Tz4JH.js","assets/LaJournee-mjsT9znm.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-DN135rZZ.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-C-H-j7cc.js","assets/le-paiement-pur-Bun7QBwx.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-CofT7QC3.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BOAkeX_N.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-Crqjd53E.js","assets/les-paiements-BEE-g7SB.js","assets/LesPaiements-BgsXZrVA.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-CmOIZZy_.js","assets/LettresAuDossier-BRu-zwSt.js","assets/Marketing-BuCl9P4X.js","assets/MarketingBranche-e47yJDKO.js","assets/Marque-CDoJfrcA.js","assets/memoire-des-prix-ZdfIdnL-.js","assets/MesPourboires-CDtrdqmI.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BhB1kVop.js","assets/MesTaches-C255mJqC.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-DaxF3pbR.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CBl4Fj1E.js","assets/objectifs-C5VgmBxL.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D2saQucW.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-IMKc9SAP.js","assets/opale-Dj9QQs4X.js","assets/opale-plafond-pur-BSAZSc3p.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CNyDpIKv.js","assets/PaieParMtn-Cm7vvkcY.js","assets/paliers-C1dEjNhE.js","assets/pannes-des-moyens-Cy6XVbjm.js","assets/Parametres-CNUY_636.js","assets/parcours-Bwlv1rQg.js","assets/Parrainages-C9cxeRAi.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-hv8Y5bMJ.js","assets/pdf-LpXXXWDY.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-ghravc9m.js","assets/Personnel-CH8ou-Mw.js","assets/photo-CkFx0ax7.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Dr9V6MDS.js","assets/Pourboires-7LpsVBBs.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-kQsZeL1T.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DkoflBQW.js","assets/Prets-BEIM8Xvl.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-D233SHSn.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Bjrru14y.js","assets/previsions-pur-0D_Z2zbm.js","assets/primes-de-seuil-pur-CoFFvSHY.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BH2TRfyL.js","assets/Projets-COO7WDEE.css","assets/projets-Jb4R-eZ5.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-wxetJHHs.js","assets/protocoles-NnPEWVxg.js","assets/purify.es-BwoZCkIS.js","assets/qr-B1NO-RkE.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CXnTqPU8.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BDFaqMnB.js","assets/RattacherUneCarte-BkqvFTIx.js","assets/Recommandations-B7jQCrtd.js","assets/reference-d-un-credit-BzYCW2ko.js","assets/reference-d-un-credit-pur-BAUvtNsb.js","assets/regler-D6lVMcdf.css","assets/regler-iBIZPsbs.js","assets/regler-la-seance-BDMpdOcW.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-e1q_6V7a.js","assets/Repas-CynBjJ-e.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-CoPxv_JN.js","assets/rubis-fiches-pur-Cbrp9oj7.js","assets/SalonFoyer-DwpENqoX.js","assets/sante-des-moyens-Ce4X6bQG.js","assets/sceau-Cj6rAToT.js","assets/secretariat-admin-BZSpy5Bm.js","assets/Secretariat-BNYnc3El.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CDR3FwT6.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BER6g7I7.js","assets/SignerUnPdf-CDJHmPPl.js","assets/SonProchainRituel-DPBv0MRL.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Cr70-o4w.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DbaS8W60.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DJWxXObo.js","assets/systeme-BT1eBXHN.css","assets/Tableau--8H82ytr.js","assets/tableau-de-bord-donnees-DuiqPtVy.js","assets/temps-RefWIzYo.js","assets/Textes-7xtC5O8V.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-uMPVm-ze.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CTj9d3Lt.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DSE5y2Pu.js","assets/tpe-kkiapay-D7k_thab.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-C6T99C1L.js","assets/TraceDuMoyen-CJmbwUkA.js","assets/Tresorerie-DYobIlaC.js","assets/Tresorerie-DZETscyM.css","assets/trone-DoUVk2V9.js","assets/trone-NrD5LcxW.css","assets/ui-B2lcUgPr.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DAyRiWD_.js","assets/useClotureDuJour-DeI-YOsf.js","assets/vente-Ch4tUC71.css","assets/visios-CVQ_yzRi.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-D4eTWI_w.js","assets/_admin-Z9c5WXuP.js","assets/_contrat-BzXlvzLC.js","assets/_piece-DpMLeZfi.js","assets/_reuni-B6q-jVNZ.js","assets/_shared-DTkAW2pe.js","assets/_signature-CrhRkUPG.js","assets/_ui-B9OnEs2-.css","assets/_ui-BLuQKYQZ.js"];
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
