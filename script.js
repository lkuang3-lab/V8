const $ = id => document.getElementById(id);

let audioCtx=null, heartbeat=null, ambience=null;
function audio(){ if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
function beep(freq,dur,type="sine",gainVal=.04){ audio(); const osc=audioCtx.createOscillator(), gain=audioCtx.createGain(); osc.type=type; osc.frequency.value=freq; gain.gain.value=gainVal; osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+dur); osc.stop(audioCtx.currentTime+dur); }
function sfx(name){ if(name==="click")beep(260,.05,"triangle",.025); if(name==="danger"){beep(110,.16,"sawtooth",.055);setTimeout(()=>beep(80,.2,"sawtooth",.04),130)} if(name==="button"){beep(520,.08,"sine",.04);setTimeout(()=>beep(780,.08,"sine",.03),80)} if(name==="shock"){beep(70,.22,"sawtooth",.08);setTimeout(()=>beep(55,.3,"sawtooth",.05),160)} if(name==="alarm"){beep(740,.18,"square",.05);setTimeout(()=>beep(740,.18,"square",.05),300)} if(name==="ding"){beep(880,.12,"sine",.06);setTimeout(()=>beep(1170,.16,"sine",.04),120)} if(name==="step"){beep(90,.08,"square",.03);setTimeout(()=>beep(80,.08,"square",.025),180);setTimeout(()=>beep(90,.08,"square",.03),340)} if(name==="safe"){beep(520,.12,"sine",.04);setTimeout(()=>beep(650,.2,"sine",.04),130)} if(name==="fail"){beep(120,.25,"sawtooth",.07);setTimeout(()=>beep(80,.35,"sawtooth",.06),220)}}
function startAmbience(){ audio(); if(ambience)return; const osc=audioCtx.createOscillator(), gain=audioCtx.createGain(); osc.type="sine"; osc.frequency.value=47; gain.gain.value=.012; osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); ambience={osc,gain};}
function stopAmbience(){ if(!ambience)return; ambience.gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.4); ambience.osc.stop(audioCtx.currentTime+.45); ambience=null;}
function startHeartbeat(){ if(heartbeat)return; heartbeat=setInterval(()=>{beep(65,.1,"sine",.045);setTimeout(()=>beep(55,.14,"sine",.035),180)},900);}
function stopHeartbeat(){ if(heartbeat){clearInterval(heartbeat);heartbeat=null;}}

// intro
const introSteps = [
 ["黑屏中，远处传来一声电梯到站提示。","openingDing"],
 ["电梯门已经打开。你向里面走去。","fpWalkIn"],
 ["余光里，一个陌生人走了进来，站在你的右侧。","strangerEnter"],
 ["你低头看向控制面板。","lookPanel"],
 ["右侧伸来一只手，按下了 17 楼。","press17"],
 ["你的手伸向按钮，按下 19 楼。","press19"],
 ["19楼。你的住所。也是这栋建筑的顶层。","homeCaption"],
 ["电梯门缓缓关闭。","openingDoorClose"],
 ["楼层显示停在 17。电梯开始上升。","elevatorRise"],
 ["楼层显示变为 18。","show18"],
 ["突然，电梯猛烈抖动。","shake",true],
 ["17。18。19。ERR。██。ERR。","chaosFloor",true],
 ["检测到两名参与者。游戏正在初始化。","system"],
 ["身份分配完成。","ruleIdentity"],
 ["RULE 01：本局仅允许一名参与者存活。","rule01",true],
 ["RULE 02：追击者在身份确认完成前与你形成有效接触，立即获胜。","rule02"],
 ["RULE 03：逃逸者找到守卫并完成身份确认，立即获胜。","rule03"],
 ["RULE 04：电梯到达19楼前，只能继续上行。任何人不得改变运行方向。","rule04"],
 ["RULE 05：到达19楼后，你可以留在电梯下行，或进入楼梯自由移动。","rule05"],
 ["RULE 06：第一次离开电梯后，公共电梯模式启动。","rule06"],
 ["RULE 07：之后任何人使用电梯，全楼只会播报：电梯已被再次使用。","rule07"],
 ["RULE 08：若需确认电梯位置，请前往电梯显示屏。","rule09"],
 ["RULE 09：报警后，守卫将在三分钟后进入建筑。","rule10"],
 ["RULE 10：守卫只走楼梯，并优先前往电梯最后一次开门楼层。","rule12"],
 ["RULE 11：追击者可利用空电梯制造错误线索。","rule13"],
 ["RULE 12：所有信息均存在获取成本。","rule15",true],
 ["请牢记：你看到的信息，未必是真相。","ruleFinal",true],
 ["17楼。电梯门打开。","doorOpen"],
 ["追击者快速离开电梯。","fastExit"],
 ["门正在关闭。","doorSlit"],
 ["追击权限已开放。","",true],
 ["最后一秒，他突然冲向楼梯。","sprint",true],
 ["逃逸者行动开始。","enter"]
];
let introIndex=0;
function openIntroDoors(){ $("introDoorLeft")?.classList.add("open"); $("introDoorRight")?.classList.add("open"); $("corridorLabel")?.classList.add("show"); }
function closeIntroDoors(){ $("introDoorLeft")?.classList.remove("open"); $("introDoorRight")?.classList.remove("open"); $("corridorLabel")?.classList.remove("show"); }
function fpHandTap(){ const h=$("fpHand"); h?.classList.add("show"); setTimeout(()=>h?.classList.add("tap"),120); setTimeout(()=>h?.classList.remove("show","tap"),650); }
function runFloorChaos(){ const d=$("introFloor"); const vals=["18","19","ERR","██","17","ERR","18","SYSTEM"]; let i=0; d.classList.add("chaos"); const timer=setInterval(()=>{d.textContent=vals[i%vals.length]; i++; if(i>13){clearInterval(timer); d.classList.remove("chaos"); d.textContent="SYSTEM";}},85);}
function showRuleCard(id,title,body,visual=""){ $("ruleId").textContent=id; $("ruleTitle").textContent=title; $("ruleBody").textContent=body; $("ruleVisual").textContent=visual; $("ruleCard").classList.add("show"); }
function hideRuleCard(){ $("ruleCard")?.classList.remove("show"); }
function nextIntro(){ sfx("click"); if(introIndex>=introSteps.length){enterGame();return;} const [text,action,danger]=introSteps[introIndex++]; $("introText").textContent=text; $("introText").classList.toggle("danger",!!danger);
 if(action==="openingDing"){startAmbience();$("introFloor").textContent="17";sfx("ding")}
 if(action==="fpWalkIn"){openIntroDoors()}
 if(action==="strangerEnter"){$("introStranger")?.classList.add("entered")}
 if(action==="lookPanel"){$("cinemaElevator").classList.add("look-panel")}
 if(action==="press17"){$("intro17").classList.add("lit");sfx("button")}
 if(action==="press19"){fpHandTap();$("intro19").classList.add("lit");sfx("button")}
 if(action==="homeCaption"){$("homeCaption").classList.add("show")}
 if(action==="openingDoorClose"){$("cinemaElevator").classList.remove("look-panel");$("homeCaption").classList.remove("show");closeIntroDoors();sfx("click")}
 if(action==="elevatorRise"){$("cinemaElevator").classList.add("fp-shake");setTimeout(()=>$("cinemaElevator").classList.remove("fp-shake"),900)}
 if(action==="show18"){$("introFloor").textContent="18";sfx("button")}
 if(action==="shake"){$("cinemaElevator").classList.add("fp-shake");sfx("shock");setTimeout(()=>$("cinemaElevator").classList.remove("fp-shake"),1300)}
 if(action==="chaosFloor"){runFloorChaos();sfx("danger")}
 if(action==="system"){$("introFloor").textContent="SYSTEM"}
 if(action==="ruleIdentity")showRuleCard("SYSTEM","IDENTITY ASSIGNMENT","身份分配完成。","PLAYER 01 → ESCAPER\nPLAYER 02 → PURSUER")
 if(action==="rule01"){showRuleCard("RULE 01","ONLY ONE SURVIVES","本局仅允许一名参与者存活。","NO DRAW\nNO COOPERATION");sfx("danger")}
 if(action==="rule02")showRuleCard("RULE 02","PURSUER WIN CONDITION","追击者在身份确认完成前与你形成有效接触，立即获胜。","CONTACT BEFORE CONFIRMATION")
 if(action==="rule03")showRuleCard("RULE 03","ESCAPER WIN CONDITION","逃逸者找到守卫，并完成身份确认，立即获胜。","FIND GUARD → CONFIRM")
 if(action==="rule04")showRuleCard("RULE 04","ELEVATOR LOCK","电梯到达19楼前，只能继续上行。","17F ↑ 18F ↑ 19F")
 if(action==="rule05")showRuleCard("RULE 05","19F DECISION","到达19楼后，可以留在电梯下行，或进入楼梯。","ELEVATOR = PROTECTION\nSTAIRS = FREEDOM + RISK")
 if(action==="rule06")showRuleCard("RULE 06","PUBLIC MODE","第一次离开电梯后，公共电梯模式启动。","ANY ELEVATOR USE → BROADCAST")
 if(action==="rule07")showRuleCard("RULE 07","BROADCAST","全楼只会播报：电梯已被再次使用。","NO IDENTITY / NO FLOOR")
 if(action==="rule09")showRuleCard("RULE 08","DISPLAY CHECK","若需确认电梯位置，必须亲自前往电梯显示屏。","▲ 17F / ▼ 09F")
 if(action==="rule10"){showRuleCard("RULE 09","ALARM","报警后，守卫将在三分钟后进入建筑。","GUARD ETA 03:00");$("introAlarm").classList.add("lit");sfx("alarm")}
 if(action==="rule12")showRuleCard("RULE 10","GUARD SEARCH","守卫只走楼梯，并优先前往电梯最后一次开门楼层。","LAST DOOR OPEN FLOOR")
 if(action==="rule13")showRuleCard("RULE 11","FALSE TRACE","追击者可利用空电梯制造错误线索。","EMPTY ELEVATOR → FALSE TRACE")
 if(action==="rule15"){showRuleCard("RULE 12","INFORMATION HAS COST","所有信息均存在获取成本。","OBSERVE / CONFIRM / PREDICT");sfx("danger")}
 if(action==="ruleFinal"){showRuleCard("SYSTEM","REMEMBER","你看到的信息，未必是真相。","OBSERVATION ≠ TRUTH");sfx("danger")}
 if(action==="doorOpen"){hideRuleCard();$("introFloor").textContent="17";sfx("ding");openIntroDoors()}
 if(action==="fastExit"){sfx("step");$("introStranger").classList.add("fast-exit")}
 if(action==="doorSlit"){closeIntroDoors();$("doorSlit").classList.add("show");sfx("click")}
 if(action==="sprint"){sfx("step");$("introStranger").classList.add("sprint-out")}
 if(action==="enter")enterGame();
}
$("intro").addEventListener("click",e=>{if(e.target.id!=="skipIntro")nextIntro()});
$("skipIntro").addEventListener("click",e=>{e.stopPropagation();enterGame()});
function enterGame(){hideRuleCard();stopAmbience();stopHeartbeat();$("intro").classList.add("done");setTimeout(()=>{$("intro").style.display="none";$("game").classList.remove("hidden")},500)}

