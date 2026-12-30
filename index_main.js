  document.body.style.background = "var(--bg)";
  let isrendertoday = true;
  let scheduledate = [undefined,undefined,undefined];
  let DatasFromDB = [undefined,undefined,undefined,undefined,undefined];
  let now = new Date();
///ここから特殊処理(ここになんか問題あったら2B07まで)///
///もともとあった処理は全部通信完了後まで待つ非同期処理になりました。
    //16時までは昨日の日付、16時以降は今日の日付を返す
    if(now.getHours() < 14){
      isrendertoday = true;
    }
    else{
      isrendertoday = false;
    };
  let time;

  /////背景の処理/////
  let pieceback = [];
  let ScrWidth;
  let ScrHeight;
  let countForBG = 0;
  const backgroundcanvas = document.getElementById("background");
  const ctx = backgroundcanvas.getContext("2d");
  class back{
    constructor(x,dir,size){
      this.speed = Math.random() + 0.8;
      this.dir = dir;
      this.x = x;
      this.y = 0;
      this.size = size * this.speed;
      this.live = true;
    }
    proto(spt){
      ctx.translate(this.x + (picturebackfall.width * this.size / 2),this.y - (picturebackfall.height * this.size / 2));
      ctx.rotate(this.dir);
      ctx.drawImage(picturebackfall,0,0,(picturebackfall.width * this.size),(picturebackfall.height * this.size));
      ctx.rotate(-this.dir);
      ctx.translate(-(picturebackfall.width * this.size / 2) - this.x,(picturebackfall.height * this.size / 2) - this.y);
      //次回用動作
      this.y += (this.speed * 0.5 * (ScrHeight / 2000) * spt);
      this.x += 0.05 * spt;
      this.dir += (0.0001 * Math.PI * spt);
      //範囲外だったら消す
      if(this.y > ScrHeight)this.live = false;
    }
  }
  let picturebackfall = new Image();
  picturebackfall.src = "images/snow.png";
  function background(t){
    let spendtime = t - time;
    ScrWidth = window.innerWidth;
    ScrHeight = window.innerHeight;
    backgroundcanvas.width = ScrWidth;
    backgroundcanvas.height = ScrHeight;
    //破壊
    ctx.clearRect(0,0,ScrWidth,ScrHeight);
    if(document.body.getAttribute("back") == "true"){
    //生成
    if(countForBG % 1 == 0){
      let i = 0;
      do{
        pieceback.push(new back(Math.floor(Math.random() * (ScrWidth + 100) - 100),(Math.random() * 3.14),0.007));
        i++;
      }while(i < (ScrWidth * ScrHeight / 2000000));
    }
    //処理
    let delloc = [];
    pieceback.forEach(obj => {
      obj.proto(spendtime);
      if(obj.live == false || document.body.getAttribute("data-theme") == "light"){
        delloc.push(pieceback.indexOf(obj));
      }
    });
    delloc.sort((a,b) => a - b);
    for(let i = 0;i < delloc.length;i++){
      pieceback.splice(delloc[i] - i,1);
    }
    delloc.splice(0,delloc.length);
    }
    else{
      pieceback.splice(0,pieceback.length);
    }
    //終わり
    time = t;
    countForBG++;
    requestAnimationFrame(background);
  }
  picturebackfall.decode().then(() => {
    requestAnimationFrame((t) => {
      time = t;
      requestAnimationFrame(background);
    })
  })
  /////背景の処理/////

  let notdateflag = true;
  let notclassflag = true;
  function DataLoadFromDB(){
    let allfetch = [];
    //書くのが今日なら見せるのは昨日
    let searchdate = new Date();
    if(isrendertoday == true){
      searchdate.setDate(now.getDate() - 1);
    }
    else{
      searchdate.setDate(now.getDate());
    }
    let searchdateall = (String(searchdate.getFullYear()).padStart(4,"0") + String(searchdate.getMonth() + 1).padStart(2,"0") + String(searchdate.getDate()).padStart(2,"0"));
    
    return new Promise((resolve,reject) => {
    let first = new Promise((resolve,reject) => {
      fetch(("https://ikwhbxyhjlfxtgcffhxk.supabase.co/rest/v1/Same"),{
        "method":"GET",
        "headers":{
          "apikey":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg",
          "authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg",
          "content-type":"application/json"
        }
      })
      //まず、正常にデータが渡されてたら値を引き継ぐ
      .then(response => {
        if(response.ok == false){
          alert("予期せぬエラーが発生しました。");
          reject()
        }
        else {
          return response.text();
        };
      })
      //引き継いだ値を一度{array:文字列}でJSON.parseしてから.arrayで取り出すことで無理やり文字列を配列にする
      .then(ret => {
        let a = false;
        let getdata = JSON.parse('{"array":' + ret + '}').array;
        getdata.sort((a,b) => {
          //比較の関数
          let aDate = a.Date.split("-");
          let bDate = b.Date.split("-");
          let aDateall = Number(aDate[0] + aDate[1] + aDate[2]);
          let bDateall = Number(bDate[0] + bDate[1] + bDate[2]);
          return aDateall - bDateall;
      });
      let returnvalue = undefined;
      getdata.forEach(data => {
          let datadate = (data.Date).split("-");
          let dateall = Number(datadate[0] + datadate[1] + datadate[2]);
          //指定された日にちより後の日を一日だけ取る
          if((dateall > searchdateall) && (a == false)){
            scheduledate[0] = datadate[0];
            scheduledate[1] = datadate[1];
            scheduledate[2] = datadate[2];
            DatasFromDB[4] = data;
            returnvalue = data.Date;
            a = true;
            notdateflag = false;
          };
        });
      resolve(returnvalue);
      })
      //エラー時処理
      .catch(error => {
        alert("予期せぬエラーが発生しました\n" + error);
        reject();
      });
    });
    let allfetch = [];
    first.then(search => {
    if(notdateflag == true){
      resolve();
    }
    else{
      notclassflag = false;
      const urllast = ["2A","2B","2C","2D"];
      //取得処理
      for(let i = 0;i < 4;i++){
      allfetch.push(new Promise((resolve,reject) => {
          fetch(("https://ikwhbxyhjlfxtgcffhxk.supabase.co/rest/v1/" + urllast[i] + "?Date=eq." + search),{
          "method":"GET",
          "headers":{
            "apikey":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg",
            "authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg",
            "content-type":"application/json"
          }
        })
        //まず、正常にデータが渡されてたら値を引き継ぐ
        .then(response => {
          if(response.ok == false){
            alert("予期せぬエラーが発生しました\n" + error);
            reject()
          }
          else {
            return response.text();
          };
        })
        //引き継いだ値を一度{array:文字列}でJSON.parseしてから.arrayで取り出すことで無理やり文字列を配列にする
        .then(ret => {
          if(ret.length > 0){
            let a = false;
            let getdata = JSON.parse('{"array":' + ret + '}').array;
            getdata.sort((a,b) => {
              //比較の関数
              let aDate = a.Date.split("-");
              let bDate = b.Date.split("-");
              let aDateall = Number(aDate[0] + aDate[1] + aDate[2]);
              let bDateall = Number(bDate[0] + bDate[1] + bDate[2]);
              return aDateall - bDateall;
            });
            let datadate = (getdata[0].Date).split("-");
            let dateall = Number(datadate[0] + datadate[1] + datadate[2]);
            DatasFromDB[i] = getdata[0];
            a = true;
            resolve();
          }
          else{
            notclassflag = true;
            resolve();
          }
        })
        //エラー時処理
        .catch(error => {
          alert("予期せぬエラーが発生しました\n" + error);
          reject();
        });
      }));
    }}
    Promise.all(allfetch).then(() => {
      resolve();
    })
    })
  })}

