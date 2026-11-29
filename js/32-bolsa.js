/* ============ Bolsa maternidade: checklist editável por seção e prioridade ============ */
const BPRI={e:['Essencial','var(--bad)'],r:['Recomendado','var(--warn)'],o:['Opcional','var(--other)']};
let BOLSAF='todos';
const bolsaStats=L=>{const ess=L.filter(i=>i.pri==='e');return{n:L.length,done:L.filter(i=>i.done).length,ess:ess.length,essDone:ess.filter(i=>i.done).length}};
function bolsaWeeks(){if(!S.cfg?.birth)return null;const d=(Date.parse(S.cfg.birth+'T12:00')-Date.now())/DAY;return d>0?{days:Math.ceil(d),wk:Math.max(0,40-Math.ceil(d/7))}:null}
function bolsaRow(i){const p=BPRI[i.pri]||BPRI.r;
 return`<div class="brow${i.done?' on':''}"><button class="bchk" data-act="bolsaTog" data-id="${i.id}" aria-pressed="${!!i.done}" aria-label="${i.done?'Tirar da bolsa':'Marcar como na bolsa'}: ${esc(i.name)}">${i.done?ic('check'):''}</button>
 <button class="bmain" data-act="bolsaEdit" data-id="${i.id}" aria-label="Editar ${esc(i.name)}"><b>${esc(i.name)}${+i.qty>1?` <span class="bq">×${+i.qty}</span>`:''}</b>${i.note?`<small>${esc(i.note)}</small>`:''}</button>
 <span class="bpri" style="--c:${p[1]}" title="${p[0]}">${p[0]}</span></div>`}
VIEWS.bolsa=()=>{const L=S.bolsa||[];
 if(!L.length)return`<div class="card empty-hero bolsa-empty">${ill('b_bolsa',96)}<h2>Monte a bolsa maternidade</h2><p class="muted small" style="max-width:380px;margin:8px auto 14px">Uma lista completa com ${BOLSA_SUGG.length} itens em 6 grupos: documentos, mãe, bebê, hora do parto, acompanhante e saída. Cada item mostra se é essencial, recomendado ou opcional. Dá para editar tudo.</p>
  <div class="frow2" style="justify-content:center"><button class="btn impact" data-act="bolsaSugg">Usar a lista sugerida</button><button class="btn ghost" data-act="bolsaAdd">Começar do zero</button></div></div>${bolsaTip()}`;
 const t=bolsaStats(L),pct=Math.round(t.done/t.n*100),C=2*Math.PI*34,falta=t.ess-t.essDone,wk=bolsaWeeks();
 const filt=i=>BOLSAF==='todos'||(BOLSAF==='falta'?!i.done:BOLSAF==='feito'?i.done:i.pri==='e');
 return`<div class="card bolsa-hero"><svg class="fring" viewBox="0 0 84 84" role="img" aria-label="${pct}% na bolsa"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--impact)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*t.done/t.n} ${C}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" font-size="17" font-weight="800" style="fill:var(--ink);font-family:var(--display)">${pct}%</text></svg>
  <div class="grow"><b>${t.done} de ${t.n} na bolsa</b><span class="${falta?'warn-t':'ok-t'}">${falta?`Faltam ${falta} ${falta>1?'essenciais':'essencial'}`:'Todos os essenciais na bolsa!'}</span>${wk?`<span class="small muted">${wk.wk>=28?`${wk.wk}ª semana · deixe pronta até a 36ª`:`Faltam ${wk.days} dias para a data prevista`}</span>`:''}</div>${ill('b_bolsa',64)}</div>
 <div class="bolsa-acts"><button class="btn sm" data-act="bolsaAdd">+ Item</button><button class="btn sm ghost" data-act="bolsaShare">Enviar o que falta</button><button class="btn sm ghost" data-act="bolsaReset">Desmarcar tudo</button></div>
 <div class="alb-tabs">${[['todos','Todos'],['falta','Falta pôr'],['feito','Na bolsa'],['ess','Só essenciais']].map(([k,l])=>`<button class="chip" aria-pressed="${BOLSAF===k}" data-act="bolsaF" data-id="${k}">${l}</button>`).join('')}</div>
 <div class="bsecs">${BOLSA_SEC.map(([k,nm,il,c,tip])=>{const all=L.filter(i=>(i.sec||'mae')===k),V=all.filter(filt).sort((a,b)=>(a.done-b.done)||('ero'.indexOf(a.pri)-'ero'.indexOf(b.pri))||(a.ord||0)-(b.ord||0));if(!all.length&&BOLSAF!=='todos')return'';const s=bolsaStats(all);
  return`<div class="card bsec" style="--c:${c}"><div class="bsec-h">${ill(il,44)}<div class="grow"><h2>${nm}</h2><span class="small muted">${s.n?`${s.done} de ${s.n}`:'vazio'}</span><i class="xp"><b style="width:${s.n?s.done/s.n*100:0}%;background:${c}"></b></i></div></div>
  <p class="hint" style="margin:6px 0 4px">${tip}</p>${V.map(bolsaRow).join('')||(all.length?'<p class="hint">Tudo deste grupo está no filtro de outra aba.</p>':'')}
  <button class="linkbtn badd" data-act="bolsaAdd" data-id="${k}">+ Adicionar em ${nm.toLowerCase()}</button></div>`}).join('')}</div>${bolsaTip()}`};
