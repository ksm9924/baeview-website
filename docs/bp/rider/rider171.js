/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
(()=>{
'use strict';
const ICONS={"MapPin":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>","Bike":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/></svg>","Trophy":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978\"/><path d=\"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978\"/><path d=\"M18 9h1.5a1 1 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6 9H4.5a1 1 0 0 1 0-5H6\"/></svg>","Building2":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/></svg>","ReceiptText":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13 16H8\"/><path d=\"M14 8H8\"/><path d=\"M16 12H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/></svg>","Clock3":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/></svg>","Percent":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/></svg>","CircleSlash":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"9\" x2=\"15\" y1=\"15\" y2=\"9\"/></svg>","Route":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/></svg>","Link2":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/></svg>","CornerDownLeft":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"/><path d=\"m9 10-5 5 5 5\"/></svg>","CircleCheck":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/></svg>","CalendarDays":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/></svg>","ChartNoAxesColumnIncreasing":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 21v-6\"/><path d=\"M12 21V9\"/><path d=\"M19 21V3\"/></svg>","Headset":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"/><path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"/></svg>","ShieldCheck":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/></svg>","ArrowRight":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg>","Wallet":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/></svg>","CloudOff":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057\"/><path d=\"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78\"/><path d=\"m2 2 20 20\"/></svg>","ChevronLeft":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 18-6-6 6-6\"/></svg>","ChevronRight":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\"/></svg>","ChevronDown":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg>","Target":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/></svg>","Plus":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/></svg>","Minus":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/></svg>"};
const CANCEL_URL="https://design.happytalkio.com/chatting?siteId=4000002553&siteName=%EC%BF%A0%ED%8C%A1%EC%9D%B4%EC%B8%A0&categoryId=167388&divisionId=167492&partnerId=&shopId=&params=";
'use strict';
const known=p=>p==='baemin'||p==='coupang';
const ko=p=>p==='baemin'?'배민':p==='coupang'?'쿠팡':'';
const tint=p=>p==='coupang'?'c':'b';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number.isFinite(n)?n.toLocaleString('ko-KR',{maximumFractionDigits:3}):'미확인';
const won=n=>Number.isSafeInteger(n)?fmt(n)+'원':'미확인';
const rate=n=>Number.isFinite(n)&&n>=0&&n<=100?n.toFixed(1)+'%':'미확인';
const kst=t=>Number.isFinite(t)?new Date(t+32400000).toISOString().slice(11,16):'';
const dayKey=t=>new Date(t+10800000).toISOString().slice(0,10);
const stamp=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)?s.slice(5).replace('-','.'): '미확인';
const ico=key=>ICONS[key]||'';
const btn=(id,label,cls='',more='')=>'<button type="button" data-do="'+id+'" class="'+cls+'" '+more+'>'+label+'</button>';
const link='<a href="/bp/?role=administrator" target="_top">관리자 화면</a>';
const navs=[['stats','내 실적','ChartNoAxesColumnIncreasing'],['period','운영 구간','Clock3'],['pay','정산','Wallet'],['agency','내 소속사','Building2']];
const bar=(value,max,label,extra='')=>'<progress class="rb-meter '+extra+'" value="'+Math.min(value,max)+'" max="'+max+'" aria-label="'+label+'"></progress>';
const line=(icon,label,val,cls='')=>'<div class="rb-line"><span class="rb-row">'+ico(icon)+label+'</span><b class="'+cls+'">'+val+'</b></div>';
const header=(ic,title,cls='')=>'<div class="rb-row rb-section"><span class="rb-centered '+cls+'">'+ico(ic)+'</span>'+title+'</div>';
const blank=(title,desc,ic='Clock3')=>'<div class="rb-blank">'+ico(ic)+'<div><b>'+title+'</b><p>'+desc+'</p></div></div>';
const rect=buttons=>'<div class="rb-rect">'+buttons+'</div>';
const hint=t=>'<div class="rb-hint">'+t+'</div>';
const wait=()=>'<div class="rb-loading">확인하고 있어요.</div>';
const bands=(names,values,rank=false)=>'<div class="rb-split '+(rank?'rb-rank':'rb-stats')+'">'+names.map((label,i)=>{
  const v=values[i],count=rank?v?.place:v?.value;
  const a=rank&&v?[v.partial?'잠정':'',v.tied?'공동':''].filter(Boolean).join(' '):'';
  const note=rank?(a+(v?.partial?' · '+fmt(v.compared)+'명':'')):(v?.partial?'일부 집계':'');
  return '<div class="rb-cell">'+label+(Number.isFinite(count)?'<b class="'+(fmt(count).length>5?'rb-long':'')+'">'+fmt(count)+'<small>'+(rank?'등':'건')+'</small></b>':'<b class="rb-unknown">미확인</b>')+(note?'<span class="rb-tiny">'+note+'</span>':'')+'</div>';
}).join('')+'</div>';
function rowsFor(d,now){
 if(!d||!Array.isArray(d.registered)||new Set(d.registered).size!==d.registered.length||d.registered.some(k=>!known(k)))return [];
 return d.registered.map(p=>{
   const rows=d.platforms.filter(r=>r?.platform===p);
   if(rows.length!==1||d.businessDate!==dayKey(now)||d.platformVerification!=='verified'||!(d.platformVerificationUntil?.[p]>now))return {platform:p,blocked:true};
   const r=rows[0],t=Date.parse(r.observedAt),stale=r.state==='stale'||now-t>=180000;
   if(r.state==='missing'||!Number.isFinite(t)||dayKey(t)!==d.businessDate)return {platform:p,state:'missing',branchName:r.branchName,slots:r.slots,unitWon:r.unitWon,peak:r.peak};
   return stale?{...r,state:'stale',week:null,month:null,ranks:null,weekRate:null}:r;
 });
}
const prov=r=>'<div class="rb-row rb-provider"><b class="rb-'+tint(r.platform)+'">'+ko(r.platform)+'</b>'+(r.branchName?'<span>'+esc(r.branchName)+'</span>':'')+'</div>';
const observed=r=>r.blocked?'연결 확인 중':r.state==='missing'?'집계 대기':kst(Date.parse(r.observedAt))+(r.state==='stale'?' 마지막 확인':' 집계');
const summary=r=>'<div class="rb-spread rb-top">'+prov(r)+'<span class="'+(r.state==='stale'?'rb-banner':'rb-faint')+'">'+observed(r)+'</span></div>';
const picker=(rows,focus,all)=>rows.length!==2?'':'<div class="rb-pick" role="group" aria-label="플랫폼">'+(all?['all']:[]).concat(rows.map(r=>r.platform)).map(p=>btn('select-'+p,ko(p)||'합산','','data-focus="'+tint(p)+'" aria-pressed="'+(p===focus)+'"')).join('')+'</div>';
// Keep both sections visible unless the measured viewport requires a switch.
const pair=(a,first,b,second)=>'<div class="rb-partswitch" role="group" aria-label="세부 항목" hidden>'+
 btn('part-0',a,'','aria-pressed="true"')+btn('part-1',b,'','aria-pressed="false"')+
 '</div><div class="rb-panes"><section class="rb-first">'+first+'</section><section class="rb-last">'+second+'</section></div>';
function dashboard(r,note){
 const cp=r.platform==='coupang',q=r.weekRate;
 const actions=cp?rect(btn('return',ico('CornerDownLeft')+'복귀배차 접수','rb-centered')+btn('support',ico('Headset')+'취소요청','rb-centered')):
    rect(btn('period','내 운영 구간 보기'+ico('ChevronRight'),'rb-centered'));
 const detail=note==='return'?'<div class="rb-alert">복귀배차는 안드로이드 배뷰 본앱에서 접수할 수 있어요.'+hint('BV파트너에서 복귀배차 접수를 선택해 주세요.')+btn('close','닫기')+'</div>':
   note==='support'?'<div class="rb-alert">배정 취소 상담을 열까요?'+hint('상담을 여는 것만으로 배정이 취소되지는 않아요.')+rect(btn('close','닫기')+'<a href="'+CANCEL_URL+'" target="_blank" rel="noreferrer noopener">상담 열기 ↗</a>')+'</div>':'';
 if(r.blocked)return summary(r)+blank('소속사 연결 확인 중','지사 연결을 확인하면 내 실적이 표시돼요. 잠시 뒤 다시 조회해 주세요.','CloudOff');
 if(cp&&detail)return summary(r)+detail;
 const dayRate=r.rejectionRate==null&&r.rejectionRateUpper!=null?'최대 '+rate(r.rejectionRateUpper)+'<span class="rb-tiny">취소 물량 미확인</span>':rate(r.rejectionRate);
 return summary(r)+pair('실적·단가',(r.state==='stale'?'<div class="rb-banner">갱신 지연 · 마지막으로 확인한 오늘 실적입니다.</div>':'')+
   (r.state==='missing'?blank('개인 집계 대기','지사에서 확인된 개인 실적이 들어오면 표시돼요.'):
     bands([cp?'오늘 처리 물량':'오늘 완료','이번 주','이번 달'],[{value:r.completed},r.week,r.month]))+
   line('Route','지사 단가 · 이동 1km당',won(r.unitWon),'rb-'+tint(r.platform))+
   line('CircleSlash',cp?'오늘 거절·미응답률':'오늘 거절률',dayRate)+
   line('Percent','이번 주 거절률',(q?.upper?'최대 ':'')+rate(q?.value)+(q?.partial||q?.upper?'<span class="rb-tiny">일부 집계</span>':'')),
   cp?'순위·요청':'순위·구간',header('Trophy','우리 지사 내 순위','rb-gold')+bands(['일간','주간','월간'],[r.ranks?.daily,r.ranks?.weekly,r.ranks?.monthly],true)+
   actions);
}
function total(rows){
 const ok=rows.filter(r=>!r.blocked&&Number.isFinite(r.completed));
 const n=ok.reduce((s,r)=>s+r.completed,0);
 const sumIfAll=k=>rows.every(r=>Number.isFinite(r[k]?.value))?fmt(rows.reduce((s,r)=>s+r[k].value,0))+'건'+(rows.some(r=>r[k].partial)?' (일부)':''):'미확인';
 const bm=ok.find(r=>r.platform==='baemin')?.completed, share=n>0?Math.round(bm/n*100):0;
 return pair('합산','<div class="rb-panel rb-total"><div>'+(ok.length===2?'오늘 합산':'오늘 확인 실적')+'</div><div class="rb-amount">'+(ok.length?fmt(n)+'<small>건</small>':'집계 대기')+'</div>'+
 (ok.length===2&&n>0?bar(bm,n,'배민 완료 비중','rb-parts')+'<div class="rb-spread"><b class="rb-b">배민 '+share+'%</b><b class="rb-c">쿠팡 '+(100-share)+'%</b></div>':'')+
 (ok.length===1?hint('확인된 '+ko(ok[0].platform)+' 수치만 표시했어요.'):'')+
 (ok.some(r=>r.state==='stale')?'<div class="rb-banner">갱신 지연 · 마지막 확인 실적 포함</div>':'')+
 '<div class="rb-row rb-period-sum"><span>이번 주 <b>'+sumIfAll('week')+'</b></span><span>이번 달 <b>'+sumIfAll('month')+'</b></span></div></div>','지사별',
 rows.map(r=>btn('select-'+r.platform,'<div class="rb-spread">'+prov(r)+'<strong class="rb-centered">'+(Number.isFinite(r.completed)?fmt(r.completed)+'건':'미확인')+ico('ChevronRight')+'</strong></div><div class="rb-spread rb-second"><span>지사 단가 · 이동 1km당</span><b class="rb-'+tint(r.platform)+'">'+won(r.unitWon)+'</b></div><div class="rb-faint">'+observed(r)+'</div>','rb-provider-link')).join('')+
 hint(ok.length===2?'배민 완료 건수와 쿠팡 처리 물량을 더한 실적입니다.':'두 지사의 실적이 모두 확인되면 합계를 표시해요.'));
}
function slots(p,d){
 const weekend=[0,6].includes(new Date(d+'T00:00:00Z').getUTCDay()),lunch=weekend?840:780;
 return p==='baemin'?[['아침·점심 피크',540,lunch],['오후 논피크',lunch,1020],['저녁 피크',1020,1200],['심야 논피크',1200,1440]]:
 [['아침 논피크',360,655],['점심 피크',655,780],['점심 논피크',780,1015],['저녁 피크',1015,1200],['밤 논피크',1200,1800]];
}
function period(r,now){
 const v=r.peak, gap=v?now-v.observedAt:Infinity;
 const ratio=v?100*v.completed/v.target:0;
 const pct=ratio<100&&ratio>=99.5?99:Math.round(ratio);
 const eligible=v&&now>=v.startsAt&&now<v.endsAt&&gap>=0&&gap<=900000;
 const top=eligible?'<div class="rb-panel rb-goal"><div class="rb-spread rb-time-row"><span class="rb-row">'+ico('Target')+'지사 · '+esc(v.label)+'</span><span class="rb-faint">'+kst(v.startsAt)+'–'+kst(v.endsAt)+'</span></div>'+
  '<div class="rb-spread rb-progress"><b class="rb-zoom">'+fmt(v.completed)+' / '+fmt(v.target)+'건</b><b class="rb-b rb-zoom">'+pct+'%</b></div>'+bar(v.completed,v.target,'지사 목표 달성률')+
  '<b class="rb-remaining">'+(v.completed>=v.target?'목표 달성':'남은 '+fmt(v.target-v.completed)+'건')+'</b>'+(gap>=180000?'<div class="rb-banner">갱신 지연 · '+kst(v.observedAt)+' 마지막 확인</div>':'')+'</div>':blank('우리 지사 현재 구간','현재 구간의 목표가 확인되면 표시돼요.','Target');
 const t=new Date(now+32400000),h=t.getUTCHours(),m=(h<6?h+24:h)*60+t.getUTCMinutes();
 const tm=q=>String(Math.floor(q/60)%24).padStart(2,'0')+':'+String(q%60).padStart(2,'0');
 const counts=r.slots, excluded=(counts?.[-1]?.[1]||0)+(counts?.[-2]?.[1]||0);
 return summary(r)+pair('지사 목표',top,'내 구간',
 '<div class="rb-spread rb-slot-title">'+header('Clock3','내 운영 구간')+'<span class="rb-faint">배뷰 본앱 · 수요일 06시부터</span></div>'+
 '<div class="rb-stages rb-headers"><div>시간대</div><div>오늘 완료</div><div>주간 완료</div></div>'+
 slots(r.platform,dayKey(now)).map(([label,start,end],i)=>{
  const c=counts?.[i]||[0,0];
  return '<div class="rb-stages '+(start<=m&&m<end?'rb-now':'')+'"><div>'+label+'<span>'+tm(start)+'–'+tm(end)+'</span></div><b>'+(counts?fmt(c[0])+'건':'—')+'</b><b>'+(counts?fmt(c[1])+'건':'—')+'</b></div>';
 }).join('')+hint((counts?'':'개인 완료 기록 미확인 · ')+'본앱 완료 기준 · '+(r.platform==='coupang'?'쿠팡 지사 처리 물량':'배민 지사 완료 건수')+'과 다를 수 있어요.'+(excluded?'<br>이번 주 시각 미확인·구간 외 '+fmt(excluded)+'건 제외':'')));
}
function payment(weeks,i,registered=[]){
 if(!weeks)return blank('정산 조회 대기','새로고침을 눌러 정산 내역을 확인해 주세요.','Wallet');
 const w=weeks[i];
 if(!w && registered.length===1 && registered[0]==='coupang')return blank('조회 가능한 정산 내역이 없어요.','소속사 정산 명단에 연결된 확정 내역만 표시돼요. 연결 상태는 소속사에 확인해 주세요.','Wallet');
 if(!w)return blank('아직 등록된 개인 정산 내역이 없어요.','소속사가 정산을 등록하면 지급일과 정산 항목을 확인할 수 있어요.','Wallet');
 const paid=w.status==='paid';
 return '<div class="rb-row rb-date">'+btn('previous',ico('ChevronLeft'),'','aria-label="이전 정산 주" '+(i+1>=weeks.length?'disabled':''))+stamp(w.periodStart)+' – '+stamp(w.periodEnd)+btn('next',ico('ChevronRight'),'','aria-label="다음 정산 주" '+(!i?'disabled':''))+'</div>'+
 pair('입금 내역','<div class="rb-panel rb-pay"><div>'+(paid?'실제 입금액':'입금 예정액')+'</div><div class="rb-amount">'+won(w.amount)+'</div><div class="rb-row rb-b">'+ico(paid?'CircleCheck':'CalendarDays')+stamp(w.payoutDate)+(paid?' 지급 완료':' 입금 예정')+'</div></div>','정산 상세',
 header('ReceiptText','정산 상세')+line('Bike','배달료',won(w.basePay))+line('Plus','추가 지급',(Number.isSafeInteger(w.additions)?'+':'')+won(w.additions),'rb-b')+line('Minus','공제',(Number.isSafeInteger(w.deductions)?'−':'')+won(w.deductions),'rb-cut'));
}
function agencyPage(agency,rows){
 return pair('등록 지사','<div class="rb-panel rb-company">'+ico('Building2')+'<div class="rb-amount">'+esc(agency.name)+'</div><div class="rb-centered">'+ico('ShieldCheck')+'휴대전화 인증 완료</div></div>'+
 (rows.length?header('Link2','등록 지사')+rows.map(r=>btn('branch-'+r.platform,'<div class="rb-spread">'+prov(r)+'<span class="rb-centered rb-faint">'+(r.blocked?'확인 중':'연결됨')+ico('ChevronRight')+'</span></div>','rb-provider-link')).join(''):hint('확인된 플랫폼을 기다리고 있어요.')),'소속 관리',
 rect(btn('stats','내 실적 보기'+ico('ArrowRight'),'rb-centered rb-primary'))+
 rect(btn('choose','소속사 변경')+btn('logout','라이더 로그아웃'))+'<div class="rb-tools rb-spread">'+link+'</div>');
}

const shell=document.querySelector('.rb-shell'),body=document.querySelector('.rb-display'),tabs=document.getElementById('tabs'),alertBox=document.getElementById('alert'),reload=document.getElementById('reload');
const base='https://zjzidagcbhaddhjenbtd.supabase.co/functions/v1/baeview-partner-rider-portal-v1/v2/rider/';
const titles={stats:'내 실적',period:'운영 구간',pay:'정산 내역',agency:'내 소속사'};
const heading=document.getElementById('current'),frame=document.getElementById('bv-rider-29');
let part=0,fitFrame=0;
function showPart(n){
 const group=body.querySelector('.rb-partswitch'),panes=body.querySelector('.rb-panes');
 if(!group||group.hidden||!panes)return;
 part=n;
 for(let i=0;i<2;i++){
   group.children[i].setAttribute('aria-pressed',String(i===part));
   panes.children[i].hidden=i!==part;
 }
}
function fitView(){
 fitFrame=0;
 if(!frame||!frame.clientHeight||document.hidden||stage!=='active'||tabs.hidden)return;
 const group=body.querySelector('.rb-partswitch'),panes=body.querySelector('.rb-panes');
 if(group&&panes){
   group.hidden=true;
   for(const section of panes.children)section.hidden=false;
 }
 // Measure the complete flow, safe insets and footer included. Never crop the document.
 for(const mode of ['normal','compact','small']){
   shell.dataset.density=mode;
   if(shell.offsetHeight<=frame.clientHeight)return;
 }
 if(!group||!panes)return;
 group.hidden=false;
 showPart(part);
}
function requestFit(){
 if(frame&&!fitFrame)fitFrame=window.requestAnimationFrame(fitView);
}
if(frame){
 window.addEventListener('resize',requestFit);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(requestFit).observe(frame);
 document.fonts?.ready.then(requestFit);
}
// Route only. Session and branch authority stay with the rider portal.
let openPay=window.location?.search==='?view=settlements';
function clearShortcut(){
 const pending=openPay;
 openPay=false;
 if(pending||window.location?.search==='?view=settlements'){
  try{window.history?.replaceState(null,'',window.location.pathname)}catch{}
 }
}
// The normal portal sends the agency ID on the envelope only. If an item also
// carries an agency ID it must agree. Row ownership is enforced by the server.
function validRows(rows,id){
 return Array.isArray(rows)&&rows.every(r=>r&&typeof r==='object'&&!Array.isArray(r)&&
   (!Object.hasOwn(r,'agencyId')||r.agencyId===id));
}
let checking='',deferredCheck='';
// Pinned only in this page. Agency selection and suspension keep the pin.
let sessionView='',branchScope='',changes;
try{if(window.BroadcastChannel)changes=new window.BroadcastChannel('baeview.rider.auth.v1')}catch{}
function informPeers(kind='recheck'){
 // Signals carry neither account identifiers nor session comparison values.
 try{changes?.postMessage(kind)}catch{}
}
function peerChange(kind){
 if(kind==='recheck'&&(sessionView||checking||deferredCheck)){
  clearShortcut();reset();notify('다른 창에서 인증 상태가 바뀌었어요. 다시 확인해 주세요.');
 }else if(kind==='branch'&&sessionView&&stage==='active'){
  ++seq;controller?.abort();controller=null;busy=false;branchScope='';
  run('choose',n=>branches(n,'',true));
 }
}
if(changes)changes.onmessage=e=>peerChange(e.data);
// Browsers without BroadcastChannel revalidate on focus as well as visibility changes.
if(!changes)window.addEventListener('focus',()=>{
 if(document.hidden||busy||(stage!=='active'&&stage!=='choose'))return;
 suspend();resume();
});
let stage='starting',screen='stats',focus='all',last='',agency=null,choices=[],dash=null,weeks=null,week=0,note='',busy=false,seq=0;
let mobile='',resendAt=0,confirmed=false,refreshTimer,expiryTimer,retryTimer,controller=null,started=0,wall=0;
function clock(){return dash?.platformVerificationServerNow?dash.platformVerificationServerNow+Math.max(Date.now()-wall,performance.now()-started,0):Date.now()}
function notify(msg=''){alertBox.textContent=msg;alertBox.hidden=!msg}
function forget(){
 part=0;
 checking=deferredCheck='';
 clearTimeout(refreshTimer);clearTimeout(expiryTimer);clearInterval(retryTimer);
 note='';agency=null;dash=null;weeks=null;week=0;focus='all';last='';screen='stats';choices=[];mobile='';confirmed=false;
}
function reset(){
 sessionView=branchScope='';
 ++seq;controller?.abort();controller=null;busy=false;forget();stage='phone';notify();paint();
}
async function call(path,data){
 const requestSeq=seq;
 const establish=path==='auth/session'||path==='auth/verify-code';
 const reading=path.startsWith('self/');
 const scoped=establish||path==='auth/branches'||path==='auth/select-branch'||path.startsWith('self/');
 if((!establish&&scoped&&!sessionView)||(reading&&!branchScope))throw {id:'changed'};
 const own=controller=new AbortController(),timer=setTimeout(()=>own.abort(),12500);
 try{
   const headers={'X-Baeview-Request':'1'};if(data)headers['Content-Type']='application/json';
   if(sessionView&&(scoped||path==='auth/logout'))headers['X-Baeview-View']=sessionView;
   if(reading)headers['X-Baeview-Scope']=branchScope;
   const res=await fetch(base+path,{method:data?'POST':'GET',credentials:'include',cache:'no-store',mode:'cors',referrerPolicy:'no-referrer',redirect:'error',headers,body:data?JSON.stringify(data):undefined,signal:own.signal});
   if(!res.ok){
    // An expired session must be cleared before a slow error body can race navigation.
    if((res.status===401||res.status===403)&&path!=='auth/verify-code')throw {status:res.status};
    let error;
    try{error=(await res.json())?.error}catch{}
    throw Object.assign(new Error('request'),{id:error,status:res.status});
   }
   const result=await res.json();
   if(requestSeq!==seq)throw {id:'changed'};
   if(scoped){
    const received=res.headers?.get('X-Baeview-View');
    if(!/^[a-f0-9]{64}$/.test(received||'')||(sessionView&&received!==sessionView))throw {id:'changed'};
    if(reading||path==='auth/select-branch'||(path==='auth/session'&&result?.status==='active')){
     const scope=res.headers?.get('X-Baeview-Scope');
     if(!/^[a-f0-9]{64}$/.test(scope||'')||(reading&&scope!==branchScope))throw {id:'changed'};
     if(!reading)branchScope=scope;
    }else if(establish)branchScope='';
    if(establish)sessionView=received;
   }
   return result;
 }finally{clearTimeout(timer);if(controller===own)controller=null}
}
function failures(e){
 if(e.id==='invalid_code')return '인증번호를 다시 확인해 주세요. 만료된 경우 새 번호를 받아 주세요.';
 if(e.id==='invalid_phone')return '휴대전화 번호를 확인해 주세요.';
 if(e.status===429||e.id==='retry_later')return '요청 횟수가 많아요. 잠시 후 다시 시도해 주세요.';
 if(e.status===403)return '인증 또는 소속사 연결을 확인할 수 없어요. 다시 로그인해 주세요.';
 if(e.id==='service_unavailable')return '현재 조회가 지연되고 있어요. 잠시 후 다시 시도해 주세요.';
 if(stage==='phone'||stage==='code')return '인증 서버에 연결하지 못했어요. 문자 수신 여부를 확인한 후 다시 시도해 주세요.';
 return '연결을 완료하지 못했어요. 새로고침을 눌러 주세요.';
}
function tick(){
 const b=document.getElementById('resend');if(!b)return;
 const wait=Math.max(0,Math.ceil((resendAt-Date.now())/1000));b.textContent=wait?wait+'초 후 다시 받기':'인증번호 다시 받기';b.disabled=busy||wait>0;
}
function signin(){
 const code=stage==='code';
 return '<section class="rb-auth"><h1>'+(code?'인증번호 입력':'휴대전화 인증')+'</h1><p>'+(code?'문자로 받은 인증번호 6자리를 입력해 주세요.':'소속사에 등록된 휴대전화 번호로 내 실적과 정산 내역을 확인하세요.')+'</p>'+
 '<form id="auth" autocomplete="off"><label for="field">'+(code?'인증번호':'휴대전화 번호')+'</label><input id="field" required '+(code?'type="text" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="one-time-code"':'type="tel" inputmode="tel" maxlength="15" autocomplete="tel-national" placeholder="010-0000-0000"')+'>'+
 '<div class="rb-rect"><button type="submit" class="rb-primary" disabled>'+(code?'인증하고 계속':'인증번호 받기')+'</button></div></form>'+
 (code?'<div class="rb-tools rb-spread">'+btn('change','번호 다시 입력')+btn('resend','인증번호 다시 받기','','id="resend"')+'</div>':'')+'<div class="rb-tools rb-spread">'+link+'</div></section>';
}
function paint(){
 clearInterval(retryTimer);
 const inApp=stage==='active'&&agency;
 shell.dataset.menu=inApp?screen:'';
 if(heading){heading.hidden=!inApp;heading.textContent=''}
 tabs.hidden=!inApp;reload.hidden=!inApp||busy;
 shell.dataset.platform='b';
 if(!inApp){
  tabs.innerHTML='';
  if(stage==='starting')body.innerHTML=wait();
  else if(stage==='choose'){
   body.innerHTML='<div class="rb-title">소속사 선택</div>'+hint('인증한 번호에 연결된 소속사입니다.')+
    choices.map((a,i)=>rect(btn('pick-'+i,ico('Building2')+esc(a.name)+ico('ChevronRight'),'rb-centered'))).join('')+
    '<div class="rb-tools rb-spread">'+btn('choose','목록 새로고침')+btn('logout','라이더 로그아웃')+'</div>'+link;
  }else{
    body.innerHTML=signin();
    if(stage==='code'){tick();retryTimer=setInterval(tick,1000)}
  }
  return;
 }
 const now=clock(), rows=rowsFor(dash,now);
 if(!rows.some(r=>r.platform===last))last=rows[0]?.platform||'';
 if(rows.length!==2||focus!=='all'&&!rows.some(r=>r.platform===focus))focus=last;
 const current=screen==='period'&&focus==='all'?last:focus;
 const r=rows.find(v=>v.platform===current);
 const title='<strong>'+titles[screen]+'</strong>'+(screen==='agency'?'':btn('agency','<span>'+esc(agency.name)+'</span>'+ico('ChevronDown')));
 if(heading)heading.innerHTML=title;
 if(r&&['stats','period'].includes(screen))shell.dataset.platform=tint(r.platform);
 let content;
 if(screen==='pay')content=payment(weeks,week,dash?.registered);
 else if(screen==='agency')content=agencyPage(agency,rows);
 else if(!rows.length)content=blank('개인 집계 대기',dash?'확인된 등록 정보가 들어오면 실적이 표시돼요.':'연결 상태를 확인하고 새로고침해 주세요.');
 else if(screen==='period')content=picker(rows,current,false)+period(r,now);
 else content=picker(rows,focus,true)+(focus==='all'&&rows.length===2?total(rows):dashboard(r,note));
 body.innerHTML=content;
 tabs.innerHTML=navs.map(([id,label,icon])=>btn(id,ico(icon)+label,'',id===screen?'aria-current="page"':'')).join('');
 requestFit();
}
function controls(lock){
 document.querySelectorAll('button').forEach(b=>{if(lock&&!b.disabled){b.disabled=true;b.dataset.locked='1'}else if(!lock&&b.dataset.locked){b.disabled=false;delete b.dataset.locked}});
 const field=document.getElementById('field');if(field)field.disabled=lock;
 tick();
}
function schedule(){
 clearTimeout(expiryTimer);clearTimeout(refreshTimer);
 if(stage!=='active'||!agency||document.hidden)return;
 const now=clock(),until=Object.values(dash?.platformVerificationUntil||{}).filter(t=>Number.isFinite(t)&&t>now);
 const nextDay=Date.parse(dayKey(now)+'T00:00:00Z')+86400000-10800000;
 const ends=[nextDay,...until];
 for(const r of dash?.platforms||[]){if(r.peak?.endsAt>now)ends.push(r.peak.endsAt)}
 const remaining=Math.min(...ends)-now;
 expiryTimer=setTimeout(()=>{if(stage==='active'){note='';paint();if(!busy)schedule()}},Math.max(200,remaining+10));
 const delay=Math.max(2500,Math.min(55000,remaining-1600));
 refreshTimer=setTimeout(()=>{if(busy)schedule();else if(stage==='active'&&!document.hidden)run('auto',load)},delay);
}
async function run(kind,work){
 if(busy)return;
 busy=true;const id=++seq;notify();
 if(kind!=='auto')controls(true);
 try{await work(id)}
 catch(e){
   if(id!==seq)return;
   if(e.status===401&&!(kind==='verify'&&stage==='code'&&e.id==='invalid_code')){
     reset();if(kind!=='start'&&kind!=='resume')notify('로그인이 만료됐어요. 휴대전화를 다시 인증해 주세요.');return;
   }
   if(e.id==='changed'||e.status===403&&(stage==='active'||stage==='choose'||confirmed)){
    reset();notify('소속사 연결이 변경됐어요. 다시 인증해 주세요.');return;
   }
   if(stage==='starting'){stage=confirmed?'choose':'phone';paint()}
   if(stage==='active'){dash=null;weeks=null;note='';paint()}
   if(kind==='logout'){forget();stage='choose';paint();notify('로그아웃 확인에 실패했어요. 라이더 로그아웃을 다시 눌러 주세요.');return}
   notify(failures(e));
 }finally{
   if(seq===id){busy=false;controls(false);reload.hidden=stage!=='active';schedule();requestFit()}
 }
}
async function load(id){
 const a=agency;if(!a)return;
 const at=performance.now(), start=Date.now();
 const result=await call('self/dashboard');
 if(seq!==id||a!==agency)return;
 if(result?.version!==171||result.agencyId!==a.id||!validRows(result.platforms,a.id)||!Array.isArray(result.registered))throw {id:'changed'};
 if(screen==='pay'&&dash&&
    (result.registered.length!==dash.registered.length||dash.registered.some(p=>!result.registered.includes(p)))){
  weeks=null;week=0;part=0;body.innerHTML=wait();
 }
 started=at;wall=start;dash=result;
 if(!result.registered.includes('coupang'))note='';
 if(!result.registered.includes(last))last=result.registered[0]||'';
 if(screen==='pay')await settlements(id);
 if(id===seq)paint();
}
async function settlements(id){
 const a=agency;
 const result=await call('self/settlements');if(seq!==id||a!==agency)return;
 if(!a||a.id!==result?.agencyId||!validRows(result.weeks,a.id))throw {id:'changed'};
 const current=weeks?.[week]?.periodStart;
 if(openPay)clearShortcut();
 weeks=result.weeks;week=Math.max(0,weeks.findIndex(w=>w.periodStart===current));
}
async function openAgency(id,a,selected,manual=false){
 if(!a||!choices.includes(a))return;
 if(!selected){
  const reply=await call('auth/select-branch',{branchId:a.id});if(id!==seq)return;
  if(reply?.status!=='active'||reply.branchId!==a.id)throw {id:'changed'};
  if(manual)informPeers('branch');
 }
 agency=a;screen=openPay?'pay':'stats';focus='all';last='';dash=null;weeks=null;week=0;note='';stage='active';
 body.innerHTML=wait();tabs.hidden=true;
 await load(id);
}
async function branches(id,selected='',explicit=false){
 clearTimeout(refreshTimer);clearTimeout(expiryTimer);forget();confirmed=true;stage='starting';paint();
 checking=explicit?'choose':'start';
 if(document.hidden)return suspend();
 const {branches:b}=await call('auth/branches');if(id!==seq)return;
 checking='';
 if(!Array.isArray(b)||!b.length||b.some(a=>typeof a?.name!=='string'||!a.name.trim()||
    typeof a.id!=='string'||!a.id.trim())||new Set(b.map(a=>a.id)).size!==b.length)throw {id:'changed'};
 choices=b;stage='choose';
 const linked=openPay&&choices.length>1?null:choices.find(a=>a.id===selected);
 if(!explicit&&(linked||choices.length===1))await openAgency(id,linked||choices[0],!!linked);else paint();
}
async function start(id){
 checking='start';
 if(document.hidden)return suspend();
 const s=await call('auth/session');if(seq!==id)return;
 checking='';
 if(!['active','choose_branch'].includes(s.status))throw {id:'changed'};
 await branches(id,s.status==='active'?s.branchId:'');
}
async function send(id,phone){
 const response=await call('auth/request-code',{phone});
 if(seq!==id||!response.ok)return;
 mobile=phone;resendAt=Date.now()+60000;stage='code';paint();document.getElementById('field')?.focus();
}
body.addEventListener('input',e=>{
 if(e.target.id!=='field')return;
 const v=e.target.value.replace(/[^0-9]/g,'');
 if(stage==='code')e.target.value=v;
 const valid=stage==='phone'?/^010[0-9]{8}$/.test(v):/^[0-9]{6}$/.test(v);
 const b=body.querySelector('button[type=submit]');if(b)b.disabled=busy||!valid;
});
body.addEventListener('submit',e=>{
 e.preventDefault(); if(busy||e.target.id!=='auth')return;
 const v=document.getElementById('field').value.replace(/[^0-9]/g,'');
 if(stage==='phone'&&/^010[0-9]{8}$/.test(v))run('send',id=>send(id,v));
 else if(stage==='code'&&mobile&&/^[0-9]{6}$/.test(v))run('verify',async id=>{
  const r=await call('auth/verify-code',{phone:mobile,code:v});if(id!==seq||!r.ok)return;
  informPeers();mobile='';await branches(id);
 });
});
function go(id){
 if(id==='part-0'||id==='part-1'){
   if(stage==='active'&&!tabs.hidden)showPart(id==='part-0'?0:1);
   return;
 }
 if(busy&&stage!=='active')return;
 if(busy){seq++;controller?.abort();busy=false;controls(false)}
 notify();note='';
 if(id==='change'){reset();return}
 if(id==='resend'&&stage==='code'&&mobile&&Date.now()>=resendAt){run('send',n=>send(n,mobile));return}
 if(id==='logout'){clearShortcut();run('logout',async n=>{forget();stage='starting';paint();await call('auth/logout',{});if(n===seq){informPeers();reset()}});return}
 if(id==='choose'){run('choose',n=>branches(n,'',true));return}
 if(id.startsWith('pick-')&&stage==='choose'){run('pick',n=>openAgency(n,choices[Number(id.slice(5))],false,true));return}
 if(stage!=='active')return;
 if(id==='refresh'){run('refresh',load);return}
 if(Object.hasOwn(titles,id)||id.startsWith('select-')||id.startsWith('branch-'))part=0;
 if(Object.hasOwn(titles,id)){
   screen=id;
   if(id==='pay'){week=0;weeks=null;body.innerHTML=wait();run('pay',load);return}
 }else if(id.startsWith('select-')||id.startsWith('branch-')){
   const p=id.slice(7),allowed=dash?.registered||[];
   if(!allowed.includes(p)&&!(p==='all'&&allowed.length===2&&screen==='stats'))return;
   focus=p;if(known(p))last=p;
   if(id.startsWith('branch-'))screen='stats';
 }else if(id==='previous'&&weeks&&week+1<weeks.length)week++;
 else if(id==='next'&&week>0)week--;
 else if(['return','support'].includes(id)&&screen==='stats'&&focus==='coupang'){
   run('request',async n=>{await load(n);if(n!==seq)return;
    if(!rowsFor(dash,clock()).some(r=>r.platform==='coupang'&&!r.blocked))return;
    note=id;paint();
   });return;
 }
 paint();schedule();
}
shell.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)go(b.dataset.do)});
reload.addEventListener('click',()=>go('refresh'));
function suspend(){
 if(stage==='starting'&&checking){
  deferredCheck=checking;checking='';
 }else if(stage!=='active'&&stage!=='choose')return;
 if(heading){heading.textContent='';heading.hidden=true}shell.dataset.menu='';
 ++seq;controller?.abort();busy=false;clearTimeout(refreshTimer);clearTimeout(expiryTimer);
 dash=null;weeks=null;note='';body.innerHTML=wait();tabs.hidden=true;reload.hidden=true;
}
function resume(){
 if(document.hidden||busy)return;
 const pending=deferredCheck;deferredCheck='';
 if(pending==='start')run('resume',start);
 else if(pending==='choose'||stage==='choose')run('choose',id=>branches(id,'',true));
 else if(stage==='active')run('resume',load);
}
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
window.addEventListener('pagehide',suspend);
window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
run('start',start);

})();