function DataLoadFromDB2(){
  return new Promise((resolve,reject) => {
    let req = new XMLHttpRequest();
    req.open("GET","https://ikwhbxyhjlfxtgcffhxk.supabase.co/rest/v1/Informations?select=datetime,name,information,to2A,to2B,to2C,to2D");
    req.setRequestHeader("apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg");
    req.setRequestHeader("authorization","Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg");
    req.setRequestHeader("content-type","application/json");
    req.addEventListener("load",() => {
      if((req.status >= 200 && req.status < 300) || req.status == 304){
        let ret = JSON.parse('{"data":' + req.responseText + "}").data;
        //新着順に
        ret.sort((a,b) => {
          return b.datetime - a.datetime;
        })
        resolve(ret);
      }
      else{
        alert("エラー：DataLoadFromDB2()");
        console.log(req.responseText);
        reject();
      }
    })
    req.send();
  })
}
DataLoadFromDB2();

///ここまで特殊処理///

/* ==================================================================
   2Gサイト レンダリング=非同期処理
   ==================================================================
   ・DATA を1回だけ読む
   ・クラス切替は変数 currentClass ("A"|"B"|"C"|"D") を state として保持
   ・localStorage("2g-my-class") に自分のクラス、("2g-cur-class") に選択中クラスを保存
   ・「変数名の衝突」に注意（2Bサイトの now 重複事故を回避するため、日時変数は明示的なスコープに閉じ込める）
   ================================================================== */

