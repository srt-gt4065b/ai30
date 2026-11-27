"use strict";
function advancedLab(n){
  const root=element("section",undefined,"lab"),controls=element("div",undefined,"labControls"),actions=element("div",undefined,"labActions"),out=element("div",undefined,"labResult");
  const names=["두 화면 순위표","힌트 요청 경로","오답 설명 만들기","기록으로 복습 문제 고르기","세 도구가 있는 포털","버튼의 도착지 검사","도구 호출 기록","두 문항에 검토 스킬 적용","참가자별 응시 횟수","첫 운영 리허설"];
  root.append(element("h3",names[n-21]),element("p","브라우저 안의 연습 데이터로 실행합니다. 외부 계정이나 API 키는 필요하지 않습니다."),controls,actions,out);
  out.setAttribute("role","status");
  function choose(label,items){
    const wrap=element("label",label),s=element("select");
    items.forEach((name,i)=>{const opt=element("option",name);opt.value=String(i);s.append(opt)});
    wrap.append(s);controls.append(wrap);return s;
  }
  const act=(name,fn)=>actions.append(button(name,fn,"quiet"));
  function show(title,...lines){out.replaceChildren(element("h4",title),...lines.map(t=>element("p",t)))}
  function panels(pairs){
    const group=element("div",undefined,"simRows");
    pairs.forEach(([name,lines])=>{const panel=element("div",undefined,"simPanel");panel.append(element("strong",name));lines.forEach(line=>panel.append(element("p",line)));group.append(panel)});
    out.append(group);
  }
  if(n===21){
    const ans=choose("민트의 마지막 답",["참가자 고유 번호","닉네임"]);let applied=false,points=2;
    function board(message){
      const ranking=[["민트",points],["보라",3]].sort((a,b)=>b[1]-a[1]).map(([who,score],i)=>(i+1)+"위　"+who+" · "+score+"점");
      show(message,"문제　이름이 같은 참가자를 구별할 때 어떤 값을 쓸까요?　배점 2점");
      panels([["참가자 화면",ranking],["진행자 화면",ranking]]);
    }
    act("답 제출",()=>{if(applied)return board("이미 제출한 답입니다. 점수는 한 번만 반영됩니다.");applied=true;const correct=ans.selectedIndex===0;if(correct)points+=2;board(correct?"정답 · 채점 후 두 순위표에 반영했습니다.":"오답 · 순위는 그대로입니다.")});
    act("다시 도전",()=>{applied=false;points=2;board("마지막 문제를 풀어 순위를 바꿔 보세요.")});board("현재 1위는 보라입니다.");
  }
  if(n===22){
    const user=choose("접속 상태",["로그인 전","로그인 후"]),service=choose("AI 서비스",["정상","응답 지연"]);let calls=0;
    act("힌트 요청",()=>{if(!user.selectedIndex)return show("로그인 후 이용해 주세요.","브라우저 → 서버 · 인증 확인에서 종료","AI 호출 누계 "+calls+"회");
      calls++;const ok=service.selectedIndex===0;show(ok?"힌트 · 두 표에서 같은 참가자 번호를 찾아보세요.":"힌트를 가져오는 중 시간이 초과됐습니다. 문제 풀기는 계속할 수 있습니다.","브라우저 → 서버 인증 확인 → AI "+(ok?"응답 → 브라우저":"응답 지연 → 오류 안내"),"AI 호출 누계 "+calls+"회")});
    show("문제　참가자 표와 응시 표를 어떻게 이을까요?","접속 상태를 바꿔 같은 힌트를 요청하세요.");
  }
  if(n===23){
    const answer=choose("고른 답",["로그인하면 친구 점수도 고칠 수 있다","본인 점수만 고칠 수 있다"]),source=choose("검토된 해설",["본인 기록만 수정할 수 있다","해설 비우기"]);
    act("설명 요청",()=>{if(source.selectedIndex)return show("근거를 확인해 주세요.","검토된 해설이 비어 있어 설명을 보류합니다.");
      show(answer.selectedIndex===0?"오답 · 로그인은 신원 확인입니다.":"정답 · 이 게임에서는 본인 기록만 수정합니다.","근거　로그인한 사용자는 자기 기록만 수정할 수 있다.",answer.selectedIndex===0?"친구의 점수를 바꿀 권한까지 생기지는 않습니다.":"다른 사람의 기록을 선택하면 같은 요청도 거절됩니다.")});
    show("문제　로그인한 민트가 수정할 수 있는 기록은?","답과 해설을 바꿔 보세요.");
  }
  if(n===24){
    const person=choose("연습 기록",["민트 · 채점 3/3, 권한 1/3","보라 · 채점 1/3, 권한 3/3","첫 방문 · 기록 없음"]);
    let record=null;
    person.onchange=()=>{record=null;show("새 참가자의 기록을 조회하세요.")};
    act("기록 조회 요청",()=>{record=person.selectedIndex;show("기록 도구가 응답했습니다.","① 모델 → 오답 기록 조회 요청","② 서버 → 본인 기록 조회",["③ 채점 오답 0건 · 권한 오답 2건","③ 채점 오답 2건 · 권한 오답 0건","③ 조회 성공 · 응시 기록 0건"][record])});
    act("다음 문제 추천",()=>{if(record===null)return show("추천에 사용할 기록을 먼저 조회하세요.");show(["추천 · 로그인한 사람이 친구 점수를 바꿀 수 있을까요?","추천 · 정답 버튼을 두 번 누르면 몇 점이어야 할까요?","첫 방문 · 기초 진단 문제부터 풀어 보세요."][record],["선택 근거　권한 영역에서 2번 틀렸습니다.","선택 근거　채점 영역에서 2번 틀렸습니다.","선택 근거　응시 이력이 없어 취약 영역을 판단할 수 없습니다."][record])});show("같은 요청을 서로 다른 기록에 시험해 보세요.");
  }
  if(n===25){
    let quiz=0,cards=0,hints=0;
    function tool(which){
      function draw(){const state=[quiz+"점",cards+"장 복습",hints+"회 열람"];show(["퀴즈","낱말 카드","오답 도우미"][which],"이 도구의 기록　"+state[which]);
        const label=["문제 · 2 + 1 = 3이다 (정답 제출)","카드 뒤집기 · UID의 뜻","‘로그인하면 모두 수정 가능’ 해설 보기"][which];
        out.append(button(label,()=>{if(which===0)quiz=1;if(which===1)cards=1;if(which===2)hints=1;draw();out.append(element("p",["채점 결과　정답 · 1점","카드 뒷면　사용자를 구별하는 고유 번호","해설　로그인과 수정 권한은 구별합니다."][which]))},"quiet"))}
      draw()
    }
    const home=()=>{show("포털 홈","도구를 골라 활동한 뒤 각 기록을 비교해 보세요.");panels([["퀴즈",[quiz+"점"]],["낱말 카드",[cards+"장 복습"]],["오답 도우미",[hints+"회 열람"]]])};
    ["퀴즈 열기","낱말 카드 열기","도우미 열기"].forEach((s,i)=>act(s,()=>tool(i)));act("포털 홈",home);home();
  }
  if(n===26){
    const link=choose("퀴즈 시작 버튼의 연결 대상",["cards.html","quiz.html"]);let target="cards.html";
    act("연결 수정 적용",()=>{target=link.options[link.selectedIndex].textContent;show("변경 사항을 적용했습니다.","‘퀴즈 시작’을 눌러 실제 도착지를 확인하세요.")});
    act("퀴즈 시작",()=>{const ok=target==="quiz.html";show(ok?"검사 통과":"도착지 불일치");panels([["기대 화면",["퀴즈 · 첫 문제"]],["실제 도착지",[target,ok?"퀴즈 · 첫 문제":"낱말 카드 · 첫 장"]]])});show("검사 목표　퀴즈 시작 → 퀴즈 첫 문제","현재 버튼을 직접 누른 뒤 연결 대상을 수정하세요.");
  }
  if(n===27){
    const connected=choose("MCP 연결",["연결됨","연결 끊김"]),op=choose("요청할 작업",["오답 기록 읽기","기록 수정"]),who=choose("조회 대상",["내 연습 계정","다른 계정"]);
    act("도구 호출",()=>{if(connected.selectedIndex)return show("호출 실패 · 연결되지 않았습니다.","반환된 자료 없음");
      if(op.selectedIndex)return show("실행 거절 · 읽기 전용 도구입니다.","수정된 기록 0건");
      if(who.selectedIndex)return show("조회 거절 · 내 계정만 읽을 수 있습니다.","반환된 자료 없음");
      show("응답 · 지난 게임의 오답은 2건입니다.","호출　오답 기록 읽기 / 내 연습 계정","반환　문제 2번, 문제 5번","검산　반환된 두 기록과 응답의 건수가 일치합니다.")});show("허용된 읽기 도구로 질문에 답해 보세요.");
  }
  if(n===28){
    const rules=choose("검토 스킬의 기준",["정답 근거 + 복수 정답","정답 근거 + 복수 정답 + 모호한 표현"]);
    act("두 문항 함께 검토",()=>{const expanded=rules.selectedIndex===1;
      show("같은 기준을 두 문항에 적용했습니다.","근거 문장　장비 반납 시 대여표를 제출한다.");
      panels([["A　반납할 때 내는 서류는?",["근거 확인 · 대여표","정답 수 · 1개",...(expanded?["모호한 표현 없음"]:[])]],["B　대체로 필요한 서류는?",["근거 확인 · 대여표","정답 수 · ‘대여표’와 ‘장비 대여표’가 겹침",...(expanded?["표현 확인 · ‘대체로’의 범위가 불분명"]:[])] ]])});
    show("문항 A와 B를 한 번에 검토해 보세요.","기준을 하나 추가한 뒤 같은 두 문항을 다시 검토합니다.");
  }
  if(n===29){
    const join=choose("기록을 묶는 기준",["이름","참가자 번호"]),keep=choose("결과에 담을 대상",["응시한 사람","전체 참가자"]);
    const people=[{id:"01",name:"민트"},{id:"02",name:"민트"},{id:"03",name:"보라"}],attempts=["01","02","01"];
    act("응시 횟수 조회",()=>{const counts=new Map();const key=p=>join.selectedIndex?p.id+" "+p.name:p.name;
      if(keep.selectedIndex)people.forEach(p=>counts.set(key(p),0));
      attempts.forEach(id=>{const k=key(people.find(p=>p.id===id));counts.set(k,(counts.get(k)||0)+1)});
      show("조회 결과",...Array.from(counts,([k,v])=>k+"　"+v+"회"),join.selectedIndex?"고유 번호가 다른 두 민트를 구별합니다.":"이름이 같은 두 민트의 기록이 합쳐졌습니다.")});
    show("두 표의 원본");panels([["참가자 표",people.map(p=>p.id+"　"+p.name)],["응시 표",attempts.map((id,i)=>"#"+(i+1)+"　참가자 "+id)]]);
  }
  if(n===30){
    const test=choose("시험 시나리오",["새 참가자 · 내 기록","새 참가자 · 다른 사람 기록","힌트 응답 지연","해설 근거 누락","호출 한도 도달"]);
    const outcomes=["내 기록 조회 성공 · 첫 문제 채점 가능","타인 기록 조회 거절 · 표시한 기록 0건","힌트 대기 종료 · 다음 문제 열기 가능","해설 보류 · 원문 확인 요청","추가 AI 호출 중지 · 기본 퀴즈 진행 가능"];
    const done=new Set(),names=Array.from(test.options,o=>o.textContent);
    act("시나리오 실행",()=>{const i=test.selectedIndex;done.add(i);show(outcomes[i],"점검 "+done.size+" / 5","확인한 항목　"+[...done].map(k=>names[k]).join(" / "))});
    act("시범 운영 판단",()=>{const missing=names.filter((_,i)=>!done.has(i));show(missing.length?"추가 점검이 필요합니다.":"다섯 시나리오를 모두 확인했습니다.",missing.length?"미확인　"+missing.join(" / "):"내 업무 미션에서 시범 인원, 호출 한도, 멈출 조건을 정해 보세요.")});show("시범 운영 전 다섯 조건을 시험해 보세요.");
  }
  return root;
}