// FSM game
function initialState(){return{
 round:1, phase:"PHASE I / PREDICTION", gameOver:false,
 location:"elevator", floor:17, elevatorFloor:17, door:"closed", reached19:false, elevatorStay:0,
 alarm:"available", alarmUsedThisRound:false, guardDispatched:false, guardETA:0, guardActive:false, guardFloor:null, guardTargetFloor:null, guardJudgement:null,
 publicElevatorMode:false, elevatorLastOpenFloor:17, elevatorDirection:"up", elevatorTrust:100, pursuerElevatorUses:0,
 hiddenPursuerPlan:null, log:[], secret:[]
}}
let state=initialState();
function randChoice(a){return a[Math.floor(Math.random()*a.length)]}
function log(t){state.log.push({round:state.round,text:t});renderLog()}
function secret(t){state.secret.push({round:state.round,text:t})}
function floorTop(f){if(f>=19)return"22px";if(f>=18)return"137px";return"252px"}
function render(){
 $("roundText").textContent=state.round;
 $("locationText").textContent=state.location==="elevator"?"电梯内":"楼梯间";
 $("floorText").textContent=`${state.floor}F`;
 $("doorText").textContent=state.location==="elevator"?(state.door==="open"?"门已打开":"门已关闭"):"已离开电梯";
 $("phaseBadge").textContent=state.phase;
 $("alarmText").textContent=state.alarm==="available"?"可使用":state.alarm==="active"?(state.guardActive?"已启动":`守卫抵达中 ${state.guardETA}:00`):state.alarm==="cooldown"?`冷却中 ${state.cooldown}:00`:"已使用";
 $("signalText").textContent=state.guardActive?signalText():(state.guardDispatched?`守卫抵达中 ${state.guardETA}:00`:"未介入");
 $("elevatorDisplayText").textContent=state.publicElevatorMode?`${state.elevatorDirection==="up"?"▲":"▼"} ${state.elevatorLastOpenFloor}F`:"未开启";
 $("elevatorTrustText").textContent=`${state.elevatorTrust}%`;
 $("goalText").textContent=state.guardActive?"寻找守卫并完成身份确认":"预测并脱离追击者";
 $("elevatorBox").style.top=floorTop(state.elevatorFloor);
 $("elevatorBox").classList.toggle("open",state.door==="open");
 $("playerDot").style.top=floorTop(state.floor);
 $("guardDot").style.top=floorTop(state.guardFloor||1);
 $("guardDot").classList.toggle("active",!!state.guardActive);
 $("alarmOverlay").classList.toggle("hidden",state.alarm!=="active");
 $("game").classList.toggle("alarm-mode",state.alarm==="active");
 renderActions(); renderAlarm();
}
function signalText(){const d=Math.abs(state.floor-state.guardFloor);if(d===0)return"信号100%：守卫同层";if(d<=1)return"信号强烈";if(d<=3)return"收到……有人吗……";return"滋……信号很弱"}
function renderLog(){ $("playerLog").innerHTML=state.log.map(x=>`<div class="log-entry"><b>Round ${x.round}</b>　${x.text}</div>`).join(""); $("playerLog").scrollTop=$("playerLog").scrollHeight;}
function addAction(text,fn,cls=""){const b=document.createElement("button");b.textContent=text;if(cls)b.className=cls;b.onclick=fn;$("actionButtons").appendChild(b)}
function renderActions(){
 const box=$("actionButtons"); box.innerHTML="";
 if(state.gameOver){$("turnTitle").textContent="游戏结束";$("turnNarrative").textContent="胜负已定。下方已生成完整回合回放。";return}
 if(state.location==="elevator"){
  $("turnTitle").textContent=`第${state.round}回合：电梯内`;
  if(state.floor===19){
   $("turnNarrative").textContent="电梯已到达19楼。你可以开门出去、留在电梯里，或让电梯向下运行。停留过久，追击者可能从外部按开电梯。";
   addAction("开门出去",exitElevator,"danger"); addAction("留在电梯里",stayElevator,"secondary"); addAction("向下运行",()=>moveElevator(-1)); return;
  }
  $("turnNarrative").textContent=state.reached19?"你仍在电梯内。此时电梯可以上下运行，也可以开门离开。":"电梯尚未到达过19楼。按照规则，电梯只能继续上行。";
  addAction("开门出去",exitElevator,"danger"); addAction("留在电梯里",stayElevator,"secondary");
  if(state.reached19)addAction("向下运行",()=>moveElevator(-1));
  addAction("向上运行",()=>moveElevator(1));
  return;
 }
 $("turnTitle").textContent=`第${state.round}回合：楼梯间`;
 $("turnNarrative").textContent=state.guardActive?"你在楼梯间。你可以寻找守卫、查看电梯显示屏，或继续移动。":"你在楼梯间。守卫尚未抵达，追击者位置未知。";
 addAction("向上走一层",()=>moveStairs(1)); addAction("向下走一层",()=>moveStairs(-1));
 addAction("查看本层电梯显示屏",checkDisplay,"secondary");
 if(state.guardActive)addAction("向无线电更强方向移动",moveTowardGuard);
}
function renderAlarm(){const b=$("alarmButton");b.classList.toggle("active",state.alarm==="active");b.disabled=state.gameOver||state.alarm!=="available"||state.alarmUsedThisRound;b.textContent=state.alarm==="available"?(state.alarmUsedThisRound?"本回合已报警":"使用报警按钮"):state.alarm==="active"?(state.guardActive?"报警已启动":`守卫抵达中：${state.guardETA}:00`):state.alarm==="cooldown"?`报警冷却中：${state.cooldown}:00`:"报警不可用"}
$("alarmButton").onclick=()=>{if(state.alarm!=="available"||state.alarmUsedThisRound||state.gameOver)return;state.alarm="active";state.phase="PHASE II / SEARCH";state.alarmUsedThisRound=true;state.guardDispatched=true;state.guardETA=3;state.guardFloor=randChoice([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]);state.guardTargetFloor=state.elevatorLastOpenFloor;state.guardJudgement=Math.random()<.5?"deceived":"alert";state.hiddenPursuerPlan=randChoice(["guardFirst","huntEscapee","block19"]);sfx("alarm");log("你按下报警按钮。系统广播：逃逸者仍位于电梯内。守卫预计3分钟后抵达。");secret(`追击者收到报警信息，隐藏策略：${state.hiddenPursuerPlan}`);render()}

