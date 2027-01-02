$("send").addEventListener("click",() => {GetIPAfterDo(send);});

function send(ip){
    let content = {
        "datetime":null,
        "name":null,
        "information":null,
        "IP":null,
        "to2A":null,
        "to2B":null,
        "to2C":null,
        "to2D":null
    };

    let error = false;
    if($("agree").value == "off"){
        if($("return").innerText == "")$("return").innerText = "同意されていないため投稿できません。";
        error = true;
    }
    else{
        $("return").innerText = "";
    };
    if($("content").value == ""){
        $("return").innerText += "\n内容を入力してください。";
        error = true;
    };
    if($("name").value == ""){
        if($("nameerror").innerText == "")$("nameerror").innerText = "ハンドルネームが入力されていません。";
        error = true;
    }
    else{
        $("nameerror").innerText = "";
    };
    if(error)return -1;
    
    content.IP = ip;
    content.name = $("name").value;
    content.information = $("content").value;
    content.to2A = parsebool($("2A").value);
    content.to2B = parsebool($("2B").value);
    content.to2C = parsebool($("2C").value);
    content.to2D = parsebool($("2D").value);

    let d = new Date();
    content.datetime = (String(d.getFullYear()).padStart(4,"0") + String((d.getMonth() + 1)).padStart(2,"0") + String(d.getDate()).padStart(2,"0") + String(d.getHours()).padStart(2,"0") + String(d.getMinutes()).padStart(2,"0") + String(d.getSeconds())).padStart(2,"0");
    $("send").setAttribute("disabled","true");
    push(JSON.stringify(content));
}

function push(content){
    try{
        let req = new XMLHttpRequest();
        req.open("POST","https://ikwhbxyhjlfxtgcffhxk.supabase.co/rest/v1/Informations");
        req.setRequestHeader("apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg");
        req.setRequestHeader("authorization","Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlrd2hieHloamxmeHRnY2ZmaHhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTczMjMsImV4cCI6MjEwNTM5MzMyM30.Ju56fyHy8UJ3ooQWRcMGXDPjleKJ0kdMn0cb4HFJYZg");
        req.setRequestHeader("content-type","application/json");
        req.addEventListener("load",() => {
            if(req.status == "201"){
                $("return").innerText = "投稿に成功しました！\n投稿した内容を修正・削除したいときはサイト管理者まで連絡してください。"
            }
            else{
                $("return").innerText = "投稿に失敗してしまったようです…\n再読み込みしてもう一度投稿してみてください。"
            }
        })
        req.send(content);
    }
    catch(er){
        console.error(er);
    };
}

function GetIPAfterDo(func){
    let req = new XMLHttpRequest();
    req.open("GET","https://api.ipify.org?format=json");
    req.addEventListener("load",() => {
        if((req.status >= 200 && req.status < 300) || req.status == 304){
            let ipjson = JSON.parse(req.responseText);
            let ip = ipjson.ip;
            func(ip);
        }
        else{
            alert("エラー：GetIPAfterDo()");
            return -1;
        };
    })
    req.send();
}

function $(id){
    return document.getElementById(id);
}

function parsebool(t){
    if(t == "on")return true;
    else return false;
}