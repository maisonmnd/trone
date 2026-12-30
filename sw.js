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
const BUILD = "20261230144036";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-Clg4VL_T.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-eBdg4Ial.js","assets/Academie-IW3PJom5.js","assets/Acces-B8g09mFE.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-B-1995mu.js","assets/AFaire-C498Tfx-.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BN-MQc0r.js","assets/agents-donnees-CFF0E84A.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-Dh03C1St.js","assets/AlbumDeLaTete-CT7iqItN.js","assets/Analytics-BnFbUglk.js","assets/App-C-UZc0xj.js","assets/Appels-CbucK_0c.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DSXmCZmZ.js","assets/AtelierDesContenus-BjueI0GM.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-D9cx9bPu.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-Cj9eZ5Y7.js","assets/Aujourdhui-Y_9Jl1xa.js","assets/auth-DyMbqXBL.js","assets/avant-le-fauteuil-lecture-CvaE7lHU.js","assets/AvantLeFauteuil-DlcKgDob.js","assets/avis-fiches-C6yDXKas.js","assets/avis-google-pont-qy_FxaVP.js","assets/AvisGoogle-Co-sxs2v.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DrKTSYez.js","assets/BadgeSuggere-CRFMGYtR.js","assets/besoins-BvDmFFEF.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Cssbv4Je.js","assets/bilan-B-bfPYR0.css","assets/bilan-B2mBy7vV.js","assets/BilanMensuel-Dnp-ep9l.js","assets/Branches-CKNptlKT.js","assets/bridges-CKrZhU3A.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-a9ovyp6h.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-DsjTZdlm.js","assets/Caisse-BmaS815d.css","assets/Caisse-DhHi7Sy_.js","assets/caisse-du-jour-pur-BltD_ygW.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BJMbk23o.js","assets/caisse-fluide-pur-Bwdyiy8v.js","assets/Caisses-D1_ijMUG.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DwF8H5qd.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-diHFnF2t.js","assets/Carnet-BB_Nk6Jr.js","assets/carte-j3mrFVrn.css","assets/carte-ot0sxwcT.js","assets/CarteModal-DeYOOdNX.js","assets/CartesCadeaux-3N9PVHMf.js","assets/Catalogue-C6aOu7TH.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-jBMn9Rcl.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-ClkdeKep.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DJ-ngfok.js","assets/certificat-3QocaIfH.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-CIkyTwET.js","assets/ChiffreDesPrestations-D-163xXR.js","assets/Classement-Cfv3UplZ.js","assets/classement-Ct2UHFx2.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CJd9MzzY.js","assets/ClotureDuTiroir-B-_CE9BQ.js","assets/Coffre-C9GOeoZl.js","assets/collecte-mtn-DTXAsCSz.js","assets/components-CGAsle0C.js","assets/compte-BKX9au_u.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BK00l5Rp.js","assets/Comptes-mMSTGAeN.js","assets/compteur-des-remises-pur-CL0q07yy.js","assets/Comptoir-C_QK29sd.js","assets/consultation-DwJBJP9s.js","assets/consultation-DyMtnRqI.css","assets/Consultations-D0yDKYVt.js","assets/consultations-rubis-BPXh42nm.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-Dr8MINPD.js","assets/consultNotes-ouVuPeq5.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CCK_8D9g.js","assets/Conversations-CJAm1p6C.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-AUqLE-HO.js","assets/currency-Cd0clE4P.js","assets/Customers-C1R7KRLW.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CwhWdwGl.js","assets/dates-D3v-RC6k.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CfZQo6Pv.js","assets/Demandes-BgndrbXP.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DYpeNo1j.js","assets/Depenses-BkKSHKd0.js","assets/depenses-saisie-DdpBHf7B.js","assets/devis-7UTOxtO1.css","assets/devis-COCnaOGq.js","assets/devis-remis-C8TkdL3Z.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-Cy2RvUno.js","assets/diagnostic-locks-BFo6-dhD.js","assets/diagnostics-au-trone-DvpreO6W.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-CeTSxq-4.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-GD--3oDr.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CDgjupon.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-ChOViomp.js","assets/Encaissements-B3ITerwP.js","assets/EnDirect--8sRTKlb.js","assets/enfants-CTh18bmU.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CSl3ube4.js","assets/engagements-du-mois-CVXv3FKI.js","assets/Engagements-lIE10ZUL.js","assets/EntreDeuxSeances-vqQseK9C.js","assets/envoi-de-la-piece-DaclAMRu.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-CY6CJZvs.js","assets/equilibre-du-dirigeant-opo58aAu.js","assets/es-XdnIZjXF.js","assets/EtoileDeLAvent-Dq0XAjHj.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-Bt1H8Uc7.js","assets/facture-luob8Vrj.js","assets/Factures-DbBkmHdl.js","assets/FenetreDeLAgent-CMZ1CsIl.js","assets/FenetreDesCivilites-C9SK8ycg.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BLz92mWg.js","assets/Fil-o2jgTMD1.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-wbeil9V0.js","assets/fournisseurs-CinL9uLS.js","assets/Fournisseurs-D7Dp7hYV.js","assets/foyer-DWmM2jgf.js","assets/gamme-payee-Cx5p19Sj.js","assets/Gerard-DiMK4aus.js","assets/gerard-donnees-DaNgxcbA.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CqzM5Zl2.js","assets/gestes-du-dossier-zle49A9G.js","assets/GestesDuRendezVous-CoCnc-nz.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-1QSJOZVz.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D72Yso3H.js","assets/ia-centre-DrcvLGXi.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CpoIhrZm.js","assets/index.es-l0eDd6QL.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BZyyVqTY.js","assets/jspdf.es.min-Cuf9tPut.js","assets/JustePrix-CAia0_is.js","assets/kkiapay-CpQaUXdR.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BxrKziRf.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BTiQGKXz.js","assets/Laboratoire-BnDZtMJa.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-z8cDIKqT.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-rEj99oAD.js","assets/LaJournee-Dh8iPEU1.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-ByNHQxPA.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-EFU3IwlO.js","assets/le-paiement-pur-CzcDybJT.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-4in8P2hi.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DPTw4soz.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DqovdLd8.js","assets/les-paiements-CQJ9MGSL.js","assets/LesPaiements-BooztUv3.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-DVPXgE9A.js","assets/LettresAuDossier-DIahQMxS.js","assets/Marketing-DIMi9w7E.js","assets/MarketingBranche-Cm8KRUKR.js","assets/Marque-TxZ4ofnW.js","assets/memoire-des-prix-pxrU7rUe.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Kspy_OvH.js","assets/message-du-foyer-pur-UueFXcyr.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DgLyLfS_.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DJwBmxRd.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-thdhU1Ds.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DLaDYns_.js","assets/objectifs-du-mois-BLHXO6z9.js","assets/Occupation-3gOqYSDI.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Dev_Gqqy.js","assets/opale-plafond-pur-DElWQ_7R.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B6Q4ibxo.js","assets/PaieParMtn-Cw0cX-Bo.js","assets/paliers-Ca-iuU4i.js","assets/pannes-des-moyens-BAp476Za.js","assets/Parametres-BJ6dQfrl.js","assets/parcours-DDRPWjvf.js","assets/Parrainages-CWJirUxw.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-1YJJiQQh.js","assets/pdf-D0ioWfvM.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-WBFZBVAD.js","assets/Personnel-BcyTluKu.js","assets/photo-ctO_Vpk9.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-JT-LULQw.js","assets/Pourboires-CxEoRvF7.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C55zyqPd.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BdOJq_rn.js","assets/Prets-DFPPb5VE.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BE0TlOuE.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DwWX4ujP.js","assets/previsions-pur-BpsBEd9d.js","assets/primes-de-seuil-pur-DoXmZfF5.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CLkeIYmW.js","assets/Projets-COO7WDEE.css","assets/Projets-CtqEanOZ.js","assets/projets-pur-2fUYbQuM.js","assets/projets-YLCu6J37.js","assets/protocoles-OgyZaGHK.js","assets/purify.es-BwoZCkIS.js","assets/qr-CluEht5Y.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-XXyPcL9m.js","assets/quiz-5qMPWZVi.js","assets/Rapport-zRLS5R0h.js","assets/RattacherUneCarte-cHwXP6ED.js","assets/Recommandations-C3hcXqhG.js","assets/reference-d-un-credit-Dl-Hpt2y.js","assets/reference-d-un-credit-pur-Btvx1_m5.js","assets/regler-B8KOJmFe.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-C5_XNiIF.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-BjSk8F_j.js","assets/Repas-Dh7x-Jcn.js","assets/rubis-catalogue-pur-DLTM_mR8.js","assets/rubis-effets-pur-hVQ8toSH.js","assets/rubis-fiches-pur-BxEMPD2v.js","assets/SalonFoyer-DE7DQCi3.js","assets/sante-des-moyens-CzLn7kcY.js","assets/sceau-BOEN6J68.js","assets/secretariat-admin-DUnntvIA.js","assets/Secretariat-BXL2ji4T.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-cD7gdsKh.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Cm0OVkkM.js","assets/SignerUnPdf-B_eLN4LG.js","assets/SonProchainRituel-DTWPm2MF.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-C6Z8RzKf.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CkasL0D5.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-OcVUKhu_.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CpyJbdXK.js","assets/tableau-de-bord-donnees-CDJ3HYZ_.js","assets/temps-DRbDThp4.js","assets/Textes-Di8osPKo.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BlD0_iF6.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CDLXaAnR.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CxaOhV5k.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-igcUbU5b.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-CZsWG0nQ.js","assets/TraceDuMoyen-40J-MXor.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-VcrjELlw.js","assets/trone-By9Vmc39.js","assets/trone-NrD5LcxW.css","assets/ui-BEwmZjL0.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Cpgrk7_s.js","assets/useClotureDuJour-C1MfWY3V.js","assets/vente-Ch4tUC71.css","assets/visios-Efo7cWfi.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Ci0Lq8VS.js","assets/_admin-C7lljTzb.js","assets/_contrat-C0bxL15G.js","assets/_piece-Dj_lOmZN.js","assets/_reuni-DRoCz-0E.js","assets/_shared-DgvanEEV.js","assets/_signature-C9oEhnBy.js","assets/_ui-B9OnEs2-.css","assets/_ui-DXrOPpP2.js"];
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
