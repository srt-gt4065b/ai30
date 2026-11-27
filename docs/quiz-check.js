"use strict";
const local=document.getElementById("local"),web=document.getElementById("web"),result=document.getElementById("result");
function answer(correct){local.disabled=web.disabled=true;result.textContent=correct?"정답 · 1점입니다.":"0점 · 내 컴퓨터 경로는 다른 기기에서 열 수 없습니다."}
local.onclick=()=>answer(false);web.onclick=()=>answer(true);
document.getElementById("retry").onclick=()=>{local.disabled=web.disabled=false;result.textContent="현재 0점"};
