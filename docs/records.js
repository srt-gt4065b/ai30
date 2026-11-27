"use strict";
const classroomRecords = (() => {
  const database = "https://ai30-eba46-default-rtdb.asia-southeast1.firebasedatabase.app";
  const selection = "ai30-active-code";
  let code = "";
  try { code = sessionStorage.getItem(selection) || ""; } catch {}
  if (!/^[a-f0-9]{32}$/.test(code)) code = "";
  const prefix = code ? "ai30-" + code + "-" : "five-ai-";
  const endpoint = token => database + "/ai30/records/" + token;
  const status = message => { document.getElementById("recordStatus").textContent = message; };
  const keyFor = (lesson, key) => prefix + lesson + "-" + key;
  let busy = false;
  let rerun = false;
  function queue(lesson, flag) {
    if (!code) return;
    localStorage.setItem(keyFor(lesson, "event-" + flag), "1");
    void flush();
  }
  async function flush() {
    if (!code) return;
    if (busy) { rerun = true; return; }
    busy = true;
    try {
      const patch = {};
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith(prefix)) continue;
        const match = /^(0[1-9]|[12][0-9]|30)-event-(scene[0-3]|mission)$/.exec(key.slice(prefix.length));
        if (match) { patch[match[1] + "/" + match[2]] = true; keys.push(key); }
      }
      if (keys.length) {
        status("진도 전송 중…");
        const res = await fetch(endpoint(code) + ".json", {method:"PATCH",body:JSON.stringify(patch),referrerPolicy:"no-referrer"});
        if (!res.ok) throw Error("write");
        for (const key of keys) localStorage.removeItem(key);
      }
      status("개인 수강 코드 연결됨 · 실습 통과와 미션 제출 이력을 저장합니다.");
    } catch { status("진도 전송 대기 · 온라인에서 다시 시도하세요."); }
    finally { busy = false; if (rerun) { rerun = false; void flush(); } }
  }
  async function pull(token) {
    const res = await fetch(endpoint(token) + ".json", {cache:"no-store",referrerPolicy:"no-referrer"});
    if (!res.ok) throw Error(String(res.status));
    return (await res.json()) || {};
  }
  function merge(token, records) {
    for (const [lesson, fields] of Object.entries(records)) {
      if (!/^(0[1-9]|[12][0-9]|30)$/.test(lesson) || !fields) continue;
      const base = "ai30-" + token + "-" + lesson + "-";
      const scenes = new Set(JSON.parse(localStorage.getItem(base+"passed") || "[]"));
      for (let i=0; i<4; i++) if (fields["scene"+i] === true) scenes.add(i);
      localStorage.setItem(base+"passed",JSON.stringify([...scenes]));
      if (fields.mission === true) localStorage.setItem(base+"earned","true");
    }
  }
  async function refresh() {
    if (!code) return;
    try { merge(code,await pull(code)); window.dispatchEvent(new Event("recordsloaded")); await flush(); }
    catch { status("서버에 연결하지 못했습니다. 이 기기의 기록으로 학습할 수 있습니다."); }
  }
  function setup() {
    const input = document.getElementById("recordCode");
    const form = document.getElementById("recordForm");
    form.hidden = Boolean(code);
    document.getElementById("disconnect").hidden = !code;
    document.getElementById("retrySync").hidden = !code;
    form.onsubmit = async event => {
      event.preventDefault();
      const token = input.value.trim().toLowerCase();
      if (!/^[0-9a-f]{32}$/.test(token)) { status("발급받은 32자리 수강 코드를 확인해 주세요."); return; }
      try {
        const records = await pull(token);
        merge(token, records);
        sessionStorage.setItem(selection,token);
        location.reload();
      } catch (error) { status(error.message === "401" || error.message === "403" ? "사용할 수 없는 코드입니다. 담당자에게 확인해 주세요." : "연결에 실패했습니다. 네트워크와 브라우저 저장 설정을 확인해 주세요."); }
    };
    document.getElementById("disconnect").onclick = async () => {
      if (busy) {status("진도 전송이 끝난 뒤 연결을 해제해 주세요."); return;}
      const pending = Object.keys(localStorage).some(k => k.startsWith(prefix) && k.includes("-event-"));
      if (pending) {status("전송 대기 중인 진도가 있습니다. 진도 새로고침 후 다시 시도하세요."); return;}
      for (const k of Object.keys(localStorage)) if(k.startsWith(prefix)) localStorage.removeItem(k);
      sessionStorage.removeItem(selection); location.reload();
    };
    document.getElementById("retrySync").onclick = refresh;
    if (code) { status("진도 확인 중…"); void refresh(); window.addEventListener("online", refresh); }
  }
  return {prefix,queue,setup,connected:Boolean(code)};
})();
