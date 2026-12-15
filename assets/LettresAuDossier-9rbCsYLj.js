const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-DcksOw48.js","assets/preload-helper-BRe_O-Rg.js"])))=>i.map(i=>d[i]);
import{c as fe,f as he,m as ve}from"./identite-DbKo_KkC.js";import{r as w,j as u}from"./client-C4ou5DrK.js";import{M as be,F as J,I as xe,B as R,t as C}from"./components-CTi_XJYk.js";import{l as Z,c as W,r as ee,a as $e}from"./engagements-coffre-CaYzV7Gc.js";import{hJ as Ee}from"./trone-drkIiur-.js";import{C as Ce,o as Se}from"./_piece-7dLbZoqB.js";import{f as te}from"./currency-Cd0clE4P.js";import{T as ne}from"./_signature-CCZlAzxc.js";import{_ as Le}from"./preload-helper-BRe_O-Rg.js";import{espacesNormalises as Fe,monogrammeDeLaMaison as ye,ENCRES_PDF as d,pdfSafe as h,tamponDeLaMaison as Te}from"./pdf-CFfNUEpB.js";import{a as we}from"./photo-t5WIruWP.js";const O=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"],B={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"},Y=(e,s)=>{if(e<=16)return O[e];if(e<20)return`dix-${O[e-10]}`;const t=Math.floor(e/10),a=e%10;return t===7?a===1?"soixante et onze":`soixante-${Y(10+a,s)}`:t===8?a===0?s?"quatre-vingts":"quatre-vingt":`quatre-vingt-${O[a]}`:t===9?`quatre-vingt-${Y(10+a,s)}`:a===0?B[t]:a===1?`${B[t]} et un`:`${B[t]}-${O[a]}`},G=(e,s)=>{const t=Math.floor(e/100),a=e%100;let i="";return t===1?i="cent":t>1&&(i=`${O[t]} cent${a===0&&s?"s":""}`),a>0&&(i+=(i?" ":"")+Y(a,s)),i},De=e=>{const s=Math.max(0,Math.round(e));if(s===0)return"zéro";const t=Math.floor(s/1e9),a=Math.floor(s%1e9/1e6),i=Math.floor(s%1e6/1e3),n=s%1e3,p=[];return t>0&&p.push(`${G(t,!0)} milliard${t>1?"s":""}`),a>0&&p.push(`${G(a,!0)} million${a>1?"s":""}`),i>0&&p.push(i===1?"mille":`${G(i,!1)} mille`),n>0&&p.push(G(n,!0)),p.join(" ")},v=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),N=e=>Math.round(e).toLocaleString("fr-FR").replace(/\s/g," "),_=e=>e.toLocaleString("fr-FR",{maximumFractionDigits:1}),pe=e=>new Date(`${e}-01T00:00:00`).toLocaleDateString("fr-FR",{month:"short",year:"numeric"}),je=e=>{if(e.length===0)return"";const s=14,t=e.length<=s?[...e]:[...e.slice(0,s-3),null,...e.slice(-2)],a=Math.ceil(t.length/2),i=t.slice(0,a),n=t.slice(a),p=m=>m===void 0?"<td></td><td></td><td></td>":m===null?'<td class="creux" colspan="3">…</td>':`<td>${v(pe(m.mois))}</td><td class="v">${N(m.retenueXof)}</td><td>${m.resteApresXof>0?N(m.resteApresXof):"soldé"}</td>`,g="<th>Bulletin</th><th>Retenue</th><th>Reste dû</th>";return`
    <div class="ech">
      <span class="etq">L'échéancier des retenues &middot; ${e.length} bulletin${e.length>1?"s":""} &middot; en francs</span>
      <table>
        <tr>${g}${n.length?`<td class="sep"></td>${g}`:""}</tr>
        ${i.map((m,l)=>`<tr>${p(m)}${n.length?`<td class="sep"></td>${p(n[l])}`:""}</tr>`).join("")}
      </table>
    </div>`},K=e=>new Date(`${e.slice(0,10)}T00:00:00`).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}),Pe=e=>new Date(`${e}-01T00:00:00`).toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),Q=e=>{const s=Pe(e);return`du mois ${/^[aeiouyâ]/i.test(s)?"d’":"de "}<span class="v">${s}</span>`},H=e=>{const s=e.trim();return/^l['’]/i.test(s)?`de ${s}`:/^les\s/i.test(s)?`des ${s.slice(4)}`:/^le\s/i.test(s)?`du ${s.slice(3)}`:/^la\s/i.test(s)?`de ${s}`:`de la ${s}`},se=e=>{const s=e.trim();return/^(l['’]|les?\s|la\s)/i.test(s)?s:`la ${s}`},j=(e,s=40)=>e&&e.trim()?`<span class="v">${v(e.trim())}</span>`:`<span class="blanc" style="--l:${s}mm"></span>`,ze=`
  :root { --indigo:#1E2150; --cuivre:#B97A4A; --encre-d:#746F65; --filet:#D9CFBC; --brique:#96412E; --brique-f:#FBF0ED; }
  * { box-sizing:border-box; }
  body { margin:0; background:#F3EDE1; font-family:'Jost','Century Gothic','Helvetica Neue',system-ui,sans-serif; color:#1d1b18; }
  .barre { position:sticky; top:0; z-index:2; display:flex; gap:12px; flex-wrap:wrap; align-items:center; padding:12px 20px;
           background:rgba(243,237,225,.96); border-bottom:1px solid var(--filet); font-size:13px; }
  .barre b { font-family:'Cormorant Garamond',Georgia,serif; font-weight:500; font-size:19px; color:var(--indigo); }
  .barre .note { flex:1 1 320px; color:#2A2722; background:var(--brique-f); border-left:3px solid var(--brique); padding:7px 11px; line-height:1.5; }
  .barre button { font:inherit; cursor:pointer; padding:8px 18px; border-radius:999px; border:1px solid var(--cuivre); background:var(--cuivre); color:#fff; }
  .feuilles { padding:24px 12px 60px; display:grid; gap:24px; justify-items:center; overflow-x:auto; }
  .feuille { width:210mm; height:297mm; background:#fff; overflow:hidden; padding:13mm 16mm 10mm; box-shadow:0 14px 40px rgba(30,33,80,.10);
             font-size:10pt; line-height:1.5; display:flex; flex-direction:column; }
  .entete { display:flex; justify-content:space-between; align-items:flex-end; gap:10mm; border-bottom:.6pt solid var(--indigo); padding-bottom:3mm; margin-bottom:5mm; }
  .marque { display:flex; align-items:flex-end; gap:4mm; min-width:0; }
  .picto { display:block; height:11mm; width:auto; flex:none; }
  .maison { font-family:'Cormorant Garamond',Georgia,serif; font-size:17pt; color:var(--indigo); line-height:1.05; }
  .maison small, .reference, .etq, .objet small { font-family:'Jost',sans-serif; font-size:7.4pt; letter-spacing:.15em; text-transform:uppercase; color:var(--encre-d); }
  .maison small { display:block; margin-top:1.2mm; }
  .reference { text-align:right; line-height:1.5; }
  .coord { display:flex; justify-content:space-between; gap:10mm; margin-bottom:4mm; font-size:9.6pt; line-height:1.7; }
  .coord .a { text-align:right; }
  .etq { display:block; margin-bottom:1.4mm; }
  .objet { font-family:'Cormorant Garamond',Georgia,serif; font-weight:500; font-size:14.5pt; color:var(--indigo); margin:0 0 3.5mm; line-height:1.2; }
  .objet small { display:block; color:var(--cuivre); margin-bottom:1.2mm; }
  p { margin:0 0 2.4mm; text-align:justify; hyphens:auto; }
  ol { margin:0 0 2.4mm; padding-left:5.5mm; }
  li { margin-bottom:1.4mm; text-align:justify; hyphens:auto; padding-left:1mm; }
  b { font-weight:500; }
  .v { color:var(--indigo); font-weight:500; }
  .blanc { display:inline-block; min-width:var(--l,30mm); height:1.05em; border-bottom:.6pt dotted #6b6559; vertical-align:baseline; }
  /* UNE LIGNE ENTIÈRE À REMPLIR — 19 septembre 2026. Une longue case
     insécable en fin de phrase basculait à la ligne suivante, et la
     justification écartait alors les mots de celle d'avant. */
  .blanc--plein { display:block; width:100%; min-width:0; margin-top:1mm; }
  .nw { white-space:nowrap; }
  /* TOUT REMONTE — 20 septembre 2026, « remonte partout » (Yéman). La zone
     des signatures était plaquée en bas de page (marge haute automatique) et
     laissait un grand vide au milieu. Elle suit maintenant le texte ; le
     blanc, s'il en reste, va en bas, là où il ne se voit pas.
     JAMAIS D'ACCENT GRAVE DANS CES COMMENTAIRES : ils vivent dans un gabarit,
     et un seul accent grave le referme. */
  .zone { margin-top:7mm; }
  .deux { display:grid; grid-template-columns:1fr 1fr; gap:6mm; }
  /* LES CADRES DE SIGNATURE, PLUS PETITS — 20 septembre 2026, « là où sont les
     signatures rends ça plus petit » (Yéman) : la place ainsi gagnée porte
     l'échéancier ET la carte sur la même page. */
  .bloc { border:.6pt solid var(--filet); border-radius:1.5mm; padding:2.8mm 3.8mm; min-height:25mm; display:flex; flex-direction:column; }
  .bloc .ligne { border-bottom:.6pt dotted #6b6559; height:5mm; }
  .bloc .pied { margin-top:auto; padding-top:1.4mm; font-size:7.6pt; color:var(--encre-d); }
  /* L'ÉCHÉANCIER ET LA CARTE CÔTE À CÔTE — 20 septembre 2026, « remets la
     carte d'identité sur la lettre d'engagement » (Yéman) : la page ne les
     porte l'un sous l'autre qu'au prix d'un débordement. */
  .bas { display:flex; align-items:flex-start; gap:5mm; margin:0 0 2.6mm; }
  /* LE TABLEAU NE SE RÉTRÉCIT JAMAIS SOUS SES CHIFFRES (9 décembre 2026) :
     avec min-width:0, il se laissait comprimer, et les colonnes (cellules
     insécables) se chevauchaient : « févr. 2027 » sous « 30 000 », « Bulletin »
     sur « Retenue ». C'est la carte, à côté, qui se serre. */
  .bas .ech { flex:1 0 auto; min-width:max-content; margin:0; }
  .bas .ech table { width:auto; min-width:100%; }
  /* LA COLONNE DE DROITE SE MESURE SUR LA CARTE, PAS SUR SON LIBELLÉ
     (20 septembre 2026) : le titre tenait sur une ligne et élargissait le
     bloc, jusqu'à pousser la colonne « reste dû » hors de la feuille. */
  .bas .identite { flex:0 1 auto; margin:0; max-width:70mm; min-width:0; }
  .bas .identite .carte-photo { max-width:100%; }
  .bas .identite .etq { white-space:normal; line-height:1.35; }
  /* LA CARTE NE MANGE PAS L'ÉCHÉANCIER (20 septembre 2026) : à pleine
     largeur, elle repoussait la colonne « reste dû » du second groupe hors
     de la feuille, qui coupe ce qui dépasse. */
  .feuille--engagement .carte-photo { max-height:50mm; max-width:70mm; }
  .ech { margin:0 0 2.6mm; font-size:8.4pt; color:var(--encre-d); }
  .ech .etq { display:block; margin-bottom:1.2mm; }
  .ech table { width:100%; border-collapse:collapse; }
  .ech td, .ech th { padding:.75mm .6mm; text-align:right; white-space:nowrap; }
  .ech th { font-family:'Jost',sans-serif; font-size:7.6pt; font-weight:500; letter-spacing:.05em; text-transform:uppercase;
            border-bottom:.4pt solid var(--filet); }
  .ech td:first-child, .ech th:first-child, .ech .sep + td, .ech .sep + th { text-align:left; }
  .ech .sep { width:5mm; }
  .ech .creux { text-align:center; color:var(--filet); }
  .mention { font-size:8pt; color:var(--encre-d); margin:0 0 .8mm; line-height:1.35; text-align:left; }
  .cases { display:flex; flex-direction:column; gap:1.6mm; font-size:9pt; }
  .case { display:inline-block; width:3.2mm; height:3.2mm; border:.7pt solid #4a463f; margin-right:1.8mm; vertical-align:-.4mm; }
  .identite { margin-top:3mm; }
  .zone .identite { margin:0 0 4mm; }
  .cartes { display:flex; gap:5mm; }
  .carte-id { width:85.6mm; height:54mm; flex:none; border:.8pt dashed #8b8578; border-radius:3mm; display:flex; align-items:center;
              justify-content:center; text-align:center; font-size:8.2pt; color:var(--encre-d); padding:4mm; line-height:1.4; }
  /* Sur l'engagement, la même carte qu'en page 1 : plus petite, elle laisse
     la place au calendrier des retenues (19 septembre 2026). */
  .carte-photo { display:block; max-width:100%; max-height:68mm; width:auto; height:auto; border:.6pt solid var(--filet); border-radius:2mm; }
  .carte-id b { display:block; font-family:'Cormorant Garamond',Georgia,serif; font-size:12pt; font-weight:400; color:var(--indigo); margin-bottom:1mm; }
  .pied-page { margin-top:3mm; padding-top:2mm; border-top:.4pt solid var(--filet); font-size:7.2pt; color:var(--encre-d); display:flex; justify-content:space-between; gap:6mm; }
  @page { size:A4; margin:0; }
  @media print {
    body { background:#fff; }
    .barre { display:none !important; }
    .feuilles { padding:0; gap:0; display:block; overflow:visible; }
    .feuille { box-shadow:none; break-after:page; page-break-after:always; }
    .feuille:last-child { break-after:auto; page-break-after:auto; }
  }
`,ae=(e,s)=>s?`
  <div class="identite">
    <span class="etq">${e}</span>
    <img class="carte-photo" src="${s.donnees}" alt="Pièce d'identité du membre" />
  </div>`:`
  <div class="identite">
    <span class="etq">${e}</span>
    <div class="cartes">
      <div class="carte-id"><div><b>Recto</b>Coller ou agrafer ici la copie du recto</div></div>
      <div class="carte-id"><div><b>Verso</b>Coller ou agrafer ici la copie du verso</div></div>
    </div>
  </div>`,ie=()=>new URL("/trone/assets/photos/site/mono-indigo.png",window.location.origin).href,Qe=e=>K(e),Ze=e=>Q(e).replace(/<[^>]*>/g,""),et=e=>pe(e);function re(e,s=""){var S,E,L;const t=fe(),a=he(),i=a.split("·")[0].trim()||t,n=ve(),p=T=>`
    <div class="entete">
      <div class="marque">
        ${s?`<img class="picto" src="${v(s)}" alt="" onerror="this.remove()" />`:""}
        <div class="maison">${v(t)}<small>${v(a)} &middot; ${v(n)}</small></div>
      </div>
      <div class="reference">${T}</div>
    </div>`,g=e.plafondPct!=null&&e.plafondPct>0?`<span class="v">${_(e.plafondPct)}</span>`:'<span class="blanc" style="--l:10mm"></span>',m=v(De(e.montantXof)),l=N(e.montantXof),f=K(e.date),x=`
  <article class="feuille">
    ${p("Demande de prêt<br />Pièce 1 sur 2")}
    <div class="coord">
      <div>
        <span class="etq">De</span>
        Nom et prénoms : ${j(e.nom,50)}<br />
        Fonction : ${j(e.fonction,50)}<br />
        Demeurant à ${j(void 0,44)}<br />
        Téléphone ${j(e.telephone,44)}
      </div>
      <div class="a">
        <span class="etq">À</span>
        La Direction ${v(H(t))}<br />${v(i)}<br />${v(n)}
      </div>
    </div>
    <p style="text-align:right">${v(n)}, le <span class="v">${f}</span></p>
    <h2 class="objet"><small>Objet</small>Demande de prêt sans intérêt</h2>
    <p>Madame, Monsieur,</p>
    <p>Employé(e) ${v(H(t))} en qualité de ${j((S=e.fonction)==null?void 0:S.toLowerCase(),30)}
    depuis le ${j(e.depuis?K(e.depuis):void 0,30)}, j'ai l'honneur de solliciter un prêt sans
    intérêt de <span class="v">${m}</span> francs CFA (<span class="v nw">${l}</span> F), pour le motif
    suivant :<br />${(E=e.motif)!=null&&E.trim()?`<span class="v">${v(e.motif.trim())}</span>`:'<span class="blanc blanc--plein"></span>'}</p>
    <p>Je propose de le rembourser par une retenue sur mon salaire de base, qui est aujourd'hui de
    <span class="v nw">${N(e.baseXof)}</span> F : <span class="v">${_(e.partPct)}</span> % de ce salaire, soit
    <span class="v nw">${N(e.mensXof)}</span> F par mois, pendant <span class="v">${e.mois}</span> mois, à compter
    du bulletin ${Q(e.premierMois)}.</p>
    <p>Je joins à cette demande la copie de ma carte d'identité ou de mon CIP, et vous prie d'agréer, Madame, Monsieur,
    l'expression de ma considération respectueuse.</p>
    <div class="zone">
      <!-- LA CARTE AVANT LES SIGNATURES (20 septembre 2026, Yéman) : on la
           regarde en signant, pas après avoir signé. -->
      ${ae(`Copie de la carte d'identité ou du CIP, n° <span class="blanc" style="--l:40mm"></span>`,e.identite)}
      <div class="deux">
        <div class="bloc">
          <span class="etq">Signature</span>
          <div class="pied">Nom et prénoms : ${j(e.nom,48)}</div>
        </div>
        <div class="bloc">
          <span class="etq">Décision de la Maison, réservée à la Direction</span>
          <div class="cases">
            <span><span class="case"></span>Accordé tel que demandé</span>
            <span><span class="case"></span>Accordé ainsi : ………… F, ……… % sur ……… mois</span>
            <span><span class="case"></span>Refusé</span>
          </div>
          <div class="pied">Le ………………… &middot; signature et cachet</div>
        </div>
      </div>
      <div class="pied-page"><span>${v(t)} &middot; demande de prêt sans intérêt</span><span>À conserver au dossier du membre</span></div>
    </div>
  </article>`,F=()=>{var z;const T=(z=e.plan)!=null&&z.length?je(e.plan):"",P=e.identite?ae("Copie de la carte d'identité ou du CIP",e.identite):"";return T&&P?`<div class="bas">${T}${P}</div>`:T||P},$=`
  <article class="feuille feuille--engagement">
    ${p("Engagement de remboursement<br />Pièce 2 sur 2")}
    <h2 class="objet"><small>Lettre d'engagement</small>Reconnaissance de prêt et autorisation de retenue sur salaire</h2>
    <p>Je soussigné(e), ${j(e.nom,56)}, titulaire de la carte d'identité ou du CIP n°
    <span class="blanc" style="--l:30mm"></span>, demeurant à <span class="blanc" style="--l:40mm"></span>,
    employé(e) de ${v(i)}, ${v(t)}, en qualité de <span class="nw">${j((L=e.fonction)==null?void 0:L.toLowerCase(),32)},</span></p>
    <p><b>reconnais avoir reçu</b> ${v(H(t))}, le <span class="v">${f}</span>, la somme de
    <span class="v">${m}</span> francs CFA (<span class="v nw">${l}</span> F), à titre de
    <b>prêt sans intérêt</b>. Je ne devrai à la Maison que cette somme, et rien au-delà.</p>
    <p><b>Je m'engage à la rembourser</b> par des retenues sur mon salaire, dans les conditions suivantes :</p>
    <ol>
      <li><b>La retenue</b> est de <span class="v">${_(e.partPct)}</span> % de mon salaire de base, soit
      <span class="v nw">${N(e.mensXof)}</span> F par mois à ce jour, à compter du bulletin
      ${Q(e.premierMois)}, pendant <span class="v">${e.mois}</span> mois, selon l'échéancier ci-dessous.</li>
      <li><b>Si mon salaire de base change</b>, la même part s'applique au nouveau salaire : le remboursement
      s'en trouve raccourci ou allongé d'autant.</li>
      <li><b>Une retenue ne dépasse jamais</b> ${g} % de mon salaire net du mois, plafond fixé par la
      Maison. Si une retenue est réduite, parce qu'elle atteint ce plafond ou à ma demande acceptée par la
      Maison, la différence est reportée à la fin du prêt.</li>
      <li><b>Si mon contrat prend fin</b> avant le remboursement complet, le solde restant dû sera retenu sur
      les dernières sommes qui me seront versées, dans les limites prévues par la loi. Le reliquat éventuel
      restera dû, et je m'engage à le rembourser selon un échéancier convenu avec la Maison.</li>
    </ol>
    ${F()}
    <p><b>J'autorise ${v(se(t))}</b> à opérer ces retenues sur mes bulletins de paie jusqu'au
    remboursement complet. Chaque bulletin indique la retenue du mois et ce qui reste dû.</p>
    <p>Fait à ${v(n)}, le <span class="v">${f}</span>, en deux exemplaires, dont un m'est remis.</p>
    <div class="zone">
      <div class="deux">
        <div class="bloc">
          <span class="etq">Le membre de l'équipe</span>
          <p class="mention">Écrire à la main : « Lu et approuvé, bon pour la somme de ${m} francs CFA
          (<span class="nw">${l}</span> F). »</p>
          <div class="ligne"></div><div class="ligne"></div>
          <div class="pied">Signature</div>
        </div>
        <div class="bloc">
          <span class="etq">Pour ${v(se(t))}</span>
          <div class="mention">Nom et qualité</div>
          <div class="ligne"></div>
          <div class="pied">Signature et cachet</div>
        </div>
      </div>
      ${e.identite?"":'<p class="mention">La copie de la carte d’identité ou du CIP est jointe à la demande de prêt, pièce 1 sur 2.</p>'}
      <div class="pied-page"><span>${v(t)} &middot; prêt sans intérêt, autorisation de retenue sur salaire</span><span>Un exemplaire au membre, un au dossier</span></div>
    </div>
  </article>`,y=e.plafondPct==null?"le taux du plafond, laissé en blanc à la clause 3, et la clause 4, sur le départ du membre":"la clause 4, sur le départ du membre";return`<!doctype html>
<html lang="fr"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Lettres du prêt · ${v(e.nom)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Jost:wght@400;500&display=swap" rel="stylesheet">
<style>${ze}</style></head>
<body>
  <div class="barre">
    <b>Les lettres du prêt</b>
    <span class="note">À faire relire par votre comptable avant la première signature : ${y}.
    Deux exemplaires de l'engagement : un pour le membre, un pour le dossier.
    <b>Pour en garder un PDF</b> : cliquez ci-contre, puis choisissez « Enregistrer au format PDF »
    comme destination. Le fichier se partage ensuite comme n'importe quel document.</span>
    <button type="button" onclick="window.print()">Imprimer ou enregistrer en PDF</button>
  </div>
  <div class="feuilles">${x}${$}</div>
</body></html>`}function tt(e,s){const t=window.open("","_blank");if(!t)return!1;const a=i=>{t.document.open(),t.document.write(i),t.document.close()};return s?(a('<!doctype html><meta charset="utf-8"><title>Lettres du prêt</title><p style="font-family:system-ui,sans-serif;margin:40px;color:#1E2150">Préparation des lettres, avec la pièce d’identité…</p>'),s.catch(()=>null).then(i=>{t.closed||a(re({...e,identite:i??void 0},ie()))}),!0):(a(re(e,ie())),!0)}const oe=e=>Math.round((e??0)*100),le=e=>(e??"").trim()||"Prêt",de=(e,s)=>Math.round(e.amountXof)===Math.round(s.amountXof)&&e.date.slice(0,10)===s.date.slice(0,10)&&le(e.motif)===le(s.motif)&&(e.personneId??"")===(s.personneId??"")&&!!e.retenue==!!s.retenue&&(!e.retenue||!s.retenue||oe(e.retenue.partPct)===oe(s.retenue.partPct)&&e.retenue.premierMois===s.retenue.premierMois);function nt(e,s,t){return!e||t.trop||!(t.baseXof>0)||!(t.mensXof>0)||!(s.amountXof>0)?!1:de(e,s)}function st(e,s){return e!=null&&e.signatureDesLettres&&de(e,s)?e.signatureDesLettres:void 0}const q=e=>Math.round(e).toLocaleString("fr-FR").replace(/\s/g," "),V=e=>e.toLocaleString("fr-FR",{maximumFractionDigits:1});function Ae(e){var i,n;const s=e.montantEnLettres,t=q(e.montantXof),a=e.plafondPct!=null&&e.plafondPct>0?`${V(e.plafondPct)}`:"…………";return{demande:["Madame, Monsieur,",`Employé(e) ${e.deLaMaison} en qualité de ${((i=e.fonction)==null?void 0:i.toLowerCase())||"…………"} depuis le ${e.depuisDit||"…………"}, j'ai l'honneur de solliciter un prêt sans intérêt de ${s} francs CFA (${t} F), pour le motif suivant :`,`Je propose de le rembourser par une retenue sur mon salaire de base, qui est aujourd'hui de ${q(e.baseXof)} F : ${V(e.partPct)} % de ce salaire, soit ${q(e.mensXof)} F par mois, pendant ${e.mois} mois, à compter du bulletin ${e.premierMoisDit}.`,"Je joins à cette demande la copie de ma carte d'identité ou de mon CIP, et vous prie d'agréer, Madame, Monsieur, l'expression de ma considération respectueuse."],engagement:[`Je soussigné(e), ${e.nom}, titulaire de la carte d'identité ou du CIP n° …………, demeurant à …………, employé(e) de ${e.societe}, ${e.maison}, en qualité de ${((n=e.fonction)==null?void 0:n.toLowerCase())||"…………"},`,`reconnais avoir reçu ${e.deLaMaison}, le ${e.dateDite}, la somme de ${s} francs CFA (${t} F), à titre de prêt sans intérêt. Je ne devrai à la Maison que cette somme, et rien au-delà.`,"Je m’engage à la rembourser par des retenues sur mon salaire, dans les conditions suivantes :",`J'autorise ${e.avecArticle} à opérer ces retenues sur mes bulletins de paie jusqu'au remboursement complet. Chaque bulletin indique la retenue du mois et ce qui reste dû.`,`Fait à ${e.ville}, le ${e.dateDite}, en deux exemplaires, dont un m'est remis.`],clauses:[`La retenue est de ${V(e.partPct)} % de mon salaire de base, soit ${q(e.mensXof)} F par mois à ce jour, à compter du bulletin ${e.premierMoisDit}, pendant ${e.mois} mois, selon l'échéancier ci-dessous.`,"Si mon salaire de base change, la même part s'applique au nouveau salaire : le remboursement s'en trouve raccourci ou allongé d'autant.",`Une retenue ne dépasse jamais ${a} % de mon salaire net du mois, plafond fixé par la Maison. Si une retenue est réduite, parce qu'elle atteint ce plafond ou à ma demande acceptée par la Maison, la différence est reportée à la fin du prêt.`,"Si mon contrat prend fin avant le remboursement complet, le solde restant dû sera retenu sur les dernières sommes qui me seront versées, dans les limites prévues par la loi. Le reliquat éventuel restera dû, et je m'engage à le rembourser selon un échéancier convenu avec la Maison."]}}const ge=(e,s)=>`Lu et approuvé, bon pour la somme de ${e} francs CFA (${q(s)} F).`,Me="lettres-du-pret-2026-09-20",qe=e=>e.length<=14?[...e]:[...e.slice(0,11),null,...e.slice(-2)],D=210,Re=297,r=16,k=D-r*2;function ce(e,s,t,a){let i=20;if(t)try{e.addImage(t,"PNG",r,i-9,13,13,void 0,"FAST")}catch{}const n=t?r+16:r;e.setFont("times","normal"),e.setFontSize(16),e.setTextColor(d.INDIGO),e.text(h(s.maison),n,i),e.setFont("helvetica","normal"),e.setFontSize(7),e.setTextColor(d.SOFT),e.text(h(`${s.raison} · ${s.ville}`.toUpperCase()),n,i+4);let p=i-3;for(const g of a)e.text(h(g.toUpperCase()),D-r,p,{align:"right"}),p+=3.6;return i+=7,e.setDrawColor(d.INDIGO),e.setLineWidth(.2),e.line(r,i,D-r,i),i+6}function M(e,s,t,a){const i=(a==null?void 0:a.taille)??9.4,n=(a==null?void 0:a.creux)??0;e.setFont("helvetica","normal"),e.setFontSize(i),e.setTextColor(d.INK);const p=e.splitTextToSize(h(s),k-n);for(const g of p)e.text(g,r+n,t),t+=i*.48;return t+1.8}function me(e,s,t){const a=Re-12;e.setDrawColor(d.FILET),e.setLineWidth(.15),e.line(r,a-3.5,D-r,a-3.5),e.setFont("helvetica","normal"),e.setFontSize(6.8),e.setTextColor(d.SOFT),e.text(h(s),r,a),e.text(h(t),D-r,a,{align:"right"})}function X(e,s,t,a,i,n){e.setDrawColor(d.FILET),e.setLineWidth(.15),e.roundedRect(s,t,a,i,1,1),e.setFont("helvetica","normal"),e.setFontSize(6.6),e.setTextColor(d.SOFT),e.text(h(n.toUpperCase()),s+3,t+4.5)}function Ne(e,s,t,a){var p;if(e.setFont("helvetica","normal"),e.setFontSize(6.6),e.setTextColor(d.SOFT),e.text(h("COPIE DE LA CARTE D'IDENTITÉ OU DU CIP"),r,t),t+=2.5,(p=s.identite)!=null&&p.donnees){const g=s.identite.ratio>0?s.identite.ratio:1.58;let m=a.hauteur,l=m*g;const f=a.largeur??k;l>f&&(l=f,m=l/g);try{e.addImage(s.identite.donnees,"JPEG",r,t,l,m,void 0,"FAST")}catch{}return e.setDrawColor(d.FILET),e.rect(r,t,l,m),t+m+4}const i=Math.min(a.hauteur,54),n=i*(85.6/54);return e.setDrawColor(d.FILET),e.setLineDashPattern([1,1],0),e.rect(r,t,n,i),e.rect(r+n+5,t,n,i),e.setLineDashPattern([],0),e.setFontSize(7),e.text("Recto",r+n/2,t+i/2,{align:"center"}),e.text("Verso",r+n+5+n/2,t+i/2,{align:"center"}),t+i+4}function Ie(e,s,t,a){const i=s.plan??[];if(i.length===0)return t;const n=qe(i),p=Math.ceil(n.length/2),g=[n.slice(0,p),n.slice(p)];e.setFont("helvetica","normal"),e.setFontSize(6.6),e.setTextColor(d.SOFT),e.text(h(`L'ÉCHÉANCIER DES RETENUES · ${i.length} BULLETIN${i.length>1?"S":""} · EN FRANCS`),r,t),t+=3.4;const m=(a-5)/2,l=x=>[x+Math.min(Math.max(m*.55,28),32),x+m*.62,x+m];e.setFontSize(6.4),g.forEach((x,F)=>{if(x.length===0)return;const $=r+F*(m+5),[y,,S]=l($);e.setTextColor(d.SOFT),e.text("BULLETIN",$,t),e.text("RETENUE",y,t,{align:"right"}),e.text(h("RESTE DÛ"),S,t,{align:"right"}),e.setDrawColor(d.FILET),e.setLineWidth(.12),e.line($,t+1.2,$+m,t+1.2)}),t+=4.6;const f=3.9;return e.setFontSize(7.2),g.forEach((x,F)=>{const $=r+F*(m+5),[y,,S]=l($);let E=t;for(const L of x)L===null?(e.setTextColor(d.FILET),e.text("…",$+m/2,E,{align:"center"})):(e.setTextColor(d.SOFT),e.text(h(s.moisCourt(L.mois)),$,E),e.setTextColor(d.INDIGO),e.text(h(q(L.retenueXof)),y,E,{align:"right"}),e.setTextColor(d.SOFT),e.text(h(L.resteApresXof>0?q(L.resteApresXof):"soldé"),S,E,{align:"right"})),E+=f}),t+p*f+2}function ue(e,s,t,a,i,n){let p=i,g=p/3;g>n&&(g=n,p=g*3);try{e.addImage(s,"PNG",t+(i-p)/2,a+(n-g)/2,p,g,void 0,"FAST")}catch{}}async function at(e){var L,T,P,z,U;const{jsPDF:s}=await Le(async()=>{const{jsPDF:o}=await import("./jspdf.es.min-DcksOw48.js").then(c=>c.j);return{jsPDF:o}},__vite__mapDeps([0,1])),t=new s({unit:"mm",format:"a4"});Fe(t);const a=await ye(),i=Ae(e);let n=ce(t,e,a,["Demande de prêt","Pièce 1 sur 2"]);t.setFont("helvetica","normal"),t.setFontSize(6.6),t.setTextColor(d.SOFT),t.text("DE",r,n),t.text("À",D-r,n,{align:"right"}),n+=4,t.setFontSize(8.6),t.setTextColor(d.INK);const p=[`Nom et prénoms : ${e.nom}`,`Fonction : ${e.fonction||"…………"}`,"Demeurant à …………………………",`Téléphone ${e.telephone||"…………"}`],g=[`La Direction ${e.deLaMaison}`,e.societe,e.ville];p.forEach((o,c)=>t.text(h(o),r,n+c*4.4)),g.forEach((o,c)=>t.text(h(o),D-r,n+c*4.4,{align:"right"})),n+=Math.max(p.length,g.length)*4.4+3,t.text(h(`${e.ville}, le ${e.dateDite}`),D-r,n,{align:"right"}),n+=7,t.setFontSize(6.6),t.setTextColor(d.COPPER),t.text("OBJET",r,n),n+=4.5,t.setFont("times","normal"),t.setFontSize(14),t.setTextColor(d.INDIGO),t.text(h("Demande de prêt sans intérêt"),r,n),n+=7;for(const[o,c]of i.demande.entries())if(n=M(t,c,n),o===1){if(t.setTextColor(d.INDIGO),t.setFontSize(9.4),(L=e.motif)!=null&&L.trim())for(const b of t.splitTextToSize(h(e.motif.trim()),k))t.text(b,r,n),n+=4.5;else t.setDrawColor(d.SOFT),t.setLineDashPattern([.4,.8],0),t.line(r,n,D-r,n),t.setLineDashPattern([],0),n+=4;n+=2}n=Ne(t,e,n+2,{hauteur:54});const m=26,l=(k-6)/2;X(t,r,n,l,m,"Signature"),(T=e.signature)!=null&&T.trace&&ue(t,e.signature.trace,r+4,n+6,l-8,m-12),t.setFont("helvetica","normal"),t.setFontSize(7),t.setTextColor(d.SOFT),t.text(h(`Nom et prénoms : ${e.nom}`),r+3,n+m-3.5),X(t,r+l+6,n,l,m,"Décision de la Maison, réservée à la Direction");const f=r+l+9;t.setFontSize(7.4),t.setTextColor(d.INK),["Accordé tel que demandé","Accordé ainsi : ………… F, ……… % sur ……… mois","Refusé"].forEach((o,c)=>{const b=n+9+c*5;t.setDrawColor(d.SOFT),t.rect(f,b-2.4,2.6,2.6),t.text(h(o),f+4,b)}),me(t,`${e.maison} · demande de prêt sans intérêt`,"À conserver au dossier du membre"),t.addPage(),n=ce(t,e,a,["Engagement de remboursement","Pièce 2 sur 2"]),t.setFont("helvetica","normal"),t.setFontSize(6.6),t.setTextColor(d.COPPER),t.text("LETTRE D'ENGAGEMENT",r,n),n+=4.5,t.setFont("times","normal"),t.setFontSize(14),t.setTextColor(d.INDIGO),t.text(h("Reconnaissance de prêt et autorisation de retenue sur salaire"),r,n),n+=7,n=M(t,i.engagement[0],n),n=M(t,i.engagement[1],n),n=M(t,i.engagement[2],n),i.clauses.forEach((o,c)=>{t.setFont("helvetica","normal"),t.setFontSize(9.4),t.setTextColor(d.INDIGO),t.text(`${c+1}.`,r,n),n=M(t,o,n,{creux:6})}),n+=1;const x=(P=e.identite)!=null&&P.donnees?64:0,F=k-(x?x+6:0),$=n,y=Ie(t,e,$,F);let S=$;if(x){const o=e.identite.ratio>0?e.identite.ratio:1.58;let c=x,b=c/o;b>44&&(b=44,c=b*o);const I=D-r-c;t.setFont("helvetica","normal"),t.setFontSize(6.6),t.setTextColor(d.SOFT),t.text(h("COPIE DE LA CARTE D'IDENTITÉ OU DU CIP"),I,$,{maxWidth:c});const A=$+5.5;try{t.addImage(e.identite.donnees,"JPEG",I,A,c,b,void 0,"FAST")}catch{}t.setDrawColor(d.FILET),t.rect(I,A,c,b),S=A+b+4}n=Math.max(y,S)+2,n=M(t,i.engagement[3],n),n=M(t,i.engagement[4],n),n+=2;const E=30;if(X(t,r,n,l,E,"Le membre de l'équipe"),t.setFont("helvetica","normal"),t.setFontSize(7),t.setTextColor(d.SOFT),(z=e.signature)!=null&&z.trace){if(e.signature.mention)try{t.addImage(e.signature.mention,"PNG",r+3,n+6,l-6,(l-6)/4,void 0,"FAST")}catch{}ue(t,e.signature.trace,r+4,n+13,l-8,12),t.setFontSize(6.6),t.text(h(`Signé à l'écran le ${e.signature.jourDit} par ${e.signature.signePar}`),r+3,n+E-3.5)}else t.splitTextToSize(h(`Écrire à la main : « ${ge(e.montantEnLettres,e.montantXof)} »`),l-6).forEach((c,b)=>t.text(c,r+3,n+8+b*3.4)),t.text("Signature",r+3,n+E-3.5);return X(t,r+l+6,n,l,E,`Pour ${e.avecArticle}`),t.setFontSize(7),t.setTextColor(d.SOFT),t.text("Nom et qualité",r+l+9,n+9),t.setDrawColor(d.FILET),t.line(r+l+9,n+15,r+l+3+l-3,n+15),t.text("Signature et cachet",r+l+9,n+E-3.5),(U=e.signature)!=null&&U.trace&&await Te(t,r+l*2-20,n+E-26,22,{nom:e.maison,ville:e.ville}),me(t,`${e.maison} · prêt sans intérêt, autorisation de retenue sur salaire`,"Un exemplaire au membre, un au dossier"),t.output("blob")}function Oe({sur:e,onFerme:s,onSigne:t}){const[a,i]=w.useState(""),[n,p]=w.useState(""),[g,m]=w.useState(e.nom),[l,f]=w.useState(!1),x=ge(e.montantEnLettres,e.montantXof),F=async()=>{if(!n){C("Faites-lui signer : la signature manque.");return}if(!g.trim()){C("Écrivez le nom de la personne qui signe.");return}f(!0);try{await t({mention:a||void 0,trace:n,signePar:g.trim()})}finally{f(!1)}};return u.jsx(be,{title:"Faire signer les lettres.",onClose:s,width:560,children:u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[u.jsxs("div",{style:{border:"1px solid var(--hairline)",borderRadius:3,padding:"11px 13px",fontSize:13,lineHeight:1.6},children:[u.jsx("b",{style:{fontWeight:500},children:e.nom})," reconnaît avoir reçu"," ",u.jsx("b",{style:{fontWeight:500},children:te(e.montantXof,e.devise)})," à titre de prêt sans intérêt, remboursé par une retenue de ",u.jsx("b",{style:{fontWeight:500},children:te(e.mensXof,e.devise)})," par bulletin, soit ",e.partPct.toLocaleString("fr-FR",{maximumFractionDigits:1})," % du salaire de base, pendant ",u.jsxs("b",{style:{fontWeight:500},children:[e.mois," mois"]}),"."]}),u.jsxs(J,{label:"La mention, de sa main",children:[u.jsxs("div",{className:"mnd-muted",style:{fontSize:12,lineHeight:1.5,marginBottom:8},children:["À recopier au doigt, mot pour mot : ",u.jsxs("b",{style:{color:"var(--color-indigo)"},children:["« ",x," »"]})]}),u.jsx(ne,{onChange:i,invite:"Passez-lui l’écran, il recopie la mention."})]}),u.jsx(J,{label:"Sa signature",children:u.jsx(ne,{onChange:p,invite:"Puis il signe au doigt."})}),u.jsx(J,{label:"Nom du signataire, tel qu’il figurera sous la signature",children:u.jsx(xe,{value:g,onChange:$=>m($.target.value)})}),!a&&u.jsx("div",{className:"mnd-muted",style:{fontSize:11.5,lineHeight:1.55},children:"Sans la mention écrite de sa main, une reconnaissance de dette se conteste plus facilement. La Maison peut signer quand même, en connaissance de cause."}),u.jsxs("div",{style:{display:"flex",gap:10,marginTop:2},children:[u.jsx(R,{variant:"ghost",onClick:s,children:"Annuler"}),u.jsx(R,{variant:"copper",style:{flex:1},disabled:l||!n,onClick:()=>void F(),children:l?"Un instant…":"Enregistrer la signature et ranger le PDF"})]})]})})}const ke={display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",border:"1px solid var(--hairline)",borderRadius:3,padding:"9px 12px",fontSize:13};function it({staffId:e,pretId:s,estDirection:t,fabriqueLePdf:a,jour:i,aSigner:n,onSignee:p}){const[g,m]=w.useState("lecture"),[l,f]=w.useState(!1),[x,F]=w.useState(null),[$,y]=w.useState(!1),S=w.useCallback(async()=>{if(!e)return;const o=await Z(e);m(o===null?null:s?o.filter(c=>c.pretId===s):o)},[e,s]);w.useEffect(()=>{if(!t||!e){m([]);return}let o=!0;return m("lecture"),Z(e).then(c=>{o&&m(c===null?null:s?c.filter(b=>b.pretId===s):c)}),()=>{o=!1}},[e,s,t]);const E=Array.isArray(g)?g:[],L=async()=>{if(!(!e||!s||!a)){f(!0);try{const o=await a(),c=E.filter(A=>A.etat==="vierge").map(A=>A.chemin),b=`lettres-du-pret-${(i??"").slice(0,10)||"du-jour"}.pdf`;if(!await W(e,s,"vierge",o,b)){C("Les lettres n’ont pas pu être rangées.");return}c.length>0&&await ee(c),await S(),C("Les lettres sont rangées au dossier du membre.")}catch(o){console.warn("[mnd-prets] PDF des lettres :",o),C("Le PDF n’a pas pu être fabriqué.")}finally{f(!1)}}},T=async o=>{if(!(!e||!s||!a||!n)){f(!0);try{const c=await a({...o,jourDit:n.jourDit}),b=`lettres-signees-${(i??"").slice(0,10)||"du-jour"}.pdf`;if(!await W(e,s,"signee",c,b)){C("Les lettres signées n’ont pas pu être rangées.");return}y(!1),await S(),p==null||p({at:(i??"").slice(0,10),signePar:o.signePar,version:Me}),C("Lettres signées et rangées au dossier. Elles ne se remplacent pas.")}catch(c){console.warn("[mnd-prets] signature des lettres :",c),C("La signature n’a pas pu être enregistrée.")}finally{f(!1)}}},P=async o=>{if(!e||!s)return;f(!0);const c=await W(e,s,"signee",o,o.name);if(f(!1),!c){C("La copie signée n’a pas pu être déposée.");return}await S(),C("Copie signée déposée. Elle ne se remplace pas.")},z=async o=>{const c=await $e(o.chemin);if(!c){C("Le lien n’a pas pu être demandé. Vos droits ne le permettent peut-être pas.");return}try{await navigator.clipboard.writeText(c),C("Lien copié. Il vaut une heure, puis il ne s’ouvre plus.")}catch{if(await we({quoi:"Le presse-papier a refusé",titre:"Copiez ce lien à la main.",dit:"Votre navigateur n’a pas laissé la Maison écrire dans le presse-papier. Le lien est prêt et sélectionné.",suite:"Il vaut une heure, puis il ne s’ouvre plus.",etiquette:"À recopier",valeur:c,accepter:"Copier",refuser:"Fermer",facultatif:!0})===null)return;navigator.clipboard.writeText(c).then(()=>C("Lien copié. Il vaut une heure.")).catch(()=>C("Le presse-papier refuse toujours : sélectionnez le lien et copiez-le."))}},U=async o=>{if(x!==o.chemin){F(o.chemin);return}F(null),f(!0);const c=await ee([o.chemin]);if(f(!1),!c){C("La lettre n’a pas pu être effacée du coffre.");return}await S(),C("Lettre effacée du coffre.")};return t?u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[$&&n&&u.jsx(Oe,{sur:n,onFerme:()=>y(!1),onSigne:o=>T(o)}),a&&u.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[u.jsx(R,{variant:"copper",size:"sm",disabled:!e||!s||l,onClick:()=>void L(),children:l?"Un instant…":"Ranger au dossier · PDF"}),n&&u.jsx(R,{variant:"indigo",size:"sm",disabled:!e||!s||l,onClick:()=>y(!0),children:"Faire signer à l’écran"}),u.jsx(Ce,{libelle:"Déposer la copie signée",disabled:!e||!s||l,onFichier:o=>void P(o)}),!s&&u.jsx("span",{className:"mnd-muted",style:{fontSize:11.5},children:"Enregistrez d’abord le prêt."})]}),g==="lecture"?u.jsx("div",{className:"mnd-muted",style:{fontSize:12.5},children:"Lecture du coffre…"}):g===null?u.jsx("div",{className:"mnd-muted",style:{fontSize:12.5},children:"Le coffre n’a pas répondu. Rouvrez l’écran dans un instant."}):E.length===0?u.jsx("div",{className:"mnd-muted",style:{fontSize:12.5},children:"Aucune lettre rangée."}):E.map(o=>u.jsxs("div",{style:ke,children:[u.jsxs("span",{style:{minWidth:0,overflowWrap:"anywhere"},children:[u.jsx("b",{style:{fontWeight:500},children:o.etat==="signee"?"Copie signée":"Lettres à signer"}),u.jsxs("span",{className:"mnd-muted",style:{display:"block",fontSize:11},children:[o.nom,o.deposeLe?` · rangée le ${Ee(o.deposeLe)}`:""]})]}),u.jsxs("span",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[u.jsx(R,{variant:"ghost",size:"sm",onClick:()=>void Se(o.chemin),children:"Ouvrir"}),u.jsx(R,{variant:"ghost",size:"sm",onClick:()=>void z(o),children:"Partager"}),u.jsx("button",{type:"button",className:"tre-link-btn",disabled:l,onClick:()=>void U(o),children:x===o.chemin?"Confirmer l’effacement":"Effacer"})]})]},o.chemin))]}):u.jsx("div",{className:"mnd-muted",style:{fontSize:12.5},children:"Les lettres du prêt sont réservées à la direction."})}export{it as L,se as a,H as b,Ze as d,Qe as j,at as l,et as m,De as n,tt as o,nt as p,st as s};
