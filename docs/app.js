"use strict";
const $ = id => document.getElementById(id);
const requested=Number(new URLSearchParams(location.search).get("lesson"));
const lessonId=Object.hasOwn(lessons,requested)?requested:1;
const lesson=lessons[lessonId];
const suffix=String(lessonId).padStart(2,"0");
const storagePrefix=classroomRecords.prefix+suffix+"-";
const route=n=>"?lesson="+n;
const safeRead = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback; }
  catch { return fallback; }
};
function save(key,value) {
  try { localStorage.setItem(storagePrefix + key,JSON.stringify(value)); return true; }
  catch { return false; }
}
function element(tag, text, className) {
  const node=document.createElement(tag);
  if(text !== undefined) node.textContent=text;
  if(className) node.className=className;
  return node;
}
function button(text, handler, cls) {
  const node=element("button",text,cls);
  node.type="button"; node.addEventListener("click",handler); return node;
}
const sections=[
  ["AI를 이해하고 일을 맡기는 법","AI는 어떻게 여기까지 왔을까","AI의 가치는 답변 다음에 생긴다","AI에게 일을 잘 맡기는 요청법","그럴듯한 답과 쓸 수 있는 답 구별하기","AI가 코딩하는데 개발 개념은 왜 배울까"],
  ["말로 웹페이지와 게임 만들기","세 프로그래밍 언어의 역할","HTML로 소개 페이지 만들기","CSS와 JavaScript로 꾸미고 움직이기","바이브코딩으로 요청하고 수정하기","세 문항 퀴즈게임 완성하기"],
  ["고치고 보관하고 인터넷에 올리기","오류 재현과 설명","Git으로 기록하고 복원하기","게임 배포와 휴대폰 접속","브라우저 저장과 공유 데이터베이스","Firebase와 Realtime Database"],
  ["로그인과 실시간 데이터 연결","사용자 인증","인증과 권한","SDK와 API로 웹 연결","연습 기록 저장","두 화면 실시간 동기화"],
  ["실시간 게임에서 AI 학습도우미까지","서버 점수와 순위표","서버에서 AI API 호출","오답을 설명하는 학습도우미","기록을 읽고 문제를 고르는 에이전트","게임과 도우미를 포털로 모으기"],
  ["AI에게 도구와 작업 방법 연결하기","Claude Code와 Chrome","MCP로 외부 도구 연결","스킬로 검토 절차 재사용","Supabase로 데이터 관계 읽기","교육 포털 운영 점검"]
];
function titleOf(n){
  return lessons[n]?.title || sections[Math.floor((n-1)/5)][1+(n-1)%5];
}
sections.forEach(([name,...names],i)=>{
  const details=element("details");details.open=i===Math.floor((lessonId-1)/5);
  details.append(element("summary",(i+1)+"부　"+name));
  const list=element("ol");list.start=i*5+1;
  names.forEach((name,j)=>{
    const n=i*5+j+1,li=element("li");
    if(n===1 || Object.hasOwn(lessons,n)){const a=element("a",titleOf(n));a.href=route(n);
      if(n===lessonId){a.setAttribute("aria-current","page");a.append(" · 현재 강의")}li.append(a)}
    else li.append(name+" · 예정");
    list.append(li);
  });
  details.append(list);$("outline").append(details);
});
const nextLesson=lessonId+1;
const nextBox=document.querySelector(".next");
if(lessonId<courseSize){
  const nextTitle=element("a",String(nextLesson).padStart(2,"0")+"　"+titleOf(nextLesson));
  nextTitle.href=route(nextLesson);
  nextBox.replaceChildren(element("p","다음 강의","eyebrow"),nextTitle);
}else{
  const home=element("a","전체 진도와 복습할 강의 보기");home.href="./";
  nextBox.replaceChildren(element("p","마지막 강의","eyebrow"),home);
}
if(lessonId>1){const prev=element("a","이전 강의 · "+titleOf(lessonId-1),"prevLesson");prev.href=route(lessonId-1);nextBox.append(prev)}
if(lesson){
  const select=s=>document.querySelector(s);
  document.title=lesson.title+" · 하루 5분 AI Lab";
  const part=Math.floor((lessonId-1)/5);
  select(".crumb").textContent="전체 과정　/　"+(part+1)+"부 · "+sections[part][0];
  select(".kicker").textContent="제"+lessonId+"강　/　30강";select("#cover h1").textContent=lesson.title;
  select("#play small").textContent="0:"+lesson.duration;
  select("#learn .eyebrow").textContent="제"+lessonId+"강 개념 실습";select("#learn h2").textContent=lesson.heading;
  select("#learn h2 + p").textContent=lesson.intro;
  select(".route li small").textContent=lesson.hook;select('[data-go="learn"]').textContent="네 장면 실습하기";
  select("#work h2").textContent=lesson.mission;select("#work h2 + p").textContent="실습을 마치면 아래 칸에 자신의 사례를 적어 보세요. 작성한 미션은 이 브라우저에 저장하거나 파일로 내려받을 수 있습니다.";
  select("#work .example").remove();
}
$("mapBtn").onclick=()=>homeView?$("partsTitle").scrollIntoView({block:"start"}):$("toc").showModal();
$("closeMap").onclick=()=>$("toc").close();
const movie=$("movie");
if(!homeView) movie.src=lesson?"media/hook"+suffix+".mp4":"hook.mp4";movie.setAttribute("aria-label","제"+lessonId+"강 후크영상");
$("play").onclick=async()=>{movie.hidden=false;$("cover").hidden=true;try{await movie.play()}catch{movie.focus()}};
function openTab(id,scroll=true) {
  document.querySelectorAll(".pane").forEach(p=>p.hidden=p.id!==id);
  document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tab===id)));
  if(scroll)document.querySelector(".tabs").scrollIntoView({block:"start"});
}
document.querySelectorAll("[data-tab],[data-go]").forEach(b=>b.onclick=()=>openTab(b.dataset.tab||b.dataset.go));
const scenes=lesson?.scenes || [
 {tab:"규칙",title:"표현이 바뀌면 규칙은 어떻게 반응할까요?",concept:"1956년 다트머스 연구 모임은 AI 연구의 출발점 중 하나였습니다. 규칙 기반 시스템에서는 사람이 조건과 처리 방법을 적습니다.",sample:"분류 규칙　문장에 ‘수강 신청’이 있으면 학사 문의로 보냅니다.",challenge:"이 규칙이 학사 문의로 보내는 문장을 골라보세요.",options:["과목을 바꾸고 싶어요","수강 신청 기간이 궁금해요"],correct:1,feedback:["실행 결과 · 미분류. 뜻은 학사 문의지만 정해 둔 표현이 빠졌습니다. 다른 문장을 눌러 보세요.","실행 결과 · 학사 문의. ‘수강 신청’이 문장에 들어 있습니다."]},
 {tab:"학습",title:"예시에서 배운 분류기도 틀릴 수 있을까요?",concept:"머신러닝은 정답을 붙인 예시에서 패턴을 배웁니다. 딥러닝은 여러 층의 신경망을 사용하는 머신러닝의 한 방법입니다.",sample:"가상 검토 기록　① ‘수강을 바꾸고 싶어요’ → 학사 문의　② ‘온라인 강의에 로그인이 안 돼요’ → 학사 문의",challenge:"사람이 기술 지원으로 바로잡아야 할 예측을 고르세요.",options:["① 수강 변경","② 로그인 실패"],correct:1,feedback:["수강 변경은 학사 문의로 알맞게 분류됐습니다. 두 번째 요청의 문제를 살펴보세요.","로그인 실패는 접속 문제입니다. 학습한 표현과 실제 요청이 달라지면 예측을 사람이 바로잡아야 합니다."]},
 {tab:"생성",title:"잘 쓴 공지에서 어떤 문장을 확인해야 할까요?",concept:"생성형 AI는 메모를 읽고 새 문장을 만들 수 있습니다. 아래는 메모로 공지를 만들었을 때 나올 수 있는 초안입니다.",sample:"원본 메모　금요일 오후 2시, 회의실 B에서 모임.\n공지 초안　금요일 오후 2시에 회의실 B에서 만나요. 주차는 무료입니다.",challenge:"보내기 전에 따로 확인해야 할 내용을 누르세요.",options:["모임 시간","회의실","무료 주차"],correct:2,feedback:["오후 2시는 원본에 있습니다. 초안에서 새로 등장한 내용을 찾아보세요.","회의실 B는 원본과 일치합니다. 추가된 안내가 하나 있습니다.","무료 주차는 원본에 없습니다. 담당자에게 확인하거나 해당 문장을 뺀 뒤 공지를 보낼 수 있습니다."]},
 {tab:"도구 실행",title:"어떤 기록을 읽어야 다음 문제를 고를까요?",concept:"외부 도구가 연결되면 모델은 허용된 기록을 조회하고 그 결과를 다음 행동에 쓸 수 있습니다. 여기서는 가상 학습 기록으로 조회 과정을 체험합니다.",sample:"가상 학습자 ‘민트’에게 취약한 영역의 문제 한 개를 추천하려 합니다.",challenge:"판단에 필요한 도구를 골라 실행하세요.",options:["오늘 날짜 조회","영역별 학습 기록 조회"],correct:1,feedback:["날짜만으로는 어느 영역을 어려워하는지 알기 어렵습니다. 다른 도구를 골라보세요.","조회 결과 · 분류 3/3, 생성 1/3, 도구 실행 2/3. 정답률이 가장 낮은 ‘생성’ 영역에서 다음 문제를 고릅니다."]}
];
const lab=lessonId>=21?advancedLab(lessonId):lessonId>=11?courseLab(lessonId):(lesson?.lab?makeLab(lesson.lab):null);
let scene=0;
const done=new Set((safeRead("passed",[])||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<4));
let submitted=safeRead("submitted",false) || safeRead("earned",false);
const lastAnswer=Array(4).fill(null);
function progress(){
  $("sceneCount").textContent="성공한 장면 "+done.size+" / 4";
  $("missionState").textContent=submitted?"미션 제출 완료":(lesson?lesson.mission:"업무 3개와 확인할 점");
  const count=done.size+Number(Boolean(submitted));$("progress").value=count;
  $("progressText").textContent=count===5?"제"+lessonId+"강 완료 · 5 / 5":"학습 진도 "+count+" / 5";
}
function renderScene(){
  const slot=$("labSlot");if(lab && (lesson.labAt===undefined || lesson.labAt===scene)){if(slot.firstChild!==lab)slot.replaceChildren(lab);slot.hidden=false}else slot.hidden=true;
  const s=scenes[scene], nav=$("steps"); nav.replaceChildren();
  scenes.forEach((item,i)=>{const b=button((done.has(i)?"✓ ":"")+item.tab,()=>{scene=i;renderScene()});b.setAttribute("aria-pressed",String(i===scene));nav.append(b)});
  const card=element("div",undefined,"card"),choices=element("div",undefined,"choices"),feedback=element("p",undefined,"feedback"),bottom=element("div",undefined,"bottom");
  feedback.setAttribute("role","status");
  const sample=element("p",s.sample,"sample");sample.style.whiteSpace="pre-line";
  card.append(element("h3",s.title),element("p",s.concept),sample,element("p",s.challenge),choices,feedback,bottom);
  const next=button(scene===3?"내 업무에 적용하기":"다음 장면",()=>{if(scene===3)openTab("work");else{scene++;renderScene()}}, "primary");
  next.hidden=!done.has(scene);bottom.append(next);
  function choose(i){
    lastAnswer[scene]=i;feedback.textContent=s.feedback[i];
    Array.from(choices.children).forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    if(i===s.correct){const first=!done.has(scene);done.add(scene);save("passed",[...done]);if(first)classroomRecords.queue(suffix,"scene"+scene);nav.children[scene].textContent="✓ "+s.tab;next.hidden=false;progress()}
  }
  s.options.forEach((option,i)=>choices.append(button(option,()=>choose(i))));
  $("demo").replaceChildren(card);
  if(lastAnswer[scene]!==null)choose(lastAnswer[scene]);
}
const saved=safeRead("rows",[]);
if(lesson){
  lesson.fields.forEach(([label,hint],i)=>{
    const wrap=element("label",label),field=element("textarea");
    field.placeholder=hint;field.value=saved[i]?.value||"";field.required=true;field.maxLength=750;field.dataset.key="value";
    wrap.append(field);$("rows").append(wrap);
  });
} else for(let i=0;i<3;i++){
  const field=element("fieldset");field.append(element("legend","업무 "+(i+1)));
  const row=saved[i]||{};
  for(const [key,label,example] of [["job","하는 일","예: 고객 문의 나누기"],["role","AI의 역할",""],["check","사람이 확인할 점","예: 환불 요청을 배송 문의로 분류했는지 확인"]]){
    const wrap=element("label",label),input=element(key==="role"?"select":"input");
    if(key==="role"){for(const val of ["","분류","생성","도구 실행"]){const opt=element("option",val||"역할 선택");opt.value=val;input.append(opt)}}
    else{input.maxLength=160;input.placeholder=example}
    input.required=true;input.dataset.key=key;input.value=row[key]||"";wrap.append(input);field.append(wrap);
  }$("rows").append(field);
}
function readRows(){return Array.from($("rows").children,field=>Object.fromEntries(Array.from(field.querySelectorAll("[data-key]"),el=>[el.dataset.key,el.value.trim()])))}
$("mission").oninput=()=>{submitted=classroomRecords.connected && safeRead("earned",false);save("submitted",false);save("rows",readRows());$("saveMsg").textContent="작성 중";progress()};
$("mission").onsubmit=e=>{e.preventDefault();const rows=readRows();if(rows.some(row=>lesson?!row.value:(!row.job||!row.check))){ $("saveMsg").textContent="각 항목에 내용을 입력해 주세요.";return}const kept=save("rows",rows)&&save("submitted",true);submitted=true;if(classroomRecords.connected){save("earned",true);classroomRecords.queue(suffix,"mission")}progress();$("saveMsg").textContent=kept?(lesson?"제"+lessonId+"강 미션을 저장했습니다.":"세 업무를 저장했습니다. 다음 강의에서 가장 자주 하는 일 하나를 골라보세요."):"현재 창에 기록했습니다. 내려받기로 보관하세요."};
$("download").onclick=()=>{
  const rows=readRows();
  const notes=rows.map((r,i)=>lesson?lesson.fields[i][0]+"　"+r.value:(i+1)+". "+r.job+" · "+r.role+"\n확인할 점　"+r.check);
  downloadFile("제"+lessonId+"강_내업무미션.txt","제"+lessonId+"강 "+titleOf(lessonId)+"\n\n"+notes.join("\n\n"),"text/plain;charset=utf-8");
};
const preset=lesson?.video || {id:"du1B6633-hU",title:"예시에서 배운다는 건 어떤 뜻일까?",note:"KodeKloud · 영어 · 5분 25초부터 8분 40초까지 머신러닝의 뜻을 살펴보세요.",start:325};
function valid(v){return v&&/^[\w-]{11}$/.test(v.id)&&typeof v.title==="string"&&v.title.length>0}
let imported=[];try{imported=JSON.parse(new URLSearchParams(location.hash.slice(1)).get("videos")||"[]")}catch{}
let videos=[...new Map([preset,...safeRead("videos",[]),...(Array.isArray(imported)?imported:[])].filter(valid).map(v=>[v.id,v])).values()].slice(0,8);
function renderVideos(){
  $("videos").replaceChildren();videos.forEach(v=>{const card=element("div",undefined,"resource"),link=element("a","YouTube에서 열기");
    link.href="https://www.youtube.com/watch?v="+v.id+"&t="+(Number(v.start)||0);link.target="_blank";link.rel="noopener noreferrer";
    const play=button("여기서 보기",()=>{const player=element("iframe");player.src="https://www.youtube-nocookie.com/embed/"+v.id+"?start="+(Number(v.start)||0);player.title=v.title;player.allowFullscreen=true;card.append(player);play.hidden=true},"quiet");
    card.append(element("h3",v.title),element("p",String(v.note||"")),play,link);$("videos").append(card);
  })
}
$("addVideo").onsubmit=e=>{e.preventDefault();let id="";try{const u=new URL($("vUrl").value);if(["youtube.com","www.youtube.com","m.youtube.com"].includes(u.hostname))id=u.searchParams.get("v")||u.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})/)?.[1];if(u.hostname==="youtu.be")id=u.pathname.slice(1)}catch{}
 const v={id,title:$("vTitle").value.trim(),note:$("vNote").value.trim()};
 if(!valid(v)||!id){$("vidMsg").textContent="YouTube 영상 주소와 제목을 확인해 주세요.";return}
 if(videos.some(item=>item.id===id)||videos.length>=8){$("vidMsg").textContent="이미 추가한 영상이거나 목록이 가득 찼습니다.";return}videos.push(v);const stored=save("videos",videos);renderVideos();e.target.reset();$("vidMsg").textContent=stored?"이 기기의 관련 영상 목록에 추가했습니다.":"현재 창의 관련 영상 목록에 추가했습니다."};
$("share").onclick=async()=>{const u=new URL(location.href);u.hash=new URLSearchParams({videos:JSON.stringify(videos.slice(1))}).toString();try{await navigator.clipboard.writeText(u.href);$("vidMsg").textContent="영상 목록을 포함한 강의 주소를 복사했습니다."}catch{$("vidMsg").textContent=u.href}};
if(homeView){
  renderCourseHome();
  window.addEventListener("pageshow",event=>{if(event.persisted)renderCourseHome()});
}else{
  try{localStorage.setItem(classroomRecords.prefix+"last-lesson",String(lessonId))}catch{}
  renderScene();renderVideos();progress();
}

window.addEventListener("recordsloaded",()=>{if(homeView){renderCourseHome();return;}for(const i of safeRead("passed",[]))done.add(i);submitted=submitted||safeRead("earned",false);renderScene();progress()});
classroomRecords.setup();