function tick(){state.round++;state.alarmUsedThisRound=false;if(state.floor>=19)state.reached19=TrueIfJS(); if(state.guardDispatched&&!state.guardActive){state.guardETA--;if(state.guardETA<=0){state.guardETA=0;state.guardActive=true;log("守卫已抵达建筑。无线电信号开始出现。守卫会优先前往电梯最后一次开门楼层。")}} if(state.guardActive)moveGuard(); maybePursuerUsesElevator(); render(); checkEndConditions()}
function TrueIfJS(){return true}
function animateElevatorMove(newFloor,cb){$("elevatorBox").classList.add("moving");setTimeout(()=>{$("elevatorBox").classList.remove("moving");state.elevatorFloor=newFloor;state.floor=newFloor;if(newFloor>=19)state.reached19=true;sfx("ding");if(cb)cb();},350)}
function moveElevator(dir){state.elevatorStay=0;if(dir<0&&!state.reached19){log("电梯尚未到达过19楼，无法向下运行。");render();return}let next=state.floor+dir;if(next<1||next>19){log("电梯无法继续运行。");render();return}log(`你选择让电梯${dir>0?"向上":"向下"}运行。`);state.elevatorDirection=dir>0?"up":"down";animateElevatorMove(next,()=>{tick()})}
function stayElevator(){state.elevatorStay++;log(`你选择留在电梯里。停留计数：${state.elevatorStay}。`);if(state.floor===19&&state.elevatorStay>=2)return lose("你在19楼电梯内停留过久。追击者从外部按开电梯门，形成有效接触。");if(state.elevatorStay>=3)return lose("你在电梯内停留过久。追击者通过外部按钮重新打开电梯，形成有效接触。");tick()}
function recordElevatorOpen(floor,by){const old=state.elevatorLastOpenFloor;state.elevatorDirection=floor>=old?"up":"down";state.elevatorLastOpenFloor=floor;if(state.publicElevatorMode){log("全楼广播：电梯已被再次使用。");secret(`${by}让电梯在${floor}楼开门。`)}if((state.guardDispatched||state.guardActive)&&state.elevatorTrust>=70)state.guardTargetFloor=floor;}
function activatePublic(){if(!state.publicElevatorMode){state.publicElevatorMode=true;log("你第一次踏出电梯。公共电梯模式启动：之后任何人使用电梯，全楼只会播报“电梯已被再次使用”。")}}
function exitElevator(){state.elevatorStay=0;state.door="open";recordElevatorOpen(state.floor,"逃逸者");state.location="stairs";activatePublic();log(`你在${state.floor}楼开门出去，进入楼梯间。`);if(Math.random()<.22)return lose("你离开电梯后暴露在楼梯动线中，被追击者预测。");tick()}
function moveStairs(dir){state.floor=Math.max(1,Math.min(19,state.floor+dir));log(`你在楼梯间${dir>0?"向上":"向下"}移动到${state.floor}楼。`);if(Math.random()<.16)return lose("追击者利用楼梯速度优势完成截获。");tick()}
function moveTowardGuard(){if(!state.guardActive)return tick(); const dir=state.floor<state.guardFloor?1:state.floor>state.guardFloor?-1:0;if(dir===0)return checkEndConditions();moveStairs(dir)}
function checkDisplay(){log(`你靠近电梯口查看显示屏：${state.elevatorDirection==="up"?"▲":"▼"} ${state.elevatorLastOpenFloor}F。`);if(Math.random()<.18)return lose("你为了确认电梯位置靠近电梯口，暴露了行动路线。");tick()}
function moveGuard(){if(state.guardTargetFloor==null)state.guardTargetFloor=state.elevatorLastOpenFloor;if(state.guardFloor<state.guardTargetFloor)state.guardFloor++;else if(state.guardFloor>state.guardTargetFloor)state.guardFloor--;else state.guardTargetFloor=state.guardFloor>=19?18:state.guardFloor+1}
function maybePursuerUsesElevator(){if(!state.publicElevatorMode||state.location!=="stairs"||state.pursuerElevatorUses>=3)return;if(Math.random()<.34){const target=randChoice([3,5,7,9,11,13,15,17,19]);state.pursuerElevatorUses++;state.elevatorTrust=Math.max(25,state.elevatorTrust-30);recordElevatorOpen(target,"追击者");log("你听见全楼广播：电梯已被再次使用。但广播没有说明是谁，也没有说明楼层。");secret(`追击者确认电梯为空后使用电梯，制造${target}F开门记录。`)}}
function checkEndConditions(){if(state.gameOver)return;if(state.guardActive&&state.location==="stairs"&&state.floor===state.guardFloor){log("无线电信号达到100%。你看见守卫。身份确认开始。");if(Math.random()<.25)return lose("身份确认尚未完成，追击者抢在保护协议启动前赶到。");return win("身份确认完成。保护协议启动。追击者失败。")} if(state.hiddenPursuerPlan==="guardFirst"&&state.guardActive&&Math.random()<.08){log("无线电突然中断。系统提示：守卫已被其他人接触。");if(state.guardJudgement==="deceived"){state.alarm="cooldown";state.cooldown=5;state.guardActive=false;state.guardDispatched=false;log("守卫接受了对方解释，离开建筑。本次报警失效，5分钟后才可再次报警。");secret("追击者先找到守卫，并成功误导守卫。")}else{log("守卫没有相信对方。无线电恢复，守卫继续搜索报警源。");secret("追击者先找到守卫，但守卫保持警惕。")}}}
function win(reason){state.gameOver=true;log(reason);sfx("safe");$("resultBox").style.color="var(--safe)";$("resultBox").textContent="结果：逃逸者胜出。";replay(reason,true);render()}
function lose(reason){state.gameOver=true;log(reason);sfx("fail");$("resultBox").style.color="var(--danger)";$("resultBox").textContent="结果：追击者胜出。";replay(reason,false);render()}
function replay(reason,escaped){$("replayBox").innerHTML=state.log.map(x=>`<div class="replay-entry"><b>Round ${x.round}</b>　${x.text}</div>`).join("")+state.secret.map(x=>`<div class="replay-entry"><b>隐藏信息</b>　${x.text}</div>`).join("")+`<div class="replay-entry"><b>总结</b>　${escaped?"逃逸者通过信息控制或守卫保护赢得本局。":"追击者通过预测、截获或误导守卫赢得本局。"}</div><div class="replay-entry"><b>关键原因</b>　${reason}</div>`;$("restartButton").classList.remove("hidden")}
$("restartButton").onclick=()=>{state=initialState();$("resultBox").style.color="var(--text)";$("resultBox").textContent="游戏进行中。";$("replayBox").innerHTML="";$("restartButton").classList.add("hidden");render();log("追击者已经离开电梯。游戏从逃逸者视角开始。")}
render();log("追击者已经离开电梯。游戏从逃逸者视角开始。");
