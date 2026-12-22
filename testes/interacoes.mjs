import { chromium } from "playwright-core";
const b=await chromium.launch({channel:"msedge"}),U=process.argv[2]||"http://localhost:8099/";
await Promise.all([[1440,810,""],[390,844,""],[1100,700,"en.html"],[1920,1080,""]].map(async([w,h,l])=>{const p=await b.newPage({viewport:{width:w,height:h}});const E=[];p.on("pageerror",e=>E.push(e.message));p.on("console",m=>m.type()=="error"&&E.push(m.text()));
await p.goto(U+(process.argv[2]?l.replace(".html",""):l));const cor=()=>p.evaluate(()=>[document.body.dataset.p||"-",getComputedStyle(document.querySelector("aside")).backgroundColor]);const R=[await cor()];
for(const id of["turnos","atlena","quota","hybrid"]){await p.evaluate(i=>{document.documentElement.style.scrollBehavior="auto";document.getElementById(i).scrollIntoView()},id);await p.waitForTimeout(900);R.push(await cor());
 if(id=="turnos"){const d=n=>p.locator(".mes button").nth(n-1).click();const t=()=>p.locator("#turnos .diz").textContent();R.push(await t());await d(20);R.push(await t());await d(26);R.push(await t());await p.locator(".jogo").first().screenshot({path:"capturas/d-fer"+w+".png"});await d(5);await d(16)}
 if(id=="atlena"){await p.locator(".fone button").nth(1).click();await p.waitForTimeout(300);R.push(await p.evaluate(()=>document.querySelector(".fone img").naturalWidth))}
 if(id=="quota"){await p.locator(".liga").scrollIntoViewIfNeeded();await p.waitForTimeout(2600);R.push("a meio",await p.locator(".liga output").textContent());await p.waitForTimeout(8500);R.push("fim",await p.locator(".liga output").textContent(),await p.locator(".cmd button").textContent())}
 if(id=="hybrid")for(const i of[0,1,2]){await p.locator(".perg button").nth(i).click();R.push(await p.locator("#hybrid .diz").textContent(),await p.locator(".barras .fraca").count())}
 await p.screenshot({path:"capturas/d-"+w+"-"+id+".png"})}
R.push(await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelector("aside").scrollHeight-document.querySelector("aside").clientHeight]));console.log(w,JSON.stringify(R),"erros",E)}));await b.close();