(function render() {
  const DATA = site_data;
  //JSON.parse(document.getElementById('site-data').textContent);
  const $  = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // ---- State
  const CLASS_IDS = DATA.classes.map(c => c.id);
  const savedMy   = safeGet('2g-my-class');
  const savedCur  = safeGet('2g-cur-class');
  let myClass     = CLASS_IDS.includes(savedMy) ? savedMy : 'B';
  let currentClass= CLASS_IDS.includes(savedCur) ? savedCur : myClass;

  // ---- Meta
  $('#school-name').textContent = `${DATA.meta.schoolName} ${DATA.meta.grade}`;
  if (DATA.meta.siteName) $('#site-title').textContent = DATA.meta.siteName;
  // バージョンバッジ。meta.version が入っていればそちらを優先
  if (DATA.meta.version) $('#ver-tag').textContent = DATA.meta.version;

  // ---- CSS variables from classes JSON (色を JSON から上書き可能に)
  DATA.classes.forEach(c => {
    document.documentElement.style.setProperty(`--cls-${c.id}`, c.color);
    document.documentElement.style.setProperty(`--cls-${c.id}-soft`, c.colorSoft);
    document.documentElement.style.setProperty(`--cls-${c.id}-ink`, c.colorInk);
  });

  // ---- Class Tabs
  const clsTabsEl = $('#class-tabs');
  clsTabsEl.innerHTML = '';
  DATA.classes.forEach(c => {
    const b = document.createElement('button');
    b.className = 'class-tab';
    b.dataset.cls = c.id;
    b.setAttribute('role','tab');
    b.setAttribute('aria-selected', c.id === currentClass ? 'true' : 'false');
    b.innerHTML = `
      <span class="cls-dot">${c.id}</span>
      <span style="font-family:var(--font-display);font-weight:900;">${escapeHtml(c.name)}</span>
      <span class="cls-label">2年${c.id}組</span>
      ${c.id === myClass ? '<span class="my-badge">MY</span>' : ''}
    `;
    b.onclick = () => setCurrentClass(c.id);
    clsTabsEl.appendChild(b);
  });

  function setCurrentClass(id) {
    if (!CLASS_IDS.includes(id)) return;
    currentClass = id;
    safeSet('2g-cur-class', id);
    // update cur CSS vars
    document.documentElement.style.setProperty('--cur', `var(--cls-${id})`);
    document.documentElement.style.setProperty('--cur-soft', `var(--cls-${id}-soft)`);
    document.documentElement.style.setProperty('--cur-ink', `var(--cls-${id}-ink)`);
    // update tab UI
    $$('.class-tab').forEach(el => el.setAttribute('aria-selected', el.dataset.cls === id ? 'true' : 'false'));
    renderHero();
    renderForms();
    renderWeek();
  }
  // apply initial cur vars
  setCurrentClass(currentClass);

  // ---- Hero heading & date label（動的計算・0時に自動更新）
  // 見出しは選択中クラスに応じて「今日/明日の2X」に切り替わる
  //2B07の書き換え箇所：どう考えても14時くらいを境に変えた方が便利なので14時で変えるようにする。
  function renderHeroDate(){
    let showDate;
    let prefix;
    let now2 = new Date();
    if ((Number(scheduledate[0]) == now2.getFullYear()) && (Number(scheduledate[1]) == (now2.getMonth())) && (Number(scheduledate[2]) == now2.getDate())) {
      showDate = now2;
      prefix = '今日の2';
    }
    else{
      showDate = new Date();
      showDate.setFullYear(Number(scheduledate[0]),Number(scheduledate[1]) - 1,Number(scheduledate[2]));
      const youbi = ["日","月","火","水","木","金","土"];
      if(notdateflag == true){
        prefix = "情報なし"
      }
      else{
        prefix = String(showDate.getMonth() + 1) + "月" + String(showDate.getDate()) + '日' + youbi[showDate.getDay()] + "曜日" + 'の2';
      }
    }
    if(notdateflag == true)$('#today-heading').textContent = prefix;
    else $('#today-heading').textContent = prefix + currentClass;
      const y = now2.getFullYear();
      const m = String(now2.getMonth() + 1).padStart(2,'0');
      const d = String(now2.getDate()).padStart(2,'0');
      const h = String(now2.getHours()).padStart(2,'0');
      const mi = String(now2.getMinutes()).padStart(2,'0');
    $('#today-label').textContent = (formatDateJa(`${y}-${m}-${d}`) + " " + h + "時" + mi + "分");
  }
  renderHeroDate();
  (function scheduleMidnightRefresh(){
    const nowTs = new Date();
    const nextMidnight = new Date(nowTs.getFullYear(), nowTs.getMonth(), nowTs.getDate()+1, 0, 0, 5);
    const ms = nextMidnight - nowTs;
    setTimeout(() => { renderHeroDate(); renderCountdowns(); renderDeadlines(); scheduleMidnightRefresh(); }, ms);
  })();

  // ---- Hero body（クラス切替で更新）
  function renderHero() {
    const c = DATA.classes.find(x => x.id === currentClass);
    $('#hero-class-tag').textContent = `2年${c.id}組`;
     //!多分ここで概要を打ち込んでる
     //データベースから読み込み
     if(DatasFromDB[4] == undefined || notdateflag == true){$('#today-note').textContent = "情報なし"}
     else{
      $('#today-note').textContent = DatasFromDB[4].Note;
     }
    // 見出しもクラス連動で更新
    renderHeroDate();

    const perClass = DATA.today.perClass[currentClass] || { period: [], cleaning: '—' };
    const periodsEl = $('#periods');
    periodsEl.innerHTML = '';
    //クラスを番号へ変換
    const classcheck = ["A","B","C","D"];
    let classnum = classcheck.indexOf(currentClass);
    for(let n = 1;n < 7;n++){
      if(DatasFromDB[classnum] == undefined || notclassflag == true){
        const el = document.createElement('div');
        el.className = 'period';
        el.innerHTML = '<span class="n">' + n + `限</span><span class="sub">不明</span>`;
        periodsEl.appendChild(el);
        }
      else{
        const el = document.createElement('div');
        el.className = 'period';
        el.innerHTML = '<span class="n">' + n + `限</span><span class="sub">${escapeHtml(DatasFromDB[classnum][n])}</span>`;
        periodsEl.appendChild(el);
      }
    }

    if(DatasFromDB[4] == undefined || notdateflag == true){
      $('#today-cleaning').textContent = "不明";
      $('#today-dismissal').textContent = "不明";
    }
    else{
      $('#today-cleaning').textContent = DatasFromDB[4].Cleaning;
      let finalgohometime = [...DatasFromDB[4].FinalGoHomeTime.split(":")];
      $('#today-dismissal').textContent = (finalgohometime[0] + "時" + finalgohometime[1] + "分");
    };
  }
  // ==================================================================
  // 今週の時間割（月〜金）　※既存のDataLoadFromDB/scheduledate/DatasFromDBには触れない独立機能
  // ==================================================================
  var WEEK_BASE  = "https://ikwhbxyhjlfxtgcffhxk.supabase.co/rest/v1/";
  var WEEK_KEY   = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg";
  var weekState  = { status: 'loading', same: [], cls: {}, anchor: null, monday: null, sel: null, err: '' };

  function weekHeaders(){
    return { "apikey": WEEK_KEY, "authorization": "Bearer " + WEEK_KEY, "content-type": "application/json" };
  }
  function weekFetch(table, query){
    return fetch(WEEK_BASE + table + (query || ''), { method: 'GET', headers: weekHeaders() })
      .then(function(r){
        if (!r.ok) throw new Error(table + ' ' + r.status);
        return r.text();
      })
      .then(function(t){ return JSON.parse(t || '[]'); });
  }
  function weekYmd(d){
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function weekParse(str){
    const p = String(str).split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function weekHm(str){
    if (!str) return '—';
    const p = String(str).split(':');
    return p.length >= 2 ? (Number(p[0]) + '時' + p[1] + '分') : str;
  }

  function weekLoadFromDB(){
    const n = new Date();
    // 既存仕様と同じ「14時で切り替え」に合わせた基準日
    const cutoff = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    if (n.getHours() >= 14) cutoff.setDate(cutoff.getDate() + 1);
    const cutoffStr = weekYmd(cutoff);

    weekFetch('Same').then(function(rows){
      const same = (rows || []).slice().sort(function(a,b){ return a.Date < b.Date ? -1 : a.Date > b.Date ? 1 : 0; });
      weekState.same = same;
      // 基準日以降でいちばん近い日を「表示中の日」とみなす
      let anchor = null;
      for (let i = 0; i < same.length; i++){
        if (same[i].Date >= cutoffStr){ anchor = same[i].Date; break; }
      }
      if (!anchor){ weekState.status = 'nodata'; weekState.err = 'この先の予定はまだ登録されていません'; renderWeek(); return; }
      weekState.anchor = anchor;

      // その日を含む月〜金（土日は次の月曜へ）
      const a = weekParse(anchor);
      const wd = a.getDay();
      const mon = new Date(a.getFullYear(), a.getMonth(), a.getDate());
      if (wd === 0) mon.setDate(mon.getDate() + 1);
      else if (wd === 6) mon.setDate(mon.getDate() + 2);
      else mon.setDate(mon.getDate() - (wd - 1));
      weekState.monday = weekYmd(mon);

      const fri = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate());
      fri.setDate(fri.getDate() + 4);
      const monday = weekYmd(mon), friday = weekYmd(fri);

      // 5日分のどれかを初期選択（基準日が平日ならその日、そうでなければ月曜）
      weekState.sel = (anchor >= monday && anchor <= friday) ? anchor : monday;

      const range = 'Date=gte.' + monday + '&Date=lte.' + friday;
      const ids = ['A','B','C','D'];
      return Promise.all(ids.map(function(id){
        return weekFetch('2' + id, '?' + range)
          .then(function(r){ weekState.cls[id] = r || []; })
          .catch(function(){ weekState.cls[id] = []; });
      })).then(function(){
        weekState.status = 'ready';
        renderWeek();
      });
    }).catch(function(e){
      weekState.status = 'error';
      weekState.err = String(e && e.message ? e.message : e);
      renderWeek();
    });
  }

  function weekDays(){
    if (!weekState.monday) return [];
    const out = [];
    const m = weekParse(weekState.monday);
    const wj = ['月','火','水','木','金'];
    for (let i = 0; i < 5; i++){
      const d = new Date(m.getFullYear(), m.getMonth(), m.getDate() + i);
      out.push({ ymd: weekYmd(d), d: d, label: wj[i] });
    }
    return out;
  }
  function weekSameFor(ymd){
    return weekState.same.find(function(r){ return r.Date === ymd; });
  }
  function weekClassFor(cls, ymd){
    const arr = weekState.cls[cls] || [];
    return arr.find(function(r){ return r.Date === ymd; });
  }

  function renderWeek(){
    if (!weekState) return;   // 初期化前に呼ばれた場合は何もしない
    const rangeEl = $('#wk-range');
    const tabsEl  = $('#wk-tabs');
    const bodyEl  = $('#wk-body');
    if (!rangeEl || !tabsEl || !bodyEl) return;

    if (weekState.status === 'loading'){
      rangeEl.textContent = '読み込み中…';
      tabsEl.innerHTML = ''; bodyEl.innerHTML = '';
      return;
    }
    if (weekState.status !== 'ready'){
      rangeEl.textContent = '時間割';
      tabsEl.innerHTML = '';
      bodyEl.innerHTML = '<div class="wk-empty">' + escapeHtml(weekState.err || 'この週の時間割はまだ登録されていません') + '</div>';
      return;
    }

    const days = weekDays();
    const first = days[0].d, last = days[4].d;
    rangeEl.textContent = (first.getMonth()+1) + '/' + first.getDate() + '（' + days[0].label + '）〜'
                        + (last.getMonth()+1) + '/' + last.getDate() + '（' + days[4].label + '）・2年' + currentClass + '組';

    // 今日/明日の目印
    const t0 = new Date();
    const todayYmd = weekYmd(t0);
    const tmr = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() + 1);
    const tmrYmd = weekYmd(tmr);

    tabsEl.innerHTML = days.map(function(d){
      const mk = d.ymd === todayYmd ? '今日' : (d.ymd === tmrYmd ? '明日' : '');
      return '<button class="wk-tab" role="tab" data-day="' + d.ymd + '" aria-selected="' + (d.ymd === weekState.sel) + '">'
           + '<span>' + d.label + '</span>'
           + '<span class="d">' + (d.d.getMonth()+1) + '/' + d.d.getDate() + '</span>'
           + (mk ? '<span class="mk">' + mk + '</span>' : '')
           + '</button>';
    }).join('');
    $$('.wk-tab', tabsEl).forEach(function(b){
      b.onclick = function(){ weekState.sel = b.dataset.day; renderWeek(); };
    });

    const sel = weekState.sel || days[0].ymd;
    const clsRow = weekClassFor(currentClass, sel);
    const smRow  = weekSameFor(sel);

    let html = '';
    if (!clsRow && !smRow){
      const d = weekParse(sel);
      html += '<div class="wk-empty">' + (d.getMonth()+1) + '月' + d.getDate() + '日の時間割はまだ登録されていません</div>';
      bodyEl.innerHTML = html;
      return;
    }

    html += '<div class="wk-periods">';
    for (let n = 1; n <= 6; n++){
      const v = clsRow && clsRow[n] != null && String(clsRow[n]).trim() !== '' ? clsRow[n] : '—';
      html += '<div class="wk-period"><span class="n">' + n + '限</span><span class="sub">' + escapeHtml(v) + '</span></div>';
    }
    html += '</div>';

    html += '<div class="wk-meta">'
          +   '<div class="box"><h5>清掃</h5><div class="v">' + escapeHtml(smRow ? (smRow.Cleaning || '—') : '—') + '</div></div>'
          +   '<div class="box"><h5>完全下校</h5><div class="v">' + escapeHtml(weekHm(smRow ? smRow.FinalGoHomeTime : '')) + '</div></div>'
          + '</div>';
    if (smRow && smRow.Note){
      html += '<div class="wk-note">' + escapeHtml(smRow.Note) + '</div>';
    }
    bodyEl.innerHTML = html;
  }

  renderWeek();
  weekLoadFromDB();

  renderHero();
  DataLoadFromDB().then(() => {renderHero()});

  // ---- Countdown
  function renderCountdowns() {
    const cdEl = $('#countdowns');
    cdEl.innerHTML = '';
    const nowRef = stripTime(new Date());
    // placeholderはソート対象外にして、入力順を尊重
    const events = [...DATA.events];
    // 実イベントのうち、未来の一番早いものを is-next に
    let nextIndex = -1;
    let nextDays = Infinity;
    events.forEach((ev, i) => {
      if (ev.placeholder || !ev.date) return;
      const target = new Date(ev.date + 'T00:00:00');
      const days = Math.ceil((target - nowRef) / (1000*60*60*24));
      if (days >= 0 && days < nextDays) { nextDays = days; nextIndex = i; }
    });
    events.forEach((ev, i) => {
      const el = document.createElement('div');
      if (ev.placeholder || !ev.date) {
        el.className = 'cd is-empty';
        el.innerHTML = `
          <div class="cd-icon">✨</div>
          <div class="cd-title">coming soon</div>
          <div class="cd-days">?</div>
          <div class="cd-unit">予定未定</div>
          <div class="cd-date">—</div>
        `;
        cdEl.appendChild(el);
        return;
      }
      const target = new Date(ev.date + 'T00:00:00');
      const days = Math.ceil((target - nowRef) / (1000*60*60*24));
      const past = days < 0;
      const isNext = i === nextIndex;
      el.className = 'cd' + (past ? ' is-past' : '') + (isNext ? ' is-next' : '');
      el.innerHTML = `
        <div class="cd-icon">${ev.icon || '📌'}</div>
        <div class="cd-title">${escapeHtml(ev.title)}</div>
        <div class="cd-days">${past ? '終了' : (days === 0 ? '本日' : days)}</div>
        <div class="cd-unit">${past || days === 0 ? '' : '日後'}</div>
        <div class="cd-date">${formatDateJa(ev.date)}</div>
      `;
      cdEl.appendChild(el);
    });
  }
  renderCountdowns();

  // ---- Deadlines
  function renderDeadlines() {
    const el = $('#deadlines-list');
    if (!el) return; // 締切セクションは廃止（要素がなければ何もしない）
    el.innerHTML = '';
    const nowRef = stripTime(new Date());
    DATA.deadlines.forEach(d => {
      const target = new Date(d.date + 'T00:00:00');
      const days = Math.ceil((target - nowRef) / (1000*60*60*24));
      let cls = '';
      if (days <= 3) cls = 'hot';
      else if (days <= 7) cls = 'warn';
      const numLabel = days < 0
        ? `<span class="num">終了</span>`
        : days === 0
          ? `<span class="num">本日</span>`
          : `<span class="num">${days}</span><span class="unit">日後</span>`;
      const node = document.createElement('div');
      node.className = `deadline ${cls}`;
      node.innerHTML = `
        <div class="days">${numLabel}</div>
        <div class="info">
          <div class="title">${escapeHtml(d.title)}</div>
          <div class="meta">
            <span>${formatDateJa(d.date)}</span>
            ${d.note ? `<span>・ ${escapeHtml(d.note)}</span>` : ''}
            ${renderTargetChips(d.target)}
          </div>
        </div>
      `;
      el.appendChild(node);
    });
  }
  renderDeadlines();

  // ---- Week
  $('#week-range').textContent = DATA.thisWeek.range;
  const weekList = $('#week-list');
  weekList.innerHTML = '';
  DATA.thisWeek.highlights.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    weekList.appendChild(li);
  });

  // ---- Upcoming
  const upcomingEl = $('#upcoming-list');
  upcomingEl.innerHTML = '';
  DATA.upcoming.forEach(u => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="date">${escapeHtml(u.date)}</span>
      <span class="row-r">
        <span>${escapeHtml(u.title)}</span>
        ${renderTargetChips(u.target)}
      </span>
    `;
    upcomingEl.appendChild(li);
  });

  // ---- Tests
  $('#test-period-label').textContent = `${DATA.tests.name}:${DATA.tests.period}`;
  const subjectsEl = $('#subjects');
  subjectsEl.innerHTML = '';
  DATA.tests.subjects.forEach(s => {
    const det = document.createElement('details');
    det.className = 'subject';
    const perClassEntries = s.perClass ? Object.entries(s.perClass).filter(([_,v]) => v && String(v).trim()) : [];
    det.innerHTML = `
      <summary>
        <span class="subject-chip" data-c="${escapeHtml(s.subject)}">${escapeHtml(s.subject.charAt(0))}</span>
        <span>${escapeHtml(s.subject)}</span>
        <span style="margin-left:8px;font-weight:500;font-size:12px;color:var(--ink-3)">${escapeHtml(s.teacher || '')}</span>
      </summary>
      <div class="body">
        ${escapeHtml(s.range)}
        ${s.tip ? `<div class="tip">💡 ${escapeHtml(s.tip)}</div>` : ''}
        ${perClassEntries.length ? `
          <div class="perclass-title">クラスによって違うところ</div>
          <div class="perclass">
            ${perClassEntries.map(([cls, txt]) => `
              <div class="row"><span class="c" data-c="${escapeHtml(cls)}">${escapeHtml(cls)}</span><span>${escapeHtml(txt)}</span></div>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
    subjectsEl.appendChild(det);
  });

  // ---- Goals
  $('#goals-month').textContent = DATA.goals.monthLabel || '';
  const goalsGrid = $('#goals-grid');
  goalsGrid.innerHTML = '';
  const goalsByClass = DATA.goals.byClass || {};
  const hasGoals = Object.keys(goalsByClass).some(k => goalsByClass[k] && goalsByClass[k].goal);
  if (!hasGoals) {
    goalsGrid.style.gridTemplateColumns = '1fr';
    goalsGrid.innerHTML = `
      <div class="coming-soon">
        <span class="cs-emoji">🎯</span>
        coming soon
        <span class="cs-sub">各クラスの目標は今後集めて並べます</span>
      </div>
    `;
  } else {
    goalsGrid.style.gridTemplateColumns = '';
    DATA.classes.forEach(c => {
      const g = goalsByClass[c.id] || { goal: '（未設定）', note: '' };
      const el = document.createElement('div');
      el.className = 'goal-card' + (c.id === myClass ? ' is-mine' : '');
      el.dataset.c = c.id;
      el.innerHTML = `
        <div class="cls-head">
          <span class="cls-badge">${c.id}</span>
          <span>2年${escapeHtml(c.name)}</span>
        </div>
        <div class="goal-text">${escapeHtml(g.goal || '（未設定）')}</div>
        ${g.note ? `<div class="goal-note">${escapeHtml(g.note)}</div>` : ''}
      `;
      goalsGrid.appendChild(el);
    });
  }

  // ---- Committees
  function com(data){
  const commEl = $('#comm-list');
  commEl.innerHTML = '';
  if (!data || data.length === 0) {
    commEl.innerHTML = `
      <div class="coming-soon">
        <span class="cs-emoji">📌</span>
        特になし！
        <span class="cs-sub">伝達事項はここに載ります</span>
      </div>
    `;
  } else {
    data.forEach(cm => {
      //対象決定
      let target = "";
      if(cm.to2A)target += "A";
      if(cm.to2B){
        if(target == "")target += "B";
        else target += ",B";
      };
      if(cm.to2C){
        if(target == "")target += "C";
        else target += ",C";
      };
      if(cm.to2D){
        if(target == "")target += "D";
        else target += ",D";
      };

      const el = document.createElement('div');
      el.className = 'comm-item';
      el.innerHTML = `
        <div class="comm-head">
          <span class="comm-name">${escapeHtml(cm.name + " から　対象：")}</span>
          ${renderTargetChips(target)}
        </div>
        <div class="comm-msg">${escapeHtml(cm.information)}<br>${'投稿日：' + datetostr(cm.datetime)}</div>
      `;

      commEl.appendChild(el);
    });
  }
  }
  DataLoadFromDB2().then(d => {com(d)});

  // ---- Surveys
  const surveyEl = $('#survey-list');
  surveyEl.innerHTML = '';
  const nowRefS = stripTime(new Date());
  if (!DATA.surveys || DATA.surveys.length === 0) {
    surveyEl.innerHTML = `
      <div class="coming-soon">
        <span class="cs-emoji">📊</span>
        coming soon
        <span class="cs-sub">学年・クラス宛のアンケートはここに載ります</span>
      </div>
    `;
  } else {
    DATA.surveys.forEach(s => {
      const deadline = s.deadline ? new Date(s.deadline + 'T00:00:00') : null;
      const closed = deadline && deadline < nowRefS;
      const el = document.createElement('div');
      el.className = 'survey-item' + (closed ? ' is-closed' : '');
      el.innerHTML = `
        <div class="row-1">
          <span class="title">${escapeHtml(s.title)}</span>
          ${renderTargetChips(s.target)}
        </div>
        <div class="meta">
          ${deadline ? `<span>締切:${formatDateJa(s.deadline)}${closed ? '（終了）' : ''}</span>` : ''}
        </div>
        ${closed
          ? (s.resultUrl
              ? `<a class="btn btn-ghost" href="${escapeHtml(s.resultUrl)}" target="_blank" rel="noopener">結果を見る →</a>`
              : `<span class="btn">受付終了</span>`)
          : `<a class="btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">回答する →</a>`
        }
      `;
      surveyEl.appendChild(el);
    });
  }

  // ---- FAQ
  const cats = ['すべて', ...Array.from(new Set(DATA.faqs.map(f => f.category)))];
  const catsEl = $('#faq-cats');
  catsEl.innerHTML = '';
  cats.forEach((c, i) => {
    const b = document.createElement('button');
    b.textContent = c;
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.dataset.cat = c;
    b.addEventListener('click', () => {
      $$('.faq-cats button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      renderFaqs();
    });
    catsEl.appendChild(b);
  });
  const faqsEl = $('#faqs');
  function renderFaqs() {
    const activeCat = $('.faq-cats button[aria-pressed="true"]')?.dataset.cat || 'すべて';
    const q = ($('#global-search').value || '').trim().toLowerCase();
    const filtered = DATA.faqs.filter(f => {
      const okCat = activeCat === 'すべて' || f.category === activeCat;
      const okQ = !q || (f.q + ' ' + f.a + ' ' + f.category).toLowerCase().includes(q);
      return okCat && okQ;
    });
    faqsEl.innerHTML = '';
    if (filtered.length === 0) {
      faqsEl.innerHTML = `<div class="faq-empty">該当する質問が見つかりません</div>`;
      return;
    }
    filtered.forEach(f => {
      const det = document.createElement('details');
      det.className = 'faq';
      det.innerHTML = `
        <summary><span>${escapeHtml(f.q)}</span></summary>
        <div class="a">${escapeHtml(f.a)}</div>
      `;
      faqsEl.appendChild(det);
    });
  }
  renderFaqs();

  // ---- サイト内検索（入力すると候補が出て、押すとその場所へ移動）
  (function setupSearch() {
    const input = $('#global-search');
    const panel = $('#search-panel');
    if (!input || !panel) return;

    const IDX = [];
    const push = (title, desc, kind, act, kw) => IDX.push({
      title, desc: desc || '', kind, act,
      hay: (title + ' ' + (desc || '') + ' ' + (kw || '')).toLowerCase()
    });

    const SECTIONS = [
      ['today',       '今日・明日の時間割',       '時間割 清掃 掃除 最終下校 下校時刻 完全下校 一日情報 今日 明日 何限'],
      ['events-cd',   '行事カウントダウン',       '行事 体育祭 文化祭 学年旅行 カウントダウン 何日後'],
      ['week-schedule','今週の時間割（月〜金）',     '時間割 週 月曜 火曜 水曜 木曜 金曜 一週間 来週 今週'],
      ['week',        '今週の要点',               '今週 要点 ひとこと'],
      ['upcoming',    '今後の予定',               '予定 今後 スケジュール'],
      ['tests',       'テスト範囲',               'テスト 範囲 科目 教科 期末 中間 前期末 後期末'],
      ['goals',       '各クラスの目標',           '目標 クラス'],
      ['committees',  '係・委員会 連絡板',        '委員会 係 連絡 締切'],
      ['surveys',     'アンケート',               'アンケート 回答 結果 フォーム'],
      ['faq',         '質問と答え',               '質問 答え FAQ よくある'],
      ['send',        '送る（フォーム）',         '意見箱 質問 新機能 送る 要望 アイデア 連絡'],
      ['math-games',  '数学アーケード（ゲーム）', 'ゲーム 数学 Scratch 遊ぶ パズル 15puzzle Lights Gate Infinity 3n'],
      ['others',      'その他',                   'その他 リンク ポータル'],
      ['updates',     '更新履歴',                 '更新 履歴 バージョン ver'],
      ['site-policy', 'サイトポリシー',           'ポリシー ルール 使い方 きまり']
    ];
    SECTIONS.forEach(([id, name, kw]) => push(name, '', 'ページ', { type: 'section', id }, kw));

    (DATA.classes || []).forEach(c =>
      push('2年' + c.id + '組の時間割', 'クラスを切り替えて表示します', 'クラス',
           { type: 'class', id: c.id }, c.id + '組 ' + (c.name || '')));
    ((DATA.tests && DATA.tests.subjects) || []).forEach(x =>
      push('テスト範囲:' + x.subject, String(x.range || '').slice(0, 60), 'テスト',
           { type: 'section', id: 'tests' }, x.subject + ' ' + (x.teacher || '')));
    (DATA.events || []).forEach(e => {
      if (e.date && !e.placeholder) push('行事:' + e.title, formatDateJa(e.date), '行事',
           { type: 'section', id: 'events-cd' }, e.title + ' ' + (e.icon || ''));
    });
    (DATA.upcoming || []).forEach(u =>
      push('予定:' + u.title, u.date, '予定', { type: 'section', id: 'upcoming' }, u.title));
    ((DATA.games && DATA.games.items) || []).forEach(g =>
      push('ゲーム:' + g.title, g.desc || '', 'ゲーム', { type: 'section', id: 'math-games' }, g.tag || ''));
    (DATA.faqs || []).forEach(f =>
      push('Q.' + f.q, f.a, 'FAQ', { type: 'section', id: 'faq', q: f.q }, f.category));

    let active = -1, hits = [];

    function close() { panel.hidden = true; panel.innerHTML = ''; active = -1; }
    function go(r) {
      close();
      if (r.act.type === 'class') setCurrentClass(r.act.id);
      const el = document.getElementById(r.act.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (r.act.q) {
        const d = $$('#faqs details.faq').find(x =>
          ((x.querySelector('summary span') || {}).textContent || '') === r.act.q);
        if (d) { d.open = true; setTimeout(() => d.scrollIntoView({ behavior: 'smooth', block: 'center' }), 350); }
      }
    }
    function mark() {
      $$('.sp-item', panel).forEach(el =>
        el.classList.toggle('is-active', Number(el.dataset.i) === active));
    }
    function render() {
      const raw = (input.value || '').trim();
      const q = raw.toLowerCase();
      if (!q) { close(); return; }
      const words = q.split(/\s+/).filter(Boolean);
      hits = IDX.filter(it => words.every(w => it.hay.indexOf(w) !== -1)).slice(0, 8);
      panel.hidden = false;
      if (!hits.length) {
        panel.innerHTML = '<div class="sp-empty">「' + escapeHtml(raw) + '」に一致する項目はありません</div>';
        active = -1; return;
      }
      panel.innerHTML = hits.map((h, i) =>
        '<div class="sp-item' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '">' +
          '<div class="sp-t">' + escapeHtml(h.title) + '<span class="sp-k">' + escapeHtml(h.kind) + '</span></div>' +
          (h.desc ? '<div class="sp-d">' + escapeHtml(h.desc.slice(0, 70)) + '</div>' : '') +
        '</div>').join('');
      active = 0;
      $$('.sp-item', panel).forEach(el => {
        el.addEventListener('click', () => go(hits[Number(el.dataset.i)]));
        el.addEventListener('mouseenter', () => { active = Number(el.dataset.i); mark(); });
      });
    }

    input.addEventListener('input', () => { renderFaqs(); render(); });
    input.addEventListener('focus', () => { if ((input.value || '').trim()) render(); });
    input.addEventListener('keydown', e => {
      if (panel.hidden) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, hits.length - 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (hits[active]) go(hits[active]); }
      else if (e.key === 'Escape') { close(); }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) close(); });
  })();

  // ---- Forms (質問フォームは選択中クラスで切替)
  function renderForms() {
    // 意見箱: クラスごとの送信先
    const oByClass = DATA.forms.opinion.byClass || {};
    const oUrl = oByClass[currentClass] || '';
    $('#form-opinion').href = oUrl || '#';
    $('#form-opinion-when').textContent = DATA.forms.opinion.when;
    $('#form-opinion-cls').textContent = `送信先:2年${currentClass}組`;

    // 質問フォーム: 学年全体で共通
    $('#form-question').href = DATA.forms.question.url || '#';
    $('#form-question-when').textContent = DATA.forms.question.when;

    $('#form-feature').href = DATA.forms.feature.url;
    $('#form-feature-when').textContent = DATA.forms.feature.when;

    // 学代監視ボックス: 対象クラス（B組）にだけ表示
    const mon = DATA.forms.monitor;
    if (mon) {
      const el = $('#form-monitor');
      el.style.display = (mon.classes || []).includes(currentClass) ? '' : 'none';
      el.href = mon.url || '#';
      $('#form-monitor-when').textContent = mon.when;
    }
  }
  renderForms();

  // ---- Math games（数学アーケード）
  (function renderGames() {
    const el = $('#game-list');
    if (!el) return;
    const games = (DATA.games && DATA.games.items) || [];
    el.innerHTML = '';
    games.forEach(g => {
      const soon = !!g.comingSoon || !g.url;
      const node = document.createElement(soon ? 'div' : 'a');
      node.className = 'game-card' + (soon ? ' is-soon' : '');
      if (!soon) {
        node.href = g.url;
        node.target = '_blank';
        node.rel = 'noopener noreferrer';
      }
      if (g.color) node.style.setProperty('--g', g.color);
      node.innerHTML = `
        <div class="g-top">
          <span class="g-icon">${g.icon || '\u{1F3AE}'}</span>
          <span class="g-title">${escapeHtml(g.title)}</span>
        </div>
        <div class="g-desc">${escapeHtml(g.desc || '')}</div>
        <div class="g-foot">
          <span class="g-tag">${escapeHtml(g.tag || '')}</span>
          <span class="g-go">${soon ? '準備中' : 'あそぶ →'}</span>
        </div>`;
      el.appendChild(node);
    });
  })();

  // ---- Others
  const othersEl = $('#others-list');
  othersEl.innerHTML = '';
  DATA.others.forEach(o => {
    const isDisabled = !!o.disabled || !o.url || o.url === '#';
    const node = document.createElement(isDisabled ? 'div' : 'a');
    if (!isDisabled) node.href = o.url;
    if (isDisabled) node.classList.add('is-disabled');
    node.innerHTML = `
      <div>
        <div class="title">${escapeHtml(o.title)}</div>
        <div class="desc">${escapeHtml(o.desc)}</div>
      </div>
      <span class="arrow">${isDisabled ? '' : '→'}</span>
    `;
    othersEl.appendChild(node);
  });

  // ---- Updates
  const updatesEl = $('#updates-list');
  updatesEl.innerHTML = '';
  if (!DATA.updates || DATA.updates.length === 0) {
    const li = document.createElement('li');
    li.style.listStyle = 'none';
    li.style.padding = '0';
    li.style.background = 'transparent';
    li.style.border = '0';
    li.innerHTML = `
      <div class="coming-soon">
        <span class="cs-emoji">📝</span>
        coming soon
        <span class="cs-sub">更新履歴はここに並びます</span>
      </div>
    `;
    updatesEl.appendChild(li);
  } else {
    DATA.updates.forEach(u => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="meta"><span class="ver">${escapeHtml(u.ver)}</span><span>${formatDateJa(u.date)}</span></div>
        <div>${escapeHtml(u.text)}</div>
      `;
      updatesEl.appendChild(li);
    });
  }

  // ---- Policy
  const policyEl = $('#policy-list');
  policyEl.innerHTML = '';
  DATA.policy.forEach(p => {
    const li = document.createElement('li');
    li.textContent = p;
    policyEl.appendChild(li);
  });

  // ---- Bottom tab active state
  const sections = ['today', 'events-cd', 'tests', 'faq', 'send'];
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.target === id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });

  // ---- Expose class setter for Tweaks
  window.__2g = {
    setMyClass(id) {
      if (!CLASS_IDS.includes(id)) return;
      myClass = id;
      safeSet('2g-my-class', id);
      // MYバッジ更新
      $$('.class-tab').forEach(el => {
        el.querySelector('.my-badge')?.remove();
        if (el.dataset.cls === id) {
          const s = document.createElement('span');
          s.className = 'my-badge';
          s.textContent = 'MY';
          el.appendChild(s);
        }
      });
      // 目標カード再描画（is-mine 移す）
      $$('#goals-grid .goal-card').forEach(el => {
        el.classList.toggle('is-mine', el.dataset.c === id);
      });
      // 自分のクラス選択に切替
      setCurrentClass(id);
    },
    getMyClass() { return myClass; },
    getCurrentClass() { return currentClass; }
  };

  // ---- Helpers
  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }
  function formatDateJa(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    const w = ['日','月','火','水','木','金','土'][d.getDay()];
    return `${d.getMonth()+1}月${d.getDate()}日（${w}）`;
  }
  function stripTime(dt) {
    const x = new Date(dt);
    x.setHours(0,0,0,0);
    return x;
  }
  function renderTargetChips(target) {
    if (!target || target === 'all' || target === '*') {
      return `<span class="target-chip" data-t="all">全クラス</span>`;
    }
    const arr = String(target).split(',').map(s => s.trim()).filter(Boolean);
    return arr.map(t => `<span class="target-chip" data-t="${escapeHtml(t)}">${escapeHtml(t)}組</span>`).join('');
  }
  function safeGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function safeSet(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
})();

/* ==================================================================
   Tweaks（表示設定）
   ================================================================== */
(function () {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "myClass": "B",
    "dark": false,
    "back": true,
    "showTabbar": true
  }/*EDITMODE-END*/;

  const state = { ...TWEAK_DEFAULTS };
  try {
    const saved = localStorage.getItem('2g-tweaks');
    if (saved) Object.assign(state, JSON.parse(saved));
    // myClass は 2g-my-class を優先
    const myLS = localStorage.getItem('2g-my-class');
    if (myLS) state.myClass = myLS;
  } catch(e){}

  function apply() {
    document.body.setAttribute('data-theme', state.dark ? 'dark' : 'light');
    document.body.setAttribute("back", state.back ? "true":"false");
    document.getElementById('tabbar').style.display = state.showTabbar ? '' : 'none';
    document.body.style.paddingBottom = state.showTabbar ? '' : '32px';
    if (window.__2g && window.__2g.getMyClass && window.__2g.getMyClass() !== state.myClass) {
      window.__2g.setMyClass(state.myClass);
    }
  }
  apply();

  function save() {
    try { localStorage.setItem('2g-tweaks', JSON.stringify(state)); } catch(e){}
  }

  const root = document.getElementById('tweaks-root');
  function openPanel() {
    root.innerHTML = `
      <div class="tw-overlay">
        <div class="tw-panel" role="dialog" aria-label="表示設定">
          <div class="tw-head">
            <strong>表示設定</strong>
            <button class="tw-close" aria-label="閉じる">×</button>
          </div>
          <div class="tw-body">
            <div class="tw-row">
              <label>自分のクラス</label>
              <div class="tw-cls-picker">
                ${['A','B','C','D'].map(id => `
                  <button class="tw-cls${state.myClass===id?' on':''}" data-cls="${id}" style="--c:var(--cls-${id})">${id}</button>
                `).join('')}
              </div>
            </div>
            <div class="tw-row">
              <label>ダークモード</label>
              <label class="tw-toggle">
                <input type="checkbox" id="tw-dark" ${state.dark ? 'checked':''}>
                <span></span>
              </label>
            </div>
            <div class="tw-row">
              <label>背景の演出</label>
              <label class="tw-toggle">
                <input type="checkbox" id="tw-back" ${state.back ? 'checked':''}>
                <span></span>
              </label>
            </div>
            <div class="tw-row">
              <label>下部タブバーを表示</label>
              <label class="tw-toggle">
                <input type="checkbox" id="tw-tab" ${state.showTabbar ? 'checked':''}>
                <span></span>
              </label>
            </div>
            <div class="tw-hint">設定はこの端末のブラウザに保存されます。<br>自分のクラスを選ぶと、開いた時にそのクラスが最初に表示されます。</div>
          </div>
        </div>
      </div>
    `;
    root.querySelector('.tw-close').onclick = closePanel;
    root.querySelector('.tw-overlay').addEventListener('click', (e) => {
      if (e.target.classList.contains('tw-overlay')) closePanel();
    });
    root.querySelectorAll('.tw-cls').forEach(b => {
      b.onclick = () => {
        state.myClass = b.dataset.cls;
        save();
        if (window.__2g) window.__2g.setMyClass(state.myClass);
        // update UI in panel
        root.querySelectorAll('.tw-cls').forEach(x => x.classList.toggle('on', x.dataset.cls === state.myClass));
      };
    });
    root.querySelector('#tw-dark').onchange = e => { state.dark = e.target.checked; save(); apply(); };
    root.querySelector('#tw-back').onchange = e => { state.back = e.target.checked; save(); apply(); };
    root.querySelector('#tw-tab').onchange = e => { state.showTabbar = e.target.checked; save(); apply(); };
  }
  function closePanel() { root.innerHTML = ''; }
  document.getElementById('tweaks-btn').onclick = openPanel;
})();

function datetostr(datetimenum){
  datetime = String(datetimenum);
  let y = String(datetime.substring(0,4));
  let m = String(datetime.substring(4,6));
  let d = String(datetime.substring(6,8));
  return (y + "年" + m + "月" + d + "日");
}