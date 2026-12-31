import{L as e}from"./digital-race-C7FjjJD-.js";import{W as t,z as n}from"./index-COeXm2aM.js";import{l as r,t as i}from"./analytics-DvKocAdH.js";var a=/^data:image\/(png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/,o=2097152,s={dtsw:`20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1`,f1:`25,18,15,12,10,8,6,4,2,1`,step5_60:`60,55,50,45,40,35,30,25,20,15,10,5`,hanse_gt:`60,55,51,49,48,47,46,45,44,43,42,41,40,39,38,37,36,35,34,33`},c=s.dtsw;function l(e){return!e||typeof e==`string`&&a.test(e.trim())}function u(e){let t=typeof e==`string`?e.split(/[\s,;]+/).filter(Boolean).map(Number).filter(e=>Number.isFinite(e)&&e>=0):[];return t.length>0?t:c.split(`,`).map(Number)}function d(e){return e>=9?3:e>=5?2:+(e>=3)}function f(e){return e.dropMode===`fixed`?e.dropsApplied===!0:e.dropMode===`auto`&&e.dropsApplied!==!1}function p(e,t,n,r=!0){return!r||e<=1||t===`none`?0:t===`auto`?d(e):Math.max(0,Math.min(e-1,Math.floor(Number(n)||0)))}function m(e,t){let n=e||``,r=t||``;return!n&&!r?0:n?r?n.localeCompare(r):-1:1}function h(e){let t=new Set;for(let n of e)typeof n.scheduledRaceId==`string`&&n.scheduledRaceId.length>0&&t.add(n.scheduledRaceId);return t}function g(e){let t=Array.isArray(e.scheduledRaces)?e.scheduledRaces:[],n=h(e.entries||[]);return t.filter(e=>!n.has(e.id)).sort((e,t)=>m(e.date,t.date))}function _(e,t=`Fahrer {n}`){let n=Array.isArray(e.entries)?e.entries:[],r=Array.isArray(e.scheduledRaces)?e.scheduledRaces:[],i=u(e.pointsScheme),a=[...n].sort((e,t)=>m(e.date,t.date)),o=new Map(r.map(e=>[e.id,e])),s=h(a),c=[...a.map(e=>({key:e.id,date:e.date,trackName:e.trackName||`-`,label:e.label,entry:e,scheduledRace:e.scheduledRaceId?o.get(e.scheduledRaceId):void 0})),...r.filter(e=>!s.has(e.id)).map(e=>({key:`sched_${e.id}`,date:e.date,trackName:e.trackName||`-`,label:e.label,scheduledRace:e}))].sort((e,t)=>m(e.date,t.date));if(a.length===0)return{standings:[],dropCount:0,sortedEntries:a,columns:c,pointsArray:i};let l=p(a.length,e.dropMode,e.dropCount,f(e)),d=Number(e.bonusPole)||0,g=Number(e.bonusFastest)||0,_=Math.max(0,Number(e.startPointsPerRace)||0),v=new Map,y=new Map,b=new Map;for(let e of a)if(Array.isArray(e.results))for(let n of e.results){let r=(n.driverName||``).trim()||t.replace(`{n}`,String(n.driverId??n.pos)),a=r.toLowerCase(),o;typeof n.driverId==`number`&&v.has(n.driverId)?o=v.get(n.driverId):y.has(a)&&(o=y.get(a)),o||(o=typeof n.driverId==`number`?`id:${n.driverId}`:`name:${a}`,b.set(o,{driverId:n.driverId,name:r,scores:[]})),typeof n.driverId==`number`&&v.set(n.driverId,o),y.set(a,o);let s=b.get(o);s.name=r,typeof n.driverId==`number`&&s.driverId===void 0&&(s.driverId=n.driverId);let c=typeof n.bonus==`string`?n.bonus:``,l=0;if(n.manualPoints!==void 0&&n.manualPoints!==null&&Number.isFinite(n.manualPoints))l=Number(n.manualPoints);else{let e=Math.floor(Number(n.pos)||0);e>0&&e<=i.length&&(l=i[e-1]??0),c.includes(`Q`)&&(l+=d),c.includes(`R`)&&(l+=g)}let u=n.laps!==void 0&&n.laps!==null&&Number.isFinite(Number(n.laps))&&Number(n.laps)>=0?Number(n.laps):null;s.scores.push({entryId:e.id,date:e.date||``,pos:n.pos,points:l,bonusStr:c,laps:u,isDropped:!1})}let x=Math.max(0,a.length-l),S=[];for(let[e,t]of b.entries()){let n=t.scores.map(e=>({...e})),r=-1/0,i=``;for(let e of n)(e.points>r||e.points===r&&e.date&&(!i||e.date<i))&&(r=e.points,i=e.date);Number.isFinite(r)||(r=0),n.sort((e,t)=>e.points-t.points);let a=n.length,o=l>0&&a>x?Math.min(a-x,l):0;for(let e=0;e<o;e++)n[e].isDropped=!0;let s=n.reduce((e,t)=>t.isDropped?e:e+t.points,0),c=a*_,u=Math.max(0,a-o),d=s+c,f={};for(let e of n)f[e.entryId]=e;S.push({key:e,driverId:t.driverId,name:t.name,totalPoints:d,startPoints:c,countedRaces:u,bestSinglePoints:r,bestSingleDate:i,racesDriven:a,resultsByEntry:f})}return S.sort((e,t)=>t.totalPoints===e.totalPoints?t.bestSinglePoints===e.bestSinglePoints?e.bestSingleDate===t.bestSingleDate?e.name.localeCompare(t.name):e.bestSingleDate?t.bestSingleDate?e.bestSingleDate.localeCompare(t.bestSingleDate):-1:1:t.bestSinglePoints-e.bestSinglePoints:t.totalPoints-e.totalPoints),{standings:S,dropCount:l,sortedEntries:a,columns:c,pointsArray:i}}function v({race:e,heats:a,heatResults:o,track:s,drivers:c=[],cars:l=[],teams:u=[],driverFallbackTemplate:d=`Fahrer {n}`}){let f={};if(e.configJson)try{f=JSON.parse(e.configJson)}catch{f={}}let p=!!f.teamMode,{nameById:m,carNameById:h}=n(c,l,u,p);if(e.participantsJson)try{let t=JSON.parse(e.participantsJson);for(let e of t)typeof e.driverId==`number`&&!m.has(e.driverId)&&e.name&&m.set(e.driverId,e.name),typeof e.driverId==`number`&&!h.has(e.driverId)&&e.carName&&h.set(e.driverId,e.carName)}catch{}let g=e=>d.replace(`{n}`,String(e)),_=i(a,o,m,h,s,void 0,g),v=null,y=a.filter(e=>e.isQuali);if(y.length>0){let e=new Set(y.map(e=>e.heatNo)),n=o.filter(t=>e.has(t.heatNo));if(n.length>0){let e=n.map(e=>({driverId:e.driverId,driverName:m.get(e.driverId)||d.replace(`{n}`,String(e.driverId)),bestLap:e.bestLap,bestLapNo:e.bestLapNo,totalLaps:e.laps,totalTime:e.time,lane:e.lane,completed:!0})),r=t(e);r.length>0&&r[0].bestLap>0&&(v=r[0].driverId)}}let b=a.filter(e=>!e.isQuali),x=new Set(b.map(e=>e.heatNo)),S=o.filter(e=>x.has(e.heatNo)),C=r(b,S,m,h,g),w=C&&C.lapTime>0?C.driverId:null,T=_.map(e=>{let t=``;return v!==null&&e.driverId===v&&(t+=`Q`),w!==null&&e.driverId===w&&(t+=`R`),{pos:e.rank,driverId:e.driverId,driverName:e.driverName,bonus:t||void 0,laps:e.totalLaps>0?Number(e.totalLaps.toFixed(2)):void 0}});return{id:e.id===void 0?`race_${Date.now()}`:`race_${e.id}`,raceId:e.id,date:e.date||new Date().toISOString().split(`T`)[0],trackName:s?.name||`-`,label:e.name,results:T}}async function y(t,n){let r=await e.championships.get(t);if(!r)return!1;let i=Array.isArray(r.entries)?[...r.entries]:[],a=Array.isArray(r.scheduledRaces)?r.scheduledRaces:[],o=n.scheduledRaceId?a.find(e=>e.id===n.scheduledRaceId):void 0,s=o?{...n,date:n.date||o.date,trackName:n.trackName&&n.trackName!==`-`?n.trackName:o.trackName||`-`,label:n.label||o.label}:n,c=i.findIndex(e=>s.raceId!==void 0&&e.raceId===s.raceId||s.scheduledRaceId!==void 0&&e.scheduledRaceId===s.scheduledRaceId||e.id===s.id);return c>=0?i[c]={...i[c],...s}:i.push(s),await e.championships.put({...r,entries:i}),!0}function b(e,t=`de`){if(e==null||!Number.isFinite(e))return`-`;let n=e.toFixed(2);return t===`en`?n:n.replace(`.`,`,`)}function x(e){if(!e)return`--.--`;let t=e.split(`-`);return t.length===3?`${t[2]}.${t[1]}.`:e}function S(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function C(e,t,n,r=`de`){let i=r===`en`,{standings:a,dropCount:o,columns:s}=_(e,i?`Driver {n}`:`Fahrer {n}`),c=o>0?i?`Drop scores: ${o} (${e.dropMode===`auto`?`Auto`:`Fixed`})`:`Streicher: ${o} (${e.dropMode===`auto`?`Auto`:`Fest`})`:i?`All races count`:`Alles zählt`,l=[];t&&(l.push(`${i?`Series`:`Serie`}: ${t.name}`),n&&l.push(`${i?`Track`:`Bahn`}: ${n}`),t.voltage&&l.push(`${i?`Voltage`:`Spannung`}: ${t.voltage} V`));let u=Math.max(0,Number(e.startPointsPerRace)||0)>0,d=!!e.showLaps,f=s.map(e=>{let t=S(x(e.date)),n=S((e.trackName||`-`).slice(0,10));return d?`<th class="race-col"><div class="date">${t}</div><div class="track">${n}</div></th><th class="laps-col"><div class="date">${i?`Laps`:`Rd.`}</div><div class="track">&nbsp;</div></th>`:`<th class="race-col"><div class="date">${t}</div><div class="track">${n}</div></th>`}).join(``),p=a.map((e,t)=>{let n=s.map(t=>{let n=t.entry?e.resultsByEntry[t.entry.id]:void 0;if(!n)return d?`<td class="cell muted">-</td><td class="laps muted">-</td>`:`<td class="cell muted">-</td>`;let i=`cell`;n.isDropped?i+=` dropped`:n.pos===1?i+=` pos1`:n.pos===2?i+=` pos2`:n.pos===3&&(i+=` pos3`);let a=n.bonusStr?`<sup class="bonus">${S(n.bonusStr)}</sup>`:``,o=`<td class="${i}">${n.points}${a}</td>`;return d?`${o}<td class="laps">${S(b(n.laps,r))}</td>`:o}).join(``);return`<tr>
        <td class="pos">${t+1}</td>
        <td class="driver">${S(e.name)}</td>
        <td class="pts">${e.totalPoints}</td>
        <td class="cnt">${e.countedRaces}</td>
        ${u?`<td class="start-pts">${e.startPoints}</td>`:``}
        ${n}
      </tr>`}).join(``);return`<!DOCTYPE html>
<html lang="${r}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${S(e.name)} – ${i?`Championship Standings`:`Meisterschaftstabelle`}</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 24px; }
  .wrap { max-width: 1120px; margin: 0 auto; }
  header { border-bottom: 1px solid #334155; padding-bottom: 12px; margin-bottom: 18px; }
  h1 { margin: 0 0 4px 0; font-size: 24px; }
  .meta { color: #cbd5e1; font-size: 13px; display: flex; flex-wrap: wrap; gap: 14px; }
  .table-wrap { overflow-x: auto; border: 1px solid #334155; border-radius: 10px; background: #1e293b; }
  table { border-collapse: collapse; width: max-content; min-width: 100%; font-size: 13px; }
  th, td { border: 1px solid #334155; padding: 6px 8px; white-space: nowrap; }
  thead th { background: #0f172a; color: #e2e8f0; font-weight: 700; text-transform: uppercase; font-size: 11px; }
  .pos { text-align: center; font-weight: 700; width: 38px; }
  .driver { font-weight: 700; min-width: 140px; }
  .pts { text-align: center; font-weight: 800; color: #60a5fa; font-size: 15px; width: 52px; }
  .cnt, .start-pts { text-align: center; font-weight: 700; color: #cbd5e1; width: 44px; }
  .race-col { text-align: center; width: 64px; min-width: 64px; }
  .laps-col, .laps { text-align: center; font-size: 11px; color: #94a3b8; width: 58px; min-width: 58px; }
  .race-col .track { font-size: 10px; font-weight: 500; color: #94a3b8; text-transform: none; }
  .cell { text-align: center; font-weight: 700; }
  .muted { color: #94a3b8; font-weight: 400; }
  .pos1 { color: #fcd34d; }
  .pos2 { color: #f1f5f9; background: rgba(148, 163, 184, 0.16); }
  .pos3 { color: #fdba74; }
  .dropped { color: #94a3b8; text-decoration: line-through; background: rgba(15, 23, 42, 0.45); font-weight: 500; }
  .bonus { color: #6ee7b7; font-size: 10px; margin-left: 2px; }
  .legend { margin-top: 14px; padding: 12px 14px; border: 1px solid #334155; border-radius: 8px; background: #1e293b; color: #cbd5e1; font-size: 12px; display: flex; flex-wrap: wrap; gap: 16px; }
  @media print {
    body { background: #ffffff; color: #0f172a; padding: 12px; }
    .table-wrap, .legend { background: #ffffff; border-color: #94a3b8; color: #1e293b; }
    thead th { background: #e2e8f0; color: #0f172a; }
    th, td { border-color: #94a3b8; }
    .meta, .race-col .track { color: #334155; }
    .pts { color: #1d4ed8; }
    .cnt, .start-pts { color: #1e293b; }
    .laps-col, .laps { color: #475569; }
    .pos1 { color: #92400e; }
    .pos2 { color: #1e293b; background: #e2e8f0; }
    .pos3 { color: #9a3412; }
    .dropped { color: #64748b; background: #f1f5f9; }
    .bonus { color: #047857; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <header>
      <h1>${S(e.name)}</h1>
      <div class="meta">
        <span>${i?`Updated`:`Stand`}: ${S(new Date().toLocaleDateString(i?`en-GB`:`de-DE`))}</span>
      </div>
    </header>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="pos">Pos</th>
            <th class="driver">${i?`Driver / Team`:`Fahrer / Team`}</th>
            <th class="pts">${i?`Pts`:`Pkt`}</th>
            <th class="cnt">${i?`Cnt.`:`Gew.`}</th>
            ${u?`<th class="start-pts">Start</th>`:``}
            ${f}
          </tr>
        </thead>
        <tbody>
          ${p}
        </tbody>
      </table>
    </div>
    <div class="legend">
      <span><strong>${i?`Points scheme`:`Punkteschema`}:</strong> ${S(e.pointsScheme)} (Pole Q: +${e.bonusPole}, ${i?`Fastest R`:`Schnellste R`}: +${e.bonusFastest}${u?`, Start: +${e.startPointsPerRace}`:``})</span>
      <span><strong>${i?`Scoring`:`Wertung`}:</strong> ${S(c)}</span>
      ${l.map(e=>`<span>${S(e)}</span>`).join(``)}
    </div>
  </div>
</body>
</html>`}function w(e,t=`de`){let n=t===`en`,{standings:r,columns:i}=_(e,n?`Driver {n}`:`Fahrer {n}`),a=e=>{let t=String(e);return t.includes(`;`)||t.includes(`"`)||t.includes(`
`)?`"${t.replace(/"/g,`""`)}"`:t},o=Math.max(0,Number(e.startPointsPerRace)||0)>0,s=!!e.showLaps,c=[[`Pos`,n?`Driver / Team`:`Fahrer / Team`,n?`Points`:`Punkte`,n?`Counted`:`Gewertet`,...o?[n?`Start Pts`:`Start Pkt`]:[],...i.flatMap(e=>{let t=`${x(e.date)} ${e.trackName}`.trim();return s?[t,`${t} (${n?`Laps`:`Runden`})`]:[t]})].map(a).join(`;`)];return r.forEach((e,r)=>{let l=i.flatMap(r=>{let i=r.entry?e.resultsByEntry[r.entry.id]:void 0;if(!i)return s?[`-`,`-`]:[`-`];let a=i.bonusStr?` (${i.bonusStr})`:``,o=i.isDropped?n?` [Dropped]`:` [Streicher]`:``,c=`${i.points}${a}${o}`;return s?[c,b(i.laps,t)]:[c]});c.push([r+1,e.name,e.totalPoints,e.countedRaces,...o?[e.startPoints]:[],...l].map(a).join(`;`))}),`﻿`+c.join(`\r
`)+`\r
`}export{c as DEFAULT_POINTS_SCHEME,o as MAX_CHAMP_IMAGE_BYTES,s as POINTS_PRESETS,a as VALID_CHAMP_IMAGE_RE,f as areDropsActive,v as buildChampionshipEntryFromRace,_ as calculateChampionshipStandings,b as formatChampLaps,x as formatShortChampDate,w as generateChampionshipCsv,C as generateChampionshipStandaloneHtml,d as getAutoDropCount,g as getOpenScheduledRaces,l as isValidChampImage,u as parsePointsScheme,p as resolveDropCount,y as upsertRaceIntoChampionship};