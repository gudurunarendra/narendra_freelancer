var EMAIL="gudurunarendra60@gmail.com";
var q=function(i){return document.getElementById(i)},ids=["n","e","p","s","m"],sent=false;
function ok(){var v=ids.every(function(i){return q(i).value.trim()});
 v=v&&/^\S+@\S+\.\S+$/.test(q("e").value.trim())&&q("p").value.replace(/\D/g,"").length>=10;q("b").disabled=!v||sent;return v}
ids.forEach(function(i){q(i).addEventListener("input",ok);q(i).addEventListener("change",ok)});
q("f").addEventListener("submit",function(ev){
 ev.preventDefault();if(sent||!ok())return;sent=true;q("b").disabled=true;q("b").textContent="Sending...";
 var d={name:q("n").value.trim(),email:q("e").value.trim(),phone:q("p").value.trim(),service:q("s").value,message:q("m").value.trim(),
  _subject:"New SEO request from "+q("n").value.trim()+" - Narendra Digital Studio",_template:"table",_captcha:"false",_honey:""};
 fetch("https://formsubmit.co/ajax/"+EMAIL,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(d)})
 .then(function(r){return r.json()})
 .then(function(j){if(j.success===true||j.success==="true"){q("b").textContent="Send Request";q("mo").classList.add("on")}else{throw new Error("fail")}})
 .catch(function(){sent=false;q("b").textContent="Send Request";ok();alert("Sorry, the request could not be sent. Please email me at "+EMAIL)})});
q("x").onclick=function(){q("mo").classList.remove("on");q("f").reset();sent=false;ok()};