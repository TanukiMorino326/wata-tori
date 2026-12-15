"use strict";
(() => {
  const area = document.getElementById("install-area");
  const button = document.getElementById("install");
  const help = document.getElementById("install-help");
  const detail = document.getElementById("install-instructions");
  const status = document.getElementById("install-status");
  const standalone = matchMedia("(display-mode: standalone)");
  let pending = null, installed = false, prompting = false;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(navigator.userAgent);
  detail.textContent = ios ? "Safariの共有メニューで「ホーム画面に追加」を選びます。見当たらない場合は、Safariでこのページを開いてください。"
    : android ? "Chromeのメニューで「アプリをインストール」または「ホーム画面に追加」を選びます。見当たらない場合は、Chromeでこのページを開いてください。"
    : "ChromeやEdgeのアドレスバーまたはブラウザのメニューから、アプリのインストール項目を探してください。表示はブラウザによって異なります。";
  function update() {
    area.hidden = installed || standalone.matches || navigator.standalone === true;
    button.hidden = !pending;
    button.disabled = prompting;
    help.hidden = !!pending;
  }
  window.addEventListener("beforeinstallprompt", event => {event.preventDefault();pending=event;update();});
  window.addEventListener("appinstalled", () => {pending=null;installed=true;status.textContent="インストールしました。";update();});
  standalone.addEventListener("change",update);
  button.addEventListener("click", async () => {
    const event = pending;
    if (!event || prompting) return;
    prompting=true;update();status.textContent="";
    try {
      await event.prompt();
      const result=await event.userChoice;
      if (result?.outcome==="accepted") status.textContent="インストールを受け付けました。";
    } catch {
      status.textContent="インストール画面を開けませんでした。追加方法をご確認ください。";
    } finally {if(pending===event)pending=null;prompting=false;update();}
  });
  if (location.protocol === "file:") {
    detail.textContent="このファイルからはインストールできません。公開版のURLをブラウザで開いてください。";
  } else if ("serviceWorker" in navigator && isSecureContext) {
    window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(error=>console.warn("Offline setup:",error)));
  }
  update();
})();
