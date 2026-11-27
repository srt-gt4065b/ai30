"use strict";
function courseLab(n) {
  const root=element("section",undefined,"lab"), controls=element("div",undefined,"labControls"),
    actions=element("div",undefined,"labActions"), result=element("div",undefined,"labResult");
  result.setAttribute("role","status");
  const names=["채점 시험대","파일 복원 실험","배포 주소 시험","두 기기의 저장소","서비스 연결판","두 계정으로 로그인","접근 규칙 시험","점수 읽기","응시 기록장","두 화면 점수판"];
  root.append(element("h3",names[n-11]),controls,actions,result);
  if(n>=14) controls.before(element("p",n===19?"이 브라우저에 저장하는 모의 데이터베이스입니다.":"이 브라우저 안에서 실행하는 모의 실습입니다."));
  const show=(...lines)=>result.replaceChildren(...lines.map(line=>element("p",line)));
  const act=(label,fn)=>actions.append(button(label,fn,"quiet"));
  function pick(label,options){
    const wrap=element("label",label),sel=element("select");
    for(const item of options){const opt=element("option",item);opt.value=item;sel.append(opt)}
    wrap.append(sel);controls.append(wrap);return sel;
  }
  if(n===11){
    const version=pick("채점 버전",["오류 버전","수정 버전"]);let clicks=0,score=0;
    const display=()=>show("정답 클릭 "+clicks+"회　·　"+score+"점");
    function clear(){clicks=0;score=0;display()}
    version.onchange=clear;
    act("첫 문제 정답 누르기",()=>{clicks++;score=version.selectedIndex===0?score+2:1;display()});
    act("0점에서 다시 시작",clear);display();
  }
  if(n===12){
    let saved=false,today=false,good=true;
    const view=()=>show("index.html　"+(today?"오늘의 퀴즈":"어제의 퀴즈"),"quiz.js　"+(good?"정상 채점":"채점 중단"),"기준 커밋　"+(saved?"기본 채점 정상":"아직 없음"));
    const file=pick("복원할 파일",["quiz.js","index.html"]);
    act("정상 버전 커밋",()=>{if(today||!good)return show("먼저 처음부터 다시 시작해 정상 버전을 기록하세요.");saved=true;view()});
    act("오늘 수정 적용",()=>{if(!saved)return show("정상 버전을 먼저 커밋하세요.");today=true;good=false;view()});
    act("선택한 파일 복원",()=>{if(!saved)return show("저장한 기준 커밋이 없습니다.");if(file.selectedIndex===0)good=true;else today=false;view()});
    act("채점 시험",()=>{view();result.append(element("p",good?"정답 1회 → 1점":"정답 1회 → 버튼 무반응"))});
    act("처음부터",()=>{saved=false;today=false;good=true;view()});view();
  }
  if(n===13){
    const url=new URL("quiz-check.html",location.href).href,a=element("a","배포된 미니 퀴즈 열기 ↗","quiet");a.href=url;a.target="_blank";a.rel="noopener";actions.append(a);
    show("내 파일 경로 예시　quiz/index.html","이 퀴즈의 웹 주소　"+url,"다른 기기에서도 같은 사이트 접근 권한이 필요합니다.");
    act("웹 주소 복사",async()=>{try{await navigator.clipboard.writeText(url);show("복사했습니다. 휴대폰에서 같은 주소를 열어 보세요.",url)}catch{show("아래 주소를 선택해 복사하세요.",url)}});
  }
  if(n===14){
    const mode=pick("기록 위치",["화면 메모리","기기별 저장소","공유 저장소"]);
    let memory=null,local=null,shared=null,b=null;
    function display(){show("화면 A　"+(memory??"—"),"화면 B　"+(b??"—"))}
    function reset(){memory=local=shared=b=null;display()}
    mode.onchange=reset;
    act("A에서 3점 쓰기",()=>{memory="3점";if(mode.selectedIndex===1)local=memory;if(mode.selectedIndex===2)shared=memory;display()});
    act("A 새로고침",()=>{memory=[null,local,shared][mode.selectedIndex];display()});
    act("B에서 읽기",()=>{b=mode.selectedIndex===2?shared:null;display()});act("초기화",reset);display();
  }
  if(n===15){
    const task=pick("보낼 요청",["웹페이지 열기","사용자 UID 확인","참가자 점수 읽기"]),service=pick("서비스",["Hosting","Authentication","Realtime Database"]);
    act("요청 보내기",()=>{const i=task.selectedIndex;show(i===service.selectedIndex?["성공 · 오늘의 퀴즈 페이지를 받았습니다.","성공 · 민트의 UID는 u_047입니다.","성공 · scores/u_047의 값은 3입니다."][i]:"이 요청은 "+service.options[i].textContent+"에서 처리합니다. 목적지를 바꿔 보세요.")});show("요청과 목적지를 정해 보세요.");
  }
  if(n===16){
    const selectUser=id=>{const ok=save("demoUser",id);show(id==="out"?"로그아웃 · 점수를 보려면 로그인하세요.":"민트 · UID "+id+" · "+(id==="u_047"?1:3)+"점",ok?"이 브라우저에 접속 상태를 보관했습니다.":"접속 상태 저장을 사용할 수 없습니다.")};
    act("A로 로그인",()=>selectUser("u_047"));act("B로 로그인",()=>selectUser("u_092"));act("로그아웃",()=>selectUser("out"));
    const restore=()=>{const id=safeRead("demoUser","out");show(id==="out"?"로그아웃 · 표시할 점수가 없습니다.":"민트 · UID "+id+" · "+(id==="u_047"?1:3)+"점")};
    act("저장된 접속 상태 읽기",restore);restore();
  }
  if(n===17){
    const who=pick("요청자",["A","B","비로그인"]),owner=pick("기록 주인",["A","B"]),label=element("label","새 점수"),score=element("input");score.type="number";score.value="3";label.append(score);controls.append(label);
    const records={A:1,B:2};
    act("저장 시험",()=>{let msg="허용 · 저장했습니다.";const v=score.valueAsNumber;
      if(who.value==="비로그인")msg="거절 · 로그인해야 합니다.";
      else if(who.value!==owner.value)msg="거절 · 다른 사람의 기록입니다.";
      else if(!Number.isInteger(v)||v<0||v>3)msg="거절 · 0~3의 정수만 저장할 수 있습니다.";
      else records[owner.value]=v;
      show(msg,"A의 기록　"+records.A+"점　·　B의 기록　"+records.B+"점");
    });show("현재 기록　A 1점　·　B 2점");
  }
  if(n===18){
    const project=pick("프로젝트",["연습 A","연습 B"]),path=pick("경로",["내 기록","빈 경로","다른 사람 기록"]);
    act("한 번 읽기",()=>show(project.value+" · "+path.value,["읽기 성공 · "+(project.selectedIndex===0?3:1)+"점","읽기 성공 · 값 없음 (null)","읽기 거절 · 권한이 없습니다."][path.selectedIndex]));show("프로젝트와 읽을 경로를 선택하세요.");
  }
  if(n===19){
    const mode=pick("저장 방식",["고정 키로 덮어쓰기","매번 새 키로 추가"]),score=pick("점수",["1","2","3","0"]),key="attemptDemo";
    const read=()=>safeRead(key,{});
    function display(msg){const rows=Object.entries(read());show(msg,"응시 기록 "+rows.length+"건",...rows.map(([k,v])=>k+"　·　"+v+"점"))}
    act("이번 판 저장",()=>{const rows=read();const id=mode.selectedIndex===0?"current":crypto.randomUUID();rows[id]=Number(score.value);display(save(key,rows)?"저장을 마쳤습니다.":"브라우저 저장소에 쓸 수 없습니다.")});
    act("기록 다시 읽기",()=>display("저장된 응시를 읽었습니다."));act("쓰기 거절 시험",()=>display("모의 거절 · 이번 점수는 기록되지 않았습니다."));
    act("실습 기록 비우기",()=>display(save(key,{})?"실습 기록을 비웠습니다.":"삭제할 수 없습니다."));display("이 브라우저에 남은 기록입니다.");
  }
  if(n===20){
    const score=pick("A에 쓸 점수",["3","4","2","1"]);let a=safeRead("syncDemo",2),b=a,sub=true;
    function display(){show("화면 A　"+a+"점","화면 B　"+b+"점　·　"+(sub?"구독 중":"구독 해제"))}
    act("A 점수 변경",()=>{a=Number(score.value);save("syncDemo",a);if(sub)b=a;display()});
    act("B 한 번 읽기",()=>{b=a;display()});act("B 구독",()=>{sub=true;b=a;display()});act("구독 해제",()=>{sub=false;display()});
    window.addEventListener("storage",ev=>{if(ev.key!==storagePrefix+"syncDemo")return;a=safeRead("syncDemo",2);if(sub)b=a;display()});display();
  }
  return root;
}