const bolsaTip=()=>`<div class="card tipcard"><b>Dicas de quem já passou por isso</b><ul class="marks"><li>Arrume entre a 28ª e a 35ª semana e deixe a bolsa pronta, perto da porta, até a 36ª.</li><li>Peça à maternidade a lista dela: muitas fornecem fraldas e toalhas, e algumas não deixam levar comida.</li><li>Lave as roupinhas do bebê com sabão neutro antes e separe cada troca num saquinho com o dia escrito.</li><li>Documentos numa pasta só, no bolso de fora. O acompanhante deve saber onde estão.</li><li>Leve menos do que parece: a internação costuma ser de 2 a 3 dias.</li></ul></div>`;
A.bolsaF=k=>{BOLSAF=k;render()};
A.bolsaSugg=()=>w(store.setMany(BOLSA_SUGG.map(([sec,name,pri,qty,note],i)=>['bolsa/'+newId(),{sec,name,pri,qty,note,done:false,ord:i}]))).then(()=>toast(`${BOLSA_SUGG.length} itens na lista`));
A.bolsaTog=id=>{const i=(S.bolsa||[]).find(x=>x.id===id);if(!i)return;const done=!i.done;
 return w(store.set('bolsa/'+id,{...strip(i),done})).then(()=>{const t=bolsaStats(S.bolsa);if(done&&t.ess&&t.essDone===t.ess&&S.bolsa.filter(x=>x.pri==='e').some(x=>x.id===id))toast('Todos os essenciais na bolsa!')})};
function bolsaForm(i){return`${fld('Item',`<input name="name" id="bo-n" value="${esc(i.name||'')}" required maxlength="80" placeholder="Ex.: body de manga longa">`)}
 ${fld('Grupo',`<select name="sec" id="bo-s">${BOLSA_SEC.map(([k,n])=>`<option value="${k}"${(i.sec||'mae')===k?' selected':''}>${n}</option>`).join('')}</select>`)}
 <div class="fld"><span>Prioridade</span>${seg('pri',Object.entries(BPRI).map(([k,v])=>[k,v[0]]),i.pri||'r')}</div>
 <div class="frow">${fld('Quantidade',`<input type="number" name="qty" id="bo-q" min="1" max="99" inputmode="numeric" value="${+i.qty||1}">`)}<label class="switch"><span class="tx">Já está na bolsa</span><input type="checkbox" name="done"${i.done?' checked':''}></label></div>
 ${fld('Observação',`<input name="note" id="bo-o" value="${esc(i.note||'')}" maxlength="120" placeholder="Ex.: tamanho RN, confirmar com o hospital">`)}`}
const bolsaFrom=fd=>{const name=(fd.name||'').trim();if(!name){toast('Informe o nome do item.',true);return null}return{name,sec:fd.sec,pri:fd.pri||'r',qty:Math.max(1,Math.min(99,+fd.qty||1)),note:(fd.note||'').trim(),done:fd.done==='on'}};
A.bolsaAdd=sec=>openModal({title:'Novo item da bolsa',body:bolsaForm({sec:sec||'mae'}),onSave:async fd=>{const o=bolsaFrom(fd);if(!o)return false;await w(store.set('bolsa/'+newId(),{...o,ord:Date.now()}));toast('Item adicionado')}});
A.bolsaEdit=id=>{const i=(S.bolsa||[]).find(x=>x.id===id);if(!i)return;openModal({title:'Editar item',body:bolsaForm(i),
 onSave:async fd=>{const o=bolsaFrom(fd);if(!o)return false;await w(store.set('bolsa/'+id,{...strip(i),...o}));toast('Salvo')},onDelete:async()=>{await w(store.del('bolsa/'+id));toast('Item apagado')}})};
A.bolsaReset=()=>openModal({title:'Desmarcar tudo?',saveLabel:'Desmarcar',body:'<p>Todos os itens voltam para "falta pôr". Útil para arrumar uma segunda bolsa ou recomeçar. A lista continua igual.</p>',
 onSave:async()=>{const L=(S.bolsa||[]).filter(i=>i.done);await w(store.setMany(L.map(i=>['bolsa/'+i.id,{...strip(i),done:false}])));toast('Tudo desmarcado')}});
A.bolsaShare=async()=>{const L=(S.bolsa||[]).filter(i=>!i.done);if(!L.length){toast('Nada faltando!');return}
 const t='Falta pôr na bolsa maternidade:\n'+BOLSA_SEC.map(([k,n])=>{const x=L.filter(i=>i.sec===k);return x.length?`\n${n}\n`+x.map(i=>`• ${i.name}${+i.qty>1?' ×'+i.qty:''}${i.pri==='e'?' (essencial)':''}`).join('\n'):''}).join('\n');
 try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);toast('Lista copiada. Cole no WhatsApp.')}catch(e){toast('Não deu para copiar aqui.',true)}};
