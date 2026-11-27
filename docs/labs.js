"use strict";
function makeLab(kind) {
  const box=element("section",undefined,"lab");
  const title=element("h3"), controls=element("div",undefined,"labControls");
  const result=element("div",undefined,"labResult");
  result.setAttribute("aria-live","polite");
  box.append(title,controls,result);
  function input(label,value,opts={}) {
    const wrap=element("label",label), field=element(opts.choices?"select":"input");
    if(opts.choices) opts.choices.forEach((v,i)=>{const option=element("option",v);option.value=String(i);field.append(option)});
    else {field.type=opts.number?"number":"text";if(opts.number){field.min=0;field.max=opts.max||9999;field.step="any"}else field.maxLength=500;}
    field.value=value;wrap.append(field);controls.append(wrap);return field;
  }
  if(kind==="time" || kind==="mean"){
    const timing=kind==="time"; title.textContent=timing?"검토 시간까지 넣어보기":"두 점수의 평균 계산기";
    const labels=timing?["수작업 시간(분)","AI 초안 시간(분)","검토·수정 시간(분)"]:["첫 번째 점수","두 번째 점수"];
    const fields=labels.map((label,i)=>input(label,(timing?[24,4,8]:[60,80])[i],{number:true,max:timing?9999:100}));
    function calculate(){
      if(fields.some(f=>!f.value||!f.checkValidity())){result.textContent=timing?"0~9999 사이의 분을 모두 입력하세요.":"0~100 사이의 점수를 모두 입력하세요.";return}
      const [a,b,c]=fields.map(f=>Number(f.value)),fmt=n=>Number(n.toFixed(2));
      const diff=fmt(a-b-c);
      result.textContent=timing?("AI 작업 합계 "+fmt(b+c)+"분 · "+(diff<0?Math.abs(diff)+"분 더 걸림":diff===0?"걸린 시간 동일":diff+"분 절약")):"("+a+" + "+b+") ÷ 2 = "+fmt((a+b)/2)+"점";
    }
    controls.oninput=calculate; calculate();
  }
  if(kind==="score"){
    title.textContent="저장 방식에 따른 점수판 실험";
    const mode=input("점수 보관 방식",0,{choices:["화면에만 보관","이 브라우저에 저장"]});
    let points=0;const display=element("strong");
    const draw=()=>{display.textContent="현재 "+points+"점"};
    const restore=()=>{points=mode.value==="1"?safeRead("labScore",0):0;draw()};
    mode.onchange=restore;
    result.append(display,element("p","1점을 올린 뒤 ‘다시 불러오기’를 눌러 보세요. 같은 동작을 두 보관 방식으로 비교합니다."),
      button("1점 올리기",()=>{points++;if(mode.value==="1")save("labScore",points);draw()},"primary"),
      button("다시 불러오기",restore,"quiet"),button("시험 점수 초기화",()=>{points=0;if(mode.value==="1")save("labScore",0);draw()},"quiet"));draw();
  }
  if(kind==="page"){
    title.textContent="소개 페이지 편집기";
    const prior=safeRead("pageLab",{}),head=input("대표 제목",prior.head??"우리 팀 안내"),body=input("소개 문장",prior.body??"첫날 필요한 준비물을 알아봅니다."), caption=input("링크 이름",prior.caption??"자료 보기"),url=input("자료 주소",prior.url??"https://example.org/");
    const code=element("pre"),preview=element("div",undefined,"miniPage"), note=element("p");
    const exportBtn=button("소개 페이지 내려받기",()=>{
      const doc=document.implementation.createHTMLDocument(head.value);doc.documentElement.lang="ko";
      const meta=doc.createElement("meta");meta.setAttribute("charset","utf-8");doc.head.prepend(meta);
      const viewport=doc.createElement("meta");viewport.name="viewport";viewport.content="width=device-width,initial-scale=1";doc.head.append(viewport);
      doc.body.append(...Array.from(preview.children,n=>n.cloneNode(true)));
      downloadFile("내_소개_페이지.html","<!doctype html>\n"+doc.documentElement.outerHTML,"text/html;charset=utf-8");
    },"quiet");
    function refresh(){
      let target;try{const u=new URL(url.value);if(["https:","http:"].includes(u.protocol))target=u.href}catch{}
      const h=element("h1",head.value),p=element("p",body.value),a=element("a",caption.value);
      if(target){a.href=target;a.target="_blank";a.rel="noopener noreferrer"}
      preview.replaceChildren(h,p,a);code.textContent=[h.outerHTML,p.outerHTML,a.outerHTML].join("\n");note.textContent=target?"미리보기에서 링크를 눌러 목적지를 확인하세요.":"http 또는 https로 시작하는 자료 주소를 입력하세요.";
      exportBtn.disabled=!target||[head,body,caption].some(x=>!x.value.trim());
      save("pageLab",{head:head.value,body:body.value,caption:caption.value,url:url.value});
    }
    result.removeAttribute("aria-live");result.append(preview,code,note,exportBtn);controls.oninput=refresh;refresh();
  }
  if(kind==="toggle"){
    title.textContent="버튼 실험대";
    const color=input("버튼 색",0,{choices:["초록","보라"]}),action=input("클릭 동작",0,{choices:["항상 열기","열고 닫기"]});
    const message=element("p","해설 · CSS는 표현을, JavaScript는 클릭 뒤 동작을 정합니다."),log=element("p");
    const test=button("해설 보기",()=>{message.hidden=action.value==="0"?false:!message.hidden;update()}, "primary");
    function update(){test.style.background=color.value==="0"?"#08634e":"#5e4592";test.textContent=!message.hidden&&action.value==="1"?"해설 닫기":"해설 보기";test.setAttribute("aria-expanded",String(!message.hidden));log.textContent="현재 상태 · "+(message.hidden?"닫힘":"열림")}
    function reset(){message.hidden=true;update()}color.onchange=update;action.onchange=reset;
    result.append(test,message,log,button("처음 상태로",reset,"quiet"));reset();
  }
  if(kind==="revision"){
    title.textContent="모바일 수정안 비교";
    const width=input("시험 화면 폭",0,{choices:["좁게","넓게"]}),version=input("수정안",0,{choices:["A · 한 줄 고정","B · 줄바꿈 허용"]});
    const frame=element("div",undefined,"device"),log=element("p");let scored=false;
    const test=button("정답 제출 · 이 선택지의 끝 글자까지 읽을 수 있나요?",()=>{scored=true;update()},"primary");frame.append(test);
    function update(){frame.style.maxWidth=width.value==="0"?"12rem":"100%";test.style.whiteSpace=version.value==="0"?"nowrap":"normal";test.style.textOverflow="ellipsis";test.style.overflow="hidden";test.disabled=scored;log.textContent="시험 점수 "+Number(scored)+"점 · 같은 보기의 중복 채점은 한 번으로 제한합니다."}
    controls.onchange=update;result.append(frame,log,button("점수 초기화",()=>{scored=false;update()},"quiet"));update();
  }
  if(kind==="quiz") buildQuiz(box,controls,result,title);
  return box;
}
function downloadFile(name,content,type){
  const url=URL.createObjectURL(new Blob([content],{type}));const link=element("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
function buildQuiz(box,controls,stage,title){
  title.textContent="내 세 문항 퀴즈게임";
  const defaults=[
    {q:"HTML에서 대표 제목을 나타내는 요소는?",a:["h1","p"],key:0,why:"h1은 페이지의 대표 제목을 표시합니다."},
    {q:"버튼 배경색을 바꾸는 역할은?",a:["JavaScript 클릭 처리","CSS 스타일"],key:1,why:"CSS로 배경색과 글자 크기 등을 정합니다."},
    {q:"같은 문항을 두 번 제출한 경우 올바른 점수는?",a:["정답당 한 번만 1점","제출할 때마다 1점"],key:0,why:"한 문항은 한 번만 채점해야 총점이 문항 수를 넘지 않습니다."}
  ];
  let items=safeRead("quizItems",defaults);
  let at=0,score=0,chosen=null,graded=false;
  const editor=element("details"),summary=element("summary","세 문항 편집"),form=element("form"),msg=element("p");msg.setAttribute("role","status");editor.append(summary,form);box.append(editor);
  function start(){at=0;score=0;chosen=null;graded=false;render()}
  function render(){
    stage.replaceChildren();
    if(at===items.length){stage.append(element("h4","게임 완료 · "+score+" / 3점"),button("다시 시작",start,"primary"));return}
    const item=items[at], state=element("p","문항 "+(at+1)+" / 3 · 점수 "+score+"점"),choices=element("div",undefined,"choices"),feedback=element("p");
    const submit=button("답 제출",()=>{
      if(chosen===null){feedback.textContent="먼저 보기를 하나 골라 주세요.";return}
      if(graded)return;graded=true;if(chosen===item.key)score++;
      render();
    },"primary");
    item.a.forEach((answer,i)=>{const pick=button(answer,()=>{chosen=i;render()});pick.disabled=graded;pick.setAttribute("aria-pressed",String(chosen===i));choices.append(pick)});
    stage.append(state,element("h4",item.q),choices,feedback);
    if(graded){feedback.textContent=(chosen===item.key?"정답입니다. ":"정답은 ‘"+item.a[item.key]+"’입니다. ")+item.why;
      stage.append(button(at===2?"최종 결과":"다음 문항",()=>{at++;chosen=null;graded=false;render()},"primary"))}
    else stage.append(submit);
  }
  const fields=items.map((item,i)=>{
    const group=element("fieldset");group.append(element("legend","문항 "+(i+1)));form.append(group);
    function field(label,val,choices){const wrap=element("label",label),node=element(choices?"select":"input");if(choices)choices.forEach((v,j)=>{const opt=element("option",v);opt.value=j;node.append(opt)});node.value=val;node.required=true;node.maxLength=200;wrap.append(node);group.append(wrap);return node}
    return [field("질문",item.q),field("보기 1",item.a[0]),field("보기 2",item.a[1]),field("정답",item.key,["보기 1","보기 2"]),field("해설",item.why)];
  });
  const apply=element("button","저장하고 새 게임 시작","primary");form.append(apply,msg);
  form.onsubmit=e=>{e.preventDefault();const next=fields.map(row=>{const [q,a,b,k,why]=row.map(n=>n.value.trim());return {q,a:[a,b],key:Number(k),why}});
    if(next.some(x=>!x.q||!x.why||x.a.some(v=>!v)||x.a[0]===x.a[1])){msg.textContent="질문과 해설을 채우고 서로 다른 보기 두 개를 입력하세요.";return}
    items=next;const kept=save("quizItems",items);editor.open=false;start();stage.prepend(element("p",kept?"편집한 세 문항을 저장했습니다.":"편집한 세 문항을 이 창에 적용했습니다."));};
  start();
}
