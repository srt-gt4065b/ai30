"use strict";
const courseSize=30;
const homeView=!new URLSearchParams(location.search).has("lesson");
const partNotes=[
  "AI의 작동 방식을 비교하고, 맡길 일과 직접 확인할 일을 정합니다.",
  "소개 페이지에 동작을 더해 세 문항짜리 퀴즈를 만듭니다.",
  "게임의 오류를 재현하고 버전을 기록한 뒤 웹에 배포합니다.",
  "누구의 점수인지 확인하고 두 화면의 기록을 연결합니다.",
  "순위가 바뀌는 게임에 AI 도우미를 붙이고 한 포털에 모읍니다.",
  "브라우저·외부 도구·검토 스킬을 활용해 포털의 운영 조건을 점검합니다."
];
function courseStatus(n){
  try{
    const prefix=classroomRecords.prefix+String(n).padStart(2,"0")+"-";
    const passed=JSON.parse(localStorage.getItem(prefix+"passed"));
    const scenes=new Set(Array.isArray(passed)?passed.filter(i=>Number.isInteger(i)&&i>=0&&i<4):[]);
    const submitted=JSON.parse(localStorage.getItem(prefix+"submitted"))===true || localStorage.getItem(prefix+"earned")==="true";
    return scenes.size+Number(submitted);
  }catch{return 0}
}
function renderCourseHome(){
  const layout=$("courseHome"),list=$("courseParts");
  document.title="하루 5분 AI Lab · 30차시 통합 강의실";
  $("top").hidden=true;layout.hidden=false;
  let last=0;try{last=Number(localStorage.getItem(classroomRecords.prefix+"last-lesson"))}catch{}
  const numbers=Array.from({length:courseSize},(_,i)=>i+1);
  const completed=numbers.filter(n=>courseStatus(n)===5).length;
  const target=last>=1 && last<=courseSize && courseStatus(last)<5 ? last : numbers.find(n=>courseStatus(n)<5)||1;
  $("courseProgress").textContent=completed+" / 30강 완료";
  $("courseMeter").value=completed;
  const start=$("courseStart");start.href=route(target);
  start.textContent=completed===courseSize?"1강부터 복습하기":last||completed?target+"강 이어서 학습":"1강부터 시작하기";
  list.replaceChildren();
  sections.forEach(([name,...topics],idx)=>{
    const card=element("section",undefined,"partCard"),h=element("div",undefined,"partHeading");
    const begin=idx*5+1,end=begin+4,range=element("p",begin+"–"+end+"강","partRange");
    h.append(range,element("h2",name),element("p",partNotes[idx],"partNote"));
    const ol=element("ol");ol.start=begin;
    topics.forEach((_,j)=>{
      const n=begin+j,li=element("li"),a=element("a"),count=courseStatus(n);
      a.href=route(n);a.append(element("span",String(n).padStart(2,"0"),"lessonNum"),element("span",titleOf(n)));
      if(count){const badge=element("small",count===5?"완료":count+"/5","lessonState");badge.setAttribute("aria-label",count===5?"학습 완료":"진도 "+count+"/5");a.append(badge)}
      li.append(a);ol.append(li)
    });card.append(h,ol);list.append(card)
  });
}
