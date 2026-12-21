(() => {
  const catalog = [
    ['connect4','Connect Four','Drop discs and connect four in a row.','●'],
    ['gomoku','Gomoku','Take turns connecting five marks on a board.','五'],
    ['reversi','Reversi','Flip pieces and control the most squares.','◉'],
    ['dots','Dots & Boxes','Draw edges, complete boxes and score points.','▦'],
    ['mancala','Mancala','Sow stones and capture more than your opponent.','●'],
    ['nim','Nim','Take one to three stones; avoid taking the last one.','◆'],
    ['misere','Last Match','Take one or two matches, but do not take the last.','≡'],
    ['rps','Rock Paper Scissors','Play a best-of-five against the computer.','✊'],
    ['pig','Pig Dice','Roll or bank points before the computer reaches 40.','🎲'],
    ['battleship','Mini Battleship','Find the hidden fleet in a compact solo board.','▣'],
    ['higher','Higher or Lower','Guess whether the next card is higher or lower.','↑'],
    ['guess','Number Detective','Find the hidden number with higher/lower clues.','?'],
    ['blackjack','Blackjack','Get closer to 21 than the dealer without going over.','♠'],
    ['mastermind','Code Breaker','Crack the four-colour code in ten guesses.','●'],
    ['hangman','Word Rescue','Guess the hidden word before the drawing is complete.','A'],
    ['scramble','Word Scramble','Unscramble each word before moving to the next.','Aa'],
    ['wordsearch','Word Search','Find the hidden word in the letter grid.','⌕'],
    ['2048','2048','Merge tiles and reach 2048.','2048'],
    ['slide','Sliding Tiles','Arrange the numbered tiles in order.','15'],
    ['lights','Lights Out','Turn off every light by toggling neighboring squares.','☼'],
    ['mines','Minefield','Reveal safe squares and flag hidden mines.','⚑'],
    ['sudoku','Mini Sudoku','Complete the 4×4 number puzzle.','4²'],
    ['simon','Simon Sequence','Repeat the growing sequence of colours.','●'],
    ['math','Math Sprint','Solve as many quick sums as you can in 30 seconds.','+'],
    ['sequence','Next Number','Work out the rule and complete each sequence.','123'],
    ['maze','Maze Escape','Navigate the maze from the entrance to the exit.','↗'],
    ['sokoban','Box Pusher','Push every crate onto a goal without getting stuck.','□'],
    ['nonogram','Pixel Picture','Use the row and column clues to reveal a picture.','▧'],
    ['colorsort','Color Tubes','Sort the coloured balls into matching tubes.','◉'],
    ['whack','Whack-a-Mole','Tap the target before it moves.','●'],
    ['pong','Paddle Rally','Keep the ball in play against a computer paddle.','↔'],
    ['flappy','Sky Hopper','Tap or press Space to fly between the gates.','↗'],
    ['shooter','Star Patrol','Move and shoot the falling invaders.','✦'],
    ['dodge','Meteor Dodge','Move sideways and avoid the falling meteors.','☄'],
    ['catch','Star Catcher','Move the basket to catch falling stars.','☆'],
    ['target','Target Hunt','Click the moving targets before time runs out.','◎'],
    ['precision','Ten-Second Timer','Stop the clock as close to ten seconds as possible.','◷'],
    ['typing','Typing Dash','Type the shown words accurately before time expires.','⌨'],
    ['colorcode','Color Focus','Choose the ink colour, not the word being shown.','◈'],
    ['memorygrid','Grid Memory','Remember the highlighted squares and repeat them.','▦']
  ].map(([id,name,desc,icon])=>({id,name,desc,mode:'OFFLINE',icon,kind:'offline'}));

  const $ = (selector, root=document) => root.querySelector(selector);
  const make = (tag, text, parent) => {
    const node=document.createElement(tag);
    if(text!==undefined) node.textContent=text;
    if(parent) parent.append(node);
    return node;
  };
  const shell = (stage,title,subtitle='') => {
    stage.innerHTML='<div class="game-ui extra-game"><h2></h2><p class="extra-status" aria-live="polite"></p><div class="extra-content"></div></div>';
    const root=$('.extra-game',stage);
    $('h2',root).textContent=title;
    $('.extra-status',root).textContent=subtitle;
    return {root,status:$('.extra-status',root),body:$('.extra-content',root)};
  };
  const button = (text,parent,fn,className='') => {
    const el=make('button',text,parent);
    el.type='button';
    if(className) el.className=className;
    el.onclick=fn;
    return el;
  };
  const gridStyle = (el,cols,size=42) => {
    el.style.cssText=`display:grid;grid-template-columns:repeat(${cols},${size}px);gap:3px;justify-content:center;margin:12px auto`;
  };
  const cellStyle = 'width:42px;height:42px;padding:0;background:#222731;color:#d6f48e;border:1px solid #454b55;font-size:20px;touch-action:manipulation';
  const setCleanup = (ctx,fn) => ctx.setCleanup(fn);

  function localGrid(ctx,id,size,winLength){
    const {root,status,body}=shell(ctx.stage,id==='gomoku'?'Gomoku':'Connect Four','Two players share this device.');
    const n=size,board=Array(n*n).fill('');let turn='X',done=false;
    const boardEl=make('div',undefined,body);gridStyle(boardEl,n,size>8?27:38);
    const cells=[];
    function check(index,mark){
      const r=Math.floor(index/n),c=index%n;
      return [[0,1],[1,0],[1,1],[1,-1]].some(([dr,dc])=>{
        let count=1;
        for(const sign of [-1,1]){let y=r+dr*sign,x=c+dc*sign;while(y>=0&&y<n&&x>=0&&x<n&&board[y*n+x]===mark){count++;y+=dr*sign;x+=dc*sign}}
        return count>=winLength
      })
    }
    for(let i=0;i<n*n;i++){
      const b=button('',boardEl,()=>{
        if(done||board[i])return;
        board[i]=turn;b.textContent=turn;
        if(check(i,turn)){status.textContent=`${turn} wins!`;done=true}
        else if(board.every(Boolean)){status.textContent='Draw!';done=true}
        else{turn=turn==='X'?'O':'X';status.textContent=`Player ${turn}'s turn`}
      });
      b.style.cssText=cellStyle+(size>8?';width:27px;height:27px;font-size:15px':'');
      cells.push(b)
    }
    button('NEW GAME',body,()=>{board.fill('');turn='X';done=false;status.textContent='Player X starts';cells.forEach(b=>b.textContent='')});
    status.textContent='Player X starts';
  }

  function connect4(ctx){
    const {status,body}=shell(ctx.stage,'Connect Four','Players take turns. Connect four discs in any direction.');
    const board=Array.from({length:6},()=>Array(7).fill(''));let turn='X',done=false;
    const el=make('div',undefined,body);gridStyle(el,7,38);
    const cells=Array.from({length:42},(_,i)=>button('',el,()=>drop(i%7)));
    cells.forEach(b=>b.style.cssText=cellStyle);
    function won(r,c,p){for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){let count=1;for(const sign of [-1,1]){let y=r+dr*sign,x=c+dc*sign;while(y>=0&&y<6&&x>=0&&x<7&&board[y][x]===p){count++;y+=dr*sign;x+=dc*sign}}if(count>=4)return true}return false}
    function drop(c){if(done)return;let r=5;while(r>=0&&board[r][c])r--;if(r<0)return;board[r][c]=turn;cells[r*7+c].textContent=turn;cells[r*7+c].style.color=turn==='X'?'#ff8b67':'#9bd8ff';if(won(r,c,turn)){status.textContent=`${turn} wins!`;done=true}else if(board[0].every(Boolean)){status.textContent='Draw!';done=true}else{turn=turn==='X'?'O':'X';status.textContent=`Player ${turn}'s turn`}}
    button('NEW GAME',body,()=>{board.forEach(r=>r.fill(''));cells.forEach(b=>{b.textContent='';b.style.color='#d6f48e'});turn='X';done=false;status.textContent='Player X starts'})
  }

  function reversi(ctx){
    const {status,body}=shell(ctx.stage,'Reversi','Capture lines of your opponent’s pieces.');
    const n=8,b=Array(n*n).fill('');b[27]=b[36]='X';b[28]=b[35]='O';let turn='X',done=false;const el=make('div',undefined,body);gridStyle(el,8,36);const cells=[];
    function flips(i,p){let r=Math.floor(i/n),c=i%n,out=[];for(const [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){let y=r+dr,x=c+dc,path=[];while(y>=0&&y<n&&x>=0&&x<n&&b[y*n+x]&&b[y*n+x]!==p){path.push(y*n+x);y+=dr;x+=dc}if(y>=0&&y<n&&x>=0&&x<n&&b[y*n+x]===p)out.push(...path)}return out}
    function draw(){cells.forEach((c,i)=>{c.textContent=b[i]?'●':'';c.style.color=b[i]==='X'?'#111':'#eee';c.style.background='#32704c'});const x=b.filter(v=>v==='X').length,o=b.filter(v=>v==='O').length;status.textContent=done?`Final score — X ${x} : ${o} O`: `Player ${turn}'s turn · X ${x} : ${o} O`}
    for(let i=0;i<n*n;i++){let c=button('',el,()=>{if(done||b[i])return;let f=flips(i,turn);if(!f.length)return;b[i]=turn;f.forEach(j=>b[j]=turn);turn=turn==='X'?'O':'X';if(!b.some((v,j)=>!v&&flips(j,turn).length)){turn=turn==='X'?'O':'X';if(!b.some((v,j)=>!v&&flips(j,turn).length))done=true}draw()});c.style.cssText='width:36px;height:36px;padding:0;background:#32704c;border:1px solid #1b3828;border-radius:4px;font-size:24px';cells.push(c)}
    button('NEW GAME',body,()=>{b.fill('');b[27]=b[36]='X';b[28]=b[35]='O';turn='X';done=false;draw()});draw()
  }

  function mancala(ctx){
    const {status,body}=shell(ctx.stage,'Mancala','Move stones around the pits; collect the most in your store.');
    let pits=[4,4,4,4,4,4,0,4,4,4,4,4,4,0],turn=0,done=false;const el=make('div',undefined,body);
    function render(){el.innerHTML='';for(const row of [[12,11,10,9,8,7],[0,1,2,3,4,5]]){const line=make('div',undefined,el);line.style.cssText='display:flex;justify-content:center;gap:4px;margin:6px';row.forEach(i=>{let b=button(`${pits[i]}`,line,()=>move(i));b.style.cssText='width:42px;height:42px;border-radius:50%;background:#283039;color:#d5f18c;border:1px solid #526044'})}const stores=make('div',undefined,el);stores.textContent=`Player 1 store: ${pits[6]}     Player 2 store: ${pits[13]}`;status.textContent=done?'Game over — '+(pits[6]===pits[13]?'draw':`Player ${pits[6]>pits[13]?1:2} wins`):`Player ${turn+1}'s turn`}
    function finish(){for(let p=0;p<2;p++){let start=p===0?0:7;if(pits.slice(start,start+6).every(x=>x===0)){let other=p===0?7:0;for(let j=0;j<6;j++){pits[p===0?6:13]+=pits[other+j];pits[other+j]=0}done=true}}}
    function move(i){if(done||!((turn===0&&i<6)||(turn===1&&i>6&&i<13))||!pits[i])return;let stones=pits[i];pits[i]=0;let at=i;while(stones){at=(at+1)%14;if(turn===0&&at===13||turn===1&&at===6)continue;pits[at]++;stones--}if((turn===0&&at<6||turn===1&&at>6&&at<13)&&pits[at]===1){let opp=12-at;if(pits[opp]){pits[turn===0?6:13]+=pits[opp]+1;pits[opp]=0;pits[at]=0}}finish();if(!(turn===0&&at===6||turn===1&&at===13))turn=1-turn;render()}
    button('NEW GAME',body,()=>{pits=[4,4,4,4,4,4,0,4,4,4,4,4,4,0];turn=0;done=false;render()});render()
  }

  function sticks(ctx,id){
    const misere=id==='misere',title=misere?'Last Match':'Nim';const {status,body}=shell(ctx.stage,title,misere?'Take 1 or 2. Whoever takes the last match loses.':'Take 1, 2 or 3 stones. Avoid taking the last one.');
    let count=misere?17:21,turn=0,done=false;const pile=make('p',undefined,body);
    function draw(){pile.textContent='● '.repeat(count)||'Empty';status.textContent=done?`Player ${turn+1} wins!`:`Player ${turn+1}'s turn · ${count} left`}
    function take(n){if(done||n>count)return;count-=n;if(count===0){done=true;if(misere)turn=1-turn}else turn=1-turn;draw()}
    [1,2,3].slice(0,misere?2:3).forEach(n=>button(`Take ${n}`,body,()=>take(n)));
    button('NEW GAME',body,()=>{count=misere?17:21;turn=0;done=false;draw()});draw()
  }

  function rps(ctx){
    const {status,body}=shell(ctx.stage,'Rock Paper Scissors','First player to three round wins takes the match.');
    let score=[0,0],round=0;const result=make('p','',body);const choices=['Rock','Paper','Scissors'];
    function play(x){if(score[0]===3||score[1]===3)return;let y=Math.floor(Math.random()*3),winner=x===y?-1:(x-y+3)%3===1?0:1;round++;if(winner>=0)score[winner]++;result.textContent=`You: ${choices[x]} · CPU: ${choices[y]} · ${winner<0?'Tie':winner===0?'You win this round':'CPU wins this round'}`;status.textContent=`You ${score[0]} — ${score[1]} CPU`;if(score.includes(3))status.textContent=score[0]===3?'You win the match!':'CPU wins the match!'}
    choices.forEach((v,i)=>button(v,body,()=>play(i)));button('RESET',body,()=>{score=[0,0];round=0;status.textContent='First to three wins';result.textContent=''})
  }

  function pig(ctx){
    const {status,body}=shell(ctx.stage,'Pig Dice','Roll to build turn points, or bank them before the CPU rolls a 1.');
    let scores=[0,0],turn=0,turnPoints=0,done=false,cpuTimer=null;const info=make('p','',body);
    function draw(){info.textContent=`You ${scores[0]} · CPU ${scores[1]} · Turn points ${turnPoints}`;status.textContent=done?'Game over!':turn===0?'Your turn':'CPU turn'}
    function roll(){if(done||turn!==0)return;let d=1+Math.floor(Math.random()*6);if(d===1){turnPoints=0;turn=1;cpu()}else turnPoints+=d;draw()}
    function cpu(){cpuTimer=setTimeout(()=>{if(done||turn!==1)return;let d=1+Math.floor(Math.random()*6);if(d===1){turnPoints=0;turn=0}else{turnPoints+=d;if(turnPoints>=10){scores[1]+=turnPoints;turnPoints=0;turn=scores[1]>=40?1:0}}if(scores[1]>=40)done=true;draw()},700)}
    button('ROLL',body,roll);button('BANK',body,()=>{if(turn!==0||done||!turnPoints)return;scores[0]+=turnPoints;turnPoints=0;if(scores[0]>=40)done=true;else{turn=1;cpu()}draw()});button('NEW GAME',body,()=>{clearTimeout(cpuTimer);scores=[0,0];turn=0;turnPoints=0;done=false;draw()});setCleanup(ctx,()=>clearTimeout(cpuTimer));draw()
  }

  function higher(ctx){
    const {status,body}=shell(ctx.stage,'Higher or Lower','Predict whether the next card is higher or lower.');
    let card=1+Math.floor(Math.random()*13),streak=0;const current=make('h3',`${card}`,body);const result=make('p','',body);
    function play(direction){let next=1+Math.floor(Math.random()*13);result.textContent=`Next card: ${next} · ${next===card?'Same card':(next>card)===(direction==='higher')?'Correct!':'Not quite'}`;if(next!==card&&(next>card)===(direction==='higher'))streak++;else if(next!==card)streak=0;status.textContent=`Streak: ${streak}`;card=next;current.textContent=String(card)}
    button('HIGHER',body,()=>play('higher'));button('LOWER',body,()=>play('lower'));button('NEW CARD',body,()=>{card=1+Math.floor(Math.random()*13);streak=0;current.textContent=String(card);status.textContent='Predict the next card';result.textContent=''})
  }

  function guess(ctx){
    const {status,body}=shell(ctx.stage,'Number Detective','Guess the secret number from 1 to 100.');
    let answer=1+Math.floor(Math.random()*100),tries=0;const input=make('input',undefined,body);input.type='number';input.min='1';input.max='100';input.placeholder='Your guess';input.style.cssText='width:140px;padding:10px;background:#222;color:white;border:1px solid #555';
    const feedback=make('p','',body);button('GUESS',body,()=>{let n=Number(input.value);if(!Number.isInteger(n)||n<1||n>100){feedback.textContent='Enter a whole number from 1 to 100.';return}tries++;feedback.textContent=n===answer?`Correct in ${tries} guesses!`:n<answer?'Too low — try higher.':'Too high — try lower.';if(n===answer)status.textContent='Solved!'});button('NEW NUMBER',body,()=>{answer=1+Math.floor(Math.random()*100);tries=0;input.value='';feedback.textContent='';status.textContent='Guess the number'})
  }

  function blackjack(ctx){
    const {status,body}=shell(ctx.stage,'Blackjack','Hit or stand. Try to beat the dealer without going over 21.');
    let player=[],dealer=[],over=false;const info=make('p','',body),dealerText=make('p','',body);
    const draw=()=>{info.textContent=`You: ${player.join(', ')} (${player.reduce((a,b)=>a+b,0)})`;dealerText.textContent=`Dealer: ${dealer.join(', ')} (${dealer.reduce((a,b)=>a+b,0)})`};
    function end(){if(over)return;over=true;while(dealer.reduce((a,b)=>a+b,0)<17)dealer.push(1+Math.floor(Math.random()*10));let p=player.reduce((a,b)=>a+b,0),d=dealer.reduce((a,b)=>a+b,0);status.textContent=p>21?'Bust — dealer wins':d>21||p>d?'You win!':p===d?'Push — tie':'Dealer wins';draw()}
    function start(){player=[2+Math.floor(Math.random()*10),2+Math.floor(Math.random()*10)];dealer=[2+Math.floor(Math.random()*10),2+Math.floor(Math.random()*10)];over=false;status.textContent='Your move';draw()}
    button('HIT',body,()=>{if(over)return;player.push(1+Math.floor(Math.random()*10));if(player.reduce((a,b)=>a+b,0)>=21)end();else draw()});button('STAND',body,end);button('DEAL AGAIN',body,start);start()
  }

  function mastermind(ctx){
    const {status,body}=shell(ctx.stage,'Code Breaker','Crack the four-colour code. ● means right spot, ○ means colour only.');
    const colors=['Red','Blue','Green','Yellow','Purple','Orange'];let answer=Array.from({length:4},()=>Math.floor(Math.random()*6)),tries=0,done=false;
    const row=make('div',undefined,body);row.style.cssText='display:flex;justify-content:center;gap:5px;margin:12px';
    const selects=Array.from({length:4},()=>{let s=make('select',undefined,row);s.style.cssText='padding:8px;background:#222;color:white';colors.forEach((v,i)=>{let o=make('option',v,s);o.value=String(i)});return s});
    const result=make('div',undefined,body);
    button('CHECK CODE',body,()=>{if(done)return;tries++;let g=selects.map(s=>+s.value),exact=g.filter((v,i)=>v===answer[i]).length,remaining=answer.filter((v,i)=>v!==g[i]),near=0;g.forEach((v,i)=>{if(v!==answer[i]){let at=remaining.indexOf(v);if(at>=0){near++;remaining.splice(at,1)}}});let line=make('p',`${g.map(i=>colors[i]).join(' · ')}  |  ● ${exact}  ○ ${near}`,result);if(exact===4){status.textContent=`Solved in ${tries} guesses!`;done=true}else if(tries>=10){status.textContent=`Out of guesses. Code: ${answer.map(i=>colors[i]).join(', ')}`;done=true}else status.textContent=`Guess ${tries}/10`});
    button('NEW CODE',body,()=>window.startExtraGame('mastermind',ctx))
  }

  function hangman(ctx){
    const words=['GARDEN','PLANET','PUZZLE','ORANGE','CASTLE','BROWSER','ROCKET'];let word=words[Math.floor(Math.random()*words.length)],guessed=new Set(),mistakes=0,done=false;
    const {status,body}=shell(ctx.stage,'Word Rescue','Tap letters to reveal the hidden word.');
    const display=make('h2','',body),letters=make('div',undefined,body);letters.style.cssText='display:flex;gap:4px;justify-content:center;flex-wrap:wrap;max-width:380px;margin:auto';
    function render(){display.textContent=[...word].map(c=>guessed.has(c)?c:'_').join(' ');status.textContent=`Wrong guesses: ${mistakes}/6`;if([...word].every(c=>guessed.has(c))){status.textContent='You rescued the word!';done=true}if(mistakes>=6){status.textContent=`Game over — ${word}`;done=true}letters.querySelectorAll('button').forEach(b=>b.disabled=done||guessed.has(b.textContent))}
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(c=>button(c,letters,()=>{if(done)return;guessed.add(c);if(!word.includes(c))mistakes++;render()}));    button('NEW WORD',body,()=>window.startExtraGame('hangman',ctx));render()
  }

  function scramble(ctx){
    const words=['JUNGLE','PUZZLE','PLANET','ROCKET','GARDEN','CASTLE','BROWSER','ORBIT'];let index=0,score=0;
    const {status,body}=shell(ctx.stage,'Word Scramble','Unscramble each word.');const clue=make('h2','',body),input=make('input',undefined,body);input.placeholder='Your answer';input.style='padding:10px;background:#222;color:white;border:1px solid #555';const feedback=make('p','',body);
    function show(){let w=words[index%words.length],mix=w.split('').sort(()=>Math.random()-.5).join('');if(mix===w)mix=w.slice(1)+w[0];clue.textContent=mix;feedback.textContent=''}
    button('CHECK',body,()=>{if(input.value.trim().toUpperCase()===words[index%words.length]){score++;index++;status.textContent=`Correct · ${score} points`;input.value='';show()}else feedback.textContent='Try again.'});
    button('SKIP',body,()=>{index++;input.value='';show()});show()
  }

  function wordsearch(ctx){
    const words=['STAR','MOON','CODE','PLAY','GAME','CUBE','SHIP','TREE'];const word=words[Math.floor(Math.random()*words.length)],size=8,letters=Array.from({length:size*size},()=>String.fromCharCode(65+Math.floor(Math.random()*26))),row=Math.floor(Math.random()*size),col=Math.floor(Math.random()*(size-word.length+1));[...word].forEach((c,i)=>letters[row*size+col+i]=c);
    const {status,body}=shell(ctx.stage,'Word Search','Find the hidden word running left-to-right.');const el=make('div',undefined,body);gridStyle(el,size,34);let selected=[];
    letters.forEach((c,i)=>{let b=button(c,el,()=>{if(selected.includes(i)){selected=[];el.querySelectorAll('button').forEach(x=>x.style.background='#222731');return}selected.push(i);b.style.background='#56643c';if(selected.length===word.length){let answer=selected.map(j=>letters[j]).join('');status.textContent=answer===word?'Found it!':`Not ${answer} — tap to try again`;if(answer===word)el.querySelectorAll('button').forEach(x=>x.disabled=true);else setTimeout(()=>{selected=[];el.querySelectorAll('button').forEach(x=>x.style.background='#222731')},700)}});b.style.cssText='width:34px;height:34px;padding:0;background:#222731;color:white;border:1px solid #454b55;font-weight:bold'})
    status.textContent=`Find: ${word}`
  }

  function game2048(ctx){
    const {status,body}=shell(ctx.stage,'2048','Use arrow keys or the buttons to combine matching tiles.');
    let b=Array(16).fill(0),done=false;const el=make('div',undefined,body);gridStyle(el,4,58);const cells=Array.from({length:16},()=>{let x=make('div','',el);x.style.cssText='width:58px;height:58px;background:#283039;display:grid;place-items:center;font-size:20px;font-weight:bold;color:white';return x});
    function add(){let open=b.map((v,i)=>v?null:i).filter(v=>v!==null);if(open.length)b[open[Math.floor(Math.random()*open.length)]]=Math.random()<.9?2:4}
    function draw(){cells.forEach((c,i)=>{c.textContent=b[i]||'';c.style.background=b[i]?'#'+({2:'4c6842',4:'6e8b52',8:'a67242',16:'b65842',32:'9c3d4c',64:'753b72',128:'397a8a',256:'3f8f78',512:'ad9b38',1024:'d47738',2048:'c7f36b'}[b[i]]||'c7f36b'):'#283039';c.style.color=b[i]>=2048?'#111':'white'});if(b.includes(2048)){status.textContent='You made 2048!';done=true}}
    function move(dir){if(done)return;let changed=false;for(let line=0;line<4;line++){let ids=Array.from({length:4},(_,j)=>dir==='left'?line*4+j:dir==='right'?line*4+3-j:dir==='up'?j*4+line:(3-j)*4+line),vals=ids.map(i=>b[i]).filter(Boolean),out=[];for(let i=0;i<vals.length;i++){if(vals[i]===vals[i+1]){out.push(vals[i]*2);i++}else out.push(vals[i])}while(out.length<4)out.push(0);ids.forEach((i,j)=>{if(b[i]!==out[j])changed=true;b[i]=out[j]})}if(changed)add();draw()}
    const key=e=>{let d={'ArrowLeft':'left','ArrowRight':'right','ArrowUp':'up','ArrowDown':'down'}[e.key];if(d){e.preventDefault();move(d)}};addEventListener('keydown',key);setCleanup(ctx,()=>removeEventListener('keydown',key));
    [['←','left'],['→','right'],['↑','up'],['↓','down']].forEach(([t,d])=>button(t,body,()=>move(d)));button('NEW GAME',body,()=>{b.fill(0);done=false;b[Math.floor(Math.random()*16)]=2;add();draw()});b[5]=2;add();draw()
  }

  function sliding(ctx){
    const {status,body}=shell(ctx.stage,'Sliding Tiles','Tap a tile next to the empty space. Arrange 1–8.');
    let b=[1,2,3,4,5,6,7,8,0];for(let i=0;i<100;i++){let z=b.indexOf(0),opts=[z-3,z+3,...(z%3?[z-1]:[]),...(z%3<2?[z+1]:[])].filter(x=>x>=0&&x<9&&Math.abs(Math.floor(x/3)-Math.floor(z/3))+Math.abs(x%3-z%3)===1),j=opts[Math.floor(Math.random()*opts.length)];[b[z],b[j]]=[b[j],b[z]]}
    const el=make('div',undefined,body);gridStyle(el,3,66);const cells=[];
    function draw(){cells.forEach((c,i)=>{c.textContent=b[i]||'';c.style.background=b[i]?'#283039':'#111';c.disabled=!b[i]});status.textContent=b.slice(0,8).every((v,i)=>v===i+1)&&b[8]===0?'Solved!':'Tap a tile beside the empty space'}
    for(let i=0;i<9;i++){let c=button('',el,()=>{let z=b.indexOf(0);if(Math.abs(Math.floor(i/3)-Math.floor(z/3))+Math.abs(i%3-z%3)!==1)return;[b[i],b[z]]=[b[z],b[i]];draw()});c.style.cssText='width:66px;height:66px;background:#283039;color:#d6f48e;border:1px solid #454b55;font-size:26px';cells.push(c)}
    button('SHUFFLE',body,()=>{for(let i=0;i<100;i++){let z=b.indexOf(0),opts=[z-3,z+3,...(z%3?[z-1]:[]),...(z%3<2?[z+1]:[])].filter(x=>x>=0&&x<9&&Math.abs(Math.floor(x/3)-Math.floor(z/3))+Math.abs(x%3-z%3)===1),j=opts[Math.floor(Math.random()*opts.length)];[b[z],b[j]]=[b[j],b[z]]}draw()});draw()
  }

  function lights(ctx){
    const {status,body}=shell(ctx.stage,'Lights Out','Each move toggles a square and its neighbors. Turn all lights off.');
    let b=Array(25).fill(false);const el=make('div',undefined,body);gridStyle(el,5,46);const cells=[];
    function scramble(){b.fill(false);for(let n=0;n<18;n++){let i=Math.floor(Math.random()*25),r=Math.floor(i/5),col=i%5;[[r,col],[r-1,col],[r+1,col],[r,col-1],[r,col+1]].forEach(([y,x])=>{if(y>=0&&y<5&&x>=0&&x<5)b[y*5+x]=!b[y*5+x]})}}
    function draw(){cells.forEach((c,i)=>{c.textContent=b[i]?'●':'';c.style.background=b[i]?'#c7f36b':'#222731'});status.textContent=b.some(Boolean)?'Switch off all the lights':'All lights are off — solved!'}
    for(let i=0;i<25;i++){let c=button('',el,()=>{let r=Math.floor(i/5),col=i%5;[[r,col],[r-1,col],[r+1,col],[r,col-1],[r,col+1]].forEach(([y,x])=>{if(y>=0&&y<5&&x>=0&&x<5)b[y*5+x]=!b[y*5+x]});draw()});c.style.cssText='width:46px;height:46px;border:1px solid #454b55;color:#111;font-size:18px';cells.push(c)}
    button('NEW PUZZLE',body,()=>{scramble();draw()});scramble();draw()
  }

  function mines(ctx){
    const {status,body}=shell(ctx.stage,'Minefield','Reveal every safe square. Right-click or long-press to flag a mine.');
    const n=8,minesN=10;let mine=Array(n*n).fill(false),open=Array(n*n).fill(false),flag=Array(n*n).fill(false),ended=false;while(mine.filter(Boolean).length<minesN)mine[Math.floor(Math.random()*mine.length)]=true;
    const el=make('div',undefined,body);gridStyle(el,n,34);const cells=[];
    function count(i){let r=Math.floor(i/n),c=i%n,total=0;for(let y=Math.max(0,r-1);y<=Math.min(n-1,r+1);y++)for(let x=Math.max(0,c-1);x<=Math.min(n-1,c+1);x++)if(mine[y*n+x])total++;return total}
    function draw(){cells.forEach((c,i)=>{c.textContent=flag[i]?'⚑':open[i]?(mine[i]?'✹':count(i)||''):'';c.style.background=open[i]?'#35414a':'#222731'});if(open.filter((v,i)=>v&&!mine[i]).length===n*n-minesN){ended=true;status.textContent='All safe squares found!'}else status.textContent=ended?'Mine hit! Start a new board.':'Tap to reveal · right-click to flag'}
    cells.push(...Array.from({length:n*n},(_,i)=>{let c=button('',el,()=>{if(ended||flag[i])return;if(mine[i])ended=true;else open[i]=true;draw()});c.oncontextmenu=e=>{e.preventDefault();if(!ended&&!open[i])flag[i]=!flag[i],draw()};c.style.cssText='width:34px;height:34px;padding:0;background:#222731;color:#f5f5f5;border:1px solid #454b55';return c}));
    button('NEW BOARD',body,()=>window.startExtraGame('mines',ctx));draw()
  }

  function sudoku(ctx){
    const {status,body}=shell(ctx.stage,'Mini Sudoku','Fill each row, column and 2×2 box with 1–4.');
    const solution=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1],given=[0,3,5,6,9,10,12,15],values=Array(16).fill(0);given.forEach(i=>values[i]=solution[i]);
    const el=make('div',undefined,body);gridStyle(el,4,54);const cells=[];
    function check(){let ok=values.every((v,i)=>v===solution[i]);status.textContent=ok?'Solved!':'Tap empty cells to cycle 1–4. Check for the complete solution.'}
    for(let i=0;i<16;i++){let c=button('',el,()=>{if(given.includes(i))return;values[i]=values[i]%4+1;c.textContent=values[i];check()});c.style.cssText='width:54px;height:54px;background:#222731;color:#d6f48e;border:1px solid #596346;font-size:22px';if(given.includes(i)){c.textContent=values[i];c.style.background='#3a4148'}cells.push(c)}
    check()
  }

  function dots(ctx){
    const {status,body}=shell(ctx.stage,'Dots & Boxes','Choose an edge. Completing a box earns another move.');
    const n=3,edges=new Set(),owner=Array(9).fill(''),points=[0,0];let turn='X',done=false;const el=make('div',undefined,body);el.style.cssText='display:grid;grid-template-columns:repeat(7,32px);grid-template-rows:repeat(7,32px);gap:2px;justify-content:center;margin:14px auto';
    const boxEdges=(r,c)=>[`h${r}${c}`,`h${r+1}${c}`,`v${r}${c}`,`v${r}${c+1}`];
    function render(){status.textContent=done?`Final score — X ${points[0]} : ${points[1]} O`:`${turn}'s turn · X ${points[0]} : ${points[1]} O`;for(let r=0;r<n;r++)for(let c=0;c<n;c++){let idx=r*n+c,cell=el.children[(2*r+1)*7+2*c+1];cell.textContent=owner[idx];cell.style.color=owner[idx]==='X'?'#c7f36b':'#9bd8ff'}}
    for(let r=0;r<7;r++)for(let c=0;c<7;c++){
      let node;
      if(r%2===0&&c%2===0){node=make('div','•',el);node.style.cssText='display:grid;place-items:center;color:#ddd;font-size:26px;line-height:1'}
      else if((r%2===0&&c%2===1)||(r%2===1&&c%2===0)){
        let key=r%2===0?`h${r/2}${(c-1)/2}`:`v${(r-1)/2}${c/2}`;
        node=button('',el,()=>{if(done||edges.has(key))return;edges.add(key);let scored=false;for(let br=0;br<n;br++)for(let bc=0;bc<n;bc++){let i=br*n+bc;if(!owner[i]&&boxEdges(br,bc).every(e=>edges.has(e))){owner[i]=turn;points[turn==='X'?0:1]++;scored=true}}if(owner.every(Boolean))done=true;else if(!scored)turn=turn==='X'?'O':'X';node.textContent='━';node.style.background=turn==='X'?'#c7f36b':'#9bd8ff';render()});
        node.style.cssText='padding:0;background:#283039;border:0;color:#d6f48e;touch-action:manipulation'
      }else{node=make('div','',el);node.style.cssText='width:32px;height:32px;display:grid;place-items:center;background:#171b20;color:#ddd;font-size:20px'}
      node.style.gridRow=String(r+1);node.style.gridColumn=String(c+1)
    }
    button('NEW GAME',body,()=>window.startExtraGame('dots',ctx));render()
  }

  function battleship(ctx){
    const {status,body}=shell(ctx.stage,'Mini Battleship','Find all three hidden ship squares in the 5×5 ocean.');
    const n=5,ships=Array(25).fill(false),shots=Array(25).fill(false);let hits=0;let start=Math.floor(Math.random()*20);ships[start]=ships[start+1]=true;let v=Math.floor(Math.random()*5)*5+Math.floor(Math.random()*5);while(ships[v])v=Math.floor(Math.random()*25);ships[v]=true;
    const el=make('div',undefined,body);gridStyle(el,n,48);const cells=[];
    function draw(){cells.forEach((c,i)=>{c.textContent=shots[i]?(ships[i]?'✹':'·'):'';c.style.background=shots[i]&&ships[i]?'#a94e45':'#223746'});status.textContent=hits===3?'Fleet destroyed — you win!':`Hits: ${hits}/3`}
    for(let i=0;i<25;i++){let c=button('',el,()=>{if(shots[i]||hits===3)return;shots[i]=true;if(ships[i])hits++;draw()});c.style.cssText='width:48px;height:48px;background:#223746;color:white;border:1px solid #536a74;font-size:20px';cells.push(c)}
    button('NEW FLEET',body,()=>window.startExtraGame('battleship',ctx));draw()
  }

  function simon(ctx){
    const {status,body}=shell(ctx.stage,'Simon Sequence','Watch the flashes, then repeat the sequence.');
    const colors=['#e96558','#5cbf83','#568ee3','#e6c94e'];let seq=[],input=0,locked=true,timers=[];const buttons=[];
    const grid=make('div',undefined,body);gridStyle(grid,2,82);
    function flash(i){buttons[i].style.opacity='.45';timers.push(setTimeout(()=>buttons[i].style.opacity='1',320))}
    function show(){locked=true;input=0;seq.forEach((v,i)=>timers.push(setTimeout(()=>flash(v),500+i*650)));timers.push(setTimeout(()=>{locked=false;status.textContent=`Round ${seq.length} — repeat it`},500+seq.length*650))}
    function next(){seq.push(Math.floor(Math.random()*4));show()}
    colors.forEach((color,i)=>{let b=button('',grid,()=>{if(locked)return;flash(i);if(seq[input]!==i){status.textContent=`Wrong sequence — reached round ${seq.length-1}`;locked=true;return}if(++input===seq.length){status.textContent='Correct!';locked=true;timers.push(setTimeout(next,700))}});b.style.cssText=`width:82px;height:82px;background:${color};border:2px solid #ddd;border-radius:12px;opacity:1`;buttons.push(b)});
    button('START / RESTART',body,()=>{timers.forEach(clearTimeout);timers=[];seq=[];next()});setCleanup(ctx,()=>timers.forEach(clearTimeout));status.textContent='Press start to begin'
  }

  function mathSprint(ctx){
    const {status,body}=shell(ctx.stage,'Math Sprint','Answer as many as you can before the 30-second clock ends.');
    let score=0,seconds=30,timer=null,a,b;const question=make('h2','',body),input=make('input',undefined,body);input.type='number';input.placeholder='Answer';input.style='width:110px;padding:10px';
    function ask(){a=1+Math.floor(Math.random()*30);b=1+Math.floor(Math.random()*30);question.textContent=`${a} + ${b} = ?`}
    const result=make('p','',body);
    button('SUBMIT',body,()=>{if(!timer||seconds<=0)return;if(+input.value===a+b){score++;result.textContent='Correct!'}else result.textContent=`Not quite — ${a+b}`;input.value='';status.textContent=`Score ${score} · ${seconds}s`;ask()});
    button('START',body,()=>{clearInterval(timer);score=0;seconds=30;ask();status.textContent='30 seconds';timer=setInterval(()=>{seconds--;status.textContent=`Score ${score} · ${seconds}s`;if(seconds<=0){clearInterval(timer);timer=null;status.textContent=`Time! Final score: ${score}`}},1000)});
    setCleanup(ctx,()=>clearInterval(timer));ask()
  }

  function sequenceGame(ctx){
    const {status,body}=shell(ctx.stage,'Next Number','Find the next number in the sequence.');
    const patterns=[[2,4,6,8,10],[3,6,12,24,48],[1,4,9,16,25],[5,8,11,14,17],[1,1,2,3,5,8],[20,18,16,14,12]],answers=[12,96,36,20,13,10];let i=0;
    const seq=make('h2','',body),input=make('input',undefined,body);input.type='number';input.placeholder='Next number';input.style='width:140px;padding:10px;background:#222;color:white';
    const feedback=make('p','',body);
    function draw(){let p=patterns[i%patterns.length];seq.textContent=p.slice(0,-1).join(', ')+' , ?';feedback.textContent=''}
    button('CHECK',body,()=>{if(+input.value===answers[i%answers.length]){status.textContent='Correct!';i++;input.value='';draw()}else feedback.textContent='Try a different number.'});draw()
  }

  function maze(ctx){
    const {status,body}=shell(ctx.stage,'Maze Escape','Move from the green start to the red exit. Use arrows or the pad.');
    const map=['########','#..#...#','#..#.#.#','#....#.#','###..#.#','#......#','#.##...#','########'];let pos=[1,1],goal=[6,6];const el=make('div',undefined,body);gridStyle(el,8,34);const cells=[];
    function draw(){cells.forEach((c,i)=>{let r=Math.floor(i/8),x=i%8;c.textContent=r===pos[0]&&x===pos[1]?'●':r===goal[0]&&x===goal[1]?'★':'';c.style.background=map[r][x]==='#'?'#15191e':r===goal[0]&&x===goal[1]?'#8a463d':'#344236'});status.textContent=pos[0]===goal[0]&&pos[1]===goal[1]?'Escaped!':'Find the exit'}
    for(let i=0;i<64;i++){let c=make('div','',el);c.style.cssText='width:34px;height:34px;display:grid;place-items:center;color:#fff';cells.push(c)}
    function move(dr,dc){let y=pos[0]+dr,x=pos[1]+dc;if(y>=0&&y<8&&x>=0&&x<8&&map[y][x]==='.'){pos=[y,x];draw()}}
    const key=e=>{let m={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(m){e.preventDefault();move(...m)}};addEventListener('keydown',key);setCleanup(ctx,()=>removeEventListener('keydown',key));
    [['↑',-1,0],['↓',1,0],['←',0,-1],['→',0,1]].forEach(([t,y,x])=>button(t,body,()=>move(y,x)));button('RESET',body,()=>{pos=[1,1];draw()});draw()
  }

  function sokoban(ctx){
    const {status,body}=shell(ctx.stage,'Box Pusher','Push each crate onto a star. Boxes can only be pushed, not pulled.');
    const initial=['########','#......#','#......#','#......#','#......#','#......#','########'];let map=initial.map(r=>r.split('')),player=[4,3],boxes=[[2,3],[3,3]];const goals=[[1,4],[1,5]];const el=make('div',undefined,body);gridStyle(el,8,36);const cells=[];
    function draw(){cells.forEach((c,i)=>{let r=Math.floor(i/8),x=i%8,isBox=boxes.some(p=>p[0]===r&&p[1]===x),goal=goals.some(p=>p[0]===r&&p[1]===x);c.textContent=r===player[0]&&x===player[1]?'☺':isBox?'■':goal?'★':'';c.style.background=map[r][x]==='#'?'#15191e':'#334038'});status.textContent=goals.every(g=>boxes.some(b=>b[0]===g[0]&&b[1]===g[1]))?'All crates placed!':'Move with arrows or the direction pad'}
    for(let i=0;i<56;i++){let c=make('div','',el);c.style.cssText='width:36px;height:36px;display:grid;place-items:center;color:#fff';cells.push(c)}
    function move(dr,dc){let y=player[0]+dr,x=player[1]+dc,by=y+dr,bx=x+dc;if(map[y]?.[x]==='#')return;let at=boxes.findIndex(b=>b[0]===y&&b[1]===x);if(at>=0){if(map[by]?.[bx]==='#'||boxes.some((b,i)=>i!==at&&b[0]===by&&b[1]===bx))return;boxes[at]=[by,bx]}player=[y,x];draw()}
    const key=e=>{let m={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(m){e.preventDefault();move(...m)}};addEventListener('keydown',key);setCleanup(ctx,()=>removeEventListener('keydown',key));
    [['↑',-1,0],['↓',1,0],['←',0,-1],['→',0,1]].forEach(([t,y,x])=>button(t,body,()=>move(y,x)));button('RESET',body,()=>{map=initial.map(r=>r.split(''));player=[4,3];boxes=[[2,3],[3,3]];draw()});draw()
  }

  function nonogram(ctx){
    const {status,body}=shell(ctx.stage,'Pixel Picture','Fill cells to match every row and column clue.');
    const pattern=['01110','11011','11111','01110','00100'].map(r=>r.split('').map(v=>v==='1'));let cells=[];
    const hints=make('p','Rows: 3 · 2,2 · 5 · 3 · 1  |  Columns: 2 · 4 · 5 · 4 · 2',body);hints.style.fontSize='12px';
    const el=make('div',undefined,body);gridStyle(el,5,45);
    function check(){let ok=cells.every((c,i)=>c.dataset.on===(pattern[Math.floor(i/5)][i%5]?'1':'0'));status.textContent=ok?'Picture complete!':'Tap cells to fill or clear them.'}
    for(let i=0;i<25;i++){let c=button('',el,()=>{c.dataset.on=c.dataset.on==='1'?'0':'1';c.style.background=c.dataset.on==='1'?'#c7f36b':'#222731';check()});c.dataset.on='0';c.style.cssText='width:45px;height:45px;background:#222731;border:1px solid #596346';cells.push(c)}
  }

  function colorSort(ctx){
    const {status,body}=shell(ctx.stage,'Color Tubes','Sort each colour into one tube. Select a tube, then its destination.');
    let tubes=[['R','G','B'],['G','B','R'],['B','R','G'],[]],selected=-1;const el=make('div',undefined,body);el.style.cssText='display:flex;justify-content:center;gap:8px;margin:18px auto';const nodes=[];
    function draw(){nodes.forEach((b,i)=>{b.textContent=tubes[i].length?tubes[i].slice().reverse().join('\n'):'·';b.style.borderColor=selected===i?'#c7f36b':'#58616c'});status.textContent=tubes.slice(0,3).every(t=>!t.length||t.every(v=>v===t[0]))?'Sorted!':'Select a tube and move its top ball.'}
    function tap(i){if(selected<0){if(tubes[i].length)selected=i;draw();return}if(selected===i){selected=-1;draw();return}let ball=tubes[selected][tubes[selected].length-1],dest=tubes[i];if(dest.length<3&&(!dest.length||dest[dest.length-1]===ball)){dest.push(tubes[selected].pop());selected=-1}else if(tubes[i].length)selected=i;draw()}
    for(let i=0;i<4;i++){let b=button('',el,()=>tap(i));b.style.cssText='width:54px;height:130px;white-space:pre-line;line-height:1.5;background:#252a32;color:#9bd8ff;border:2px solid #58616c;border-radius:8px;font-size:19px';nodes.push(b)}
    button('RESET',body,()=>{tubes=[['R','G','B'],['G','B','R'],['B','R','G'],[]];selected=-1;draw()});draw()
  }

  function whack(ctx){
    const {status,body}=shell(ctx.stage,'Whack-a-Mole','Tap the glowing target before it moves. Score as many as you can.');
    let score=0,seconds=20,active=-1,timer=null,moveTimer=null;const area=make('div',undefined,body);area.style.cssText='display:grid;grid-template-columns:repeat(3,68px);gap:8px;justify-content:center;margin:15px auto';const holes=[];
    function spawn(){active=Math.floor(Math.random()*9);holes.forEach((b,i)=>b.style.background=i===active?'#c7f36b':'#283039')}
    function start(){clearInterval(timer);clearInterval(moveTimer);score=0;seconds=20;spawn();status.textContent='20 seconds';timer=setInterval(()=>{seconds--;status.textContent=`Score ${score} · ${seconds}s`;if(seconds<=0){clearInterval(timer);clearInterval(moveTimer);active=-1;status.textContent=`Time! Final score: ${score}`;holes.forEach(b=>b.style.background='#283039')}},1000);moveTimer=setInterval(spawn,650)}
    for(let i=0;i<9;i++){let b=button('●',area,()=>{if(i===active){score++;spawn();status.textContent=`Score ${score} · ${seconds}s`}});b.style.cssText='width:68px;height:58px;background:#283039;color:#101114;border:1px solid #454b55;border-radius:50%;font-size:24px';holes.push(b)}
    button('START',body,start);setCleanup(ctx,()=>{clearInterval(timer);clearInterval(moveTimer)})
  }

  function canvasShell(ctx,title,subtitle){
    const {status,body}=shell(ctx.stage,title,subtitle);
    const c=make('canvas',undefined,body);c.width=600;c.height=280;c.style.cssText='width:min(100%,600px);height:auto;background:#0a1117;touch-action:none;display:block;margin:auto';
    return {status,body,c,ctx:c.getContext('2d')}
  }

  function pong(ctx){
    const {status,body,c,ctx:g}=canvasShell(ctx,'Paddle Rally','Move with your finger/mouse or ↑ and ↓. Keep the rally going.');
    let y=.5,ball={x:.5,y:.5,vx:.38,vy:.24},cpu=.5,score=0,last=0,raf=0;const keys=new Set();
    const move=e=>{let r=c.getBoundingClientRect();y=Math.max(.08,Math.min(.92,(e.clientY-r.top)/r.height))};c.addEventListener('pointermove',move);
    const down=e=>keys.add(e.key),up=e=>keys.delete(e.key);addEventListener('keydown',down);addEventListener('keyup',up);
    function frame(t){let dt=Math.min((t-last)/1000||0,.03);last=t;if(keys.has('ArrowUp'))y-=dt*.9;if(keys.has('ArrowDown'))y+=dt*.9;y=Math.max(.08,Math.min(.92,y));ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;if(ball.y<.03||ball.y>.97)ball.vy*=-1;cpu+=(ball.y-cpu)*Math.min(1,dt*2);if(ball.x<.08&&Math.abs(ball.y-y)<.15){ball.vx=Math.abs(ball.vx);score++}if(ball.x>.92&&Math.abs(ball.y-cpu)<.15)ball.vx=-Math.abs(ball.vx);if(ball.x<0||ball.x>1){ball={x:.5,y:.5,vx:ball.x<0?.38:-.38,vy:(Math.random()-.5)*.6};status.textContent=`Rally score: ${score}`};g.fillStyle='#0a1117';g.fillRect(0,0,600,280);g.fillStyle='#c7f36b';g.fillRect(28,y*280-25,10,50);g.fillStyle='#9bd8ff';g.fillRect(562,cpu*280-25,10,50);g.beginPath();g.arc(ball.x*600,ball.y*280,8,0,7);g.fill();raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame);
    setCleanup(ctx,()=>{cancelAnimationFrame(raf);c.removeEventListener('pointermove',move);removeEventListener('keydown',down);removeEventListener('keyup',up)})
  }

  function flappy(ctx){
    const {status,c,ctx:g}=canvasShell(ctx,'Sky Hopper','Tap/click or press Space to flap. Fly through the gaps.');
    let y=.5,vy=0,gateX=1,gap=.5,score=0,over=false,last=0,raf=0;function flap(){if(over){y=.5;vy=0;gateX=1;score=0;over=false;return}vy=-.38}
    const down=e=>{if(e.key===' '){e.preventDefault();flap()}};addEventListener('keydown',down);c.addEventListener('pointerdown',flap);
    function frame(t){let dt=Math.min((t-last)/1000||0,.03);last=t;if(!over){vy+=dt*.85;y+=vy*dt;gateX-=dt*.35;if(gateX<-.08){gateX=1;gap=.25+Math.random()*.5;score++;status.textContent=`Gates cleared: ${score}`}if(y<.03||y>.97||(gateX>.12&&gateX<.19&&Math.abs(y-gap)>.22))over=true}g.fillStyle='#0a1117';g.fillRect(0,0,600,280);g.fillStyle='#73bca0';g.fillRect(gateX*600,0,42,(gap-.22)*280);g.fillRect(gateX*600,(gap+.22)*280,42,280);g.fillStyle='#c7f36b';g.beginPath();g.arc(90,y*280,12,0,7);g.fill();if(over){g.fillStyle='white';g.font='24px system-ui';g.fillText('Tap to restart',220,140)}raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame);
    setCleanup(ctx,()=>{cancelAnimationFrame(raf);removeEventListener('keydown',down);c.removeEventListener('pointerdown',flap)})
  }

  function fallingGame(ctx,kind){
    const title=kind==='dodge'?'Meteor Dodge':'Star Catcher',subtitle=kind==='dodge'?'Move left/right and avoid the falling rocks.':'Move the basket left/right to catch the falling stars.';
    const {status,c,ctx:g}=canvasShell(ctx,title,subtitle);let x=.5,items=[],score=0,last=0,spawn=0,over=false,raf=0,keys=new Set();
    const move=e=>{let r=c.getBoundingClientRect();x=Math.max(.05,Math.min(.95,(e.clientX-r.left)/r.width))};c.addEventListener('pointermove',move);
    const down=e=>keys.add(e.key),up=e=>keys.delete(e.key);addEventListener('keydown',down);addEventListener('keyup',up);
    function frame(t){let dt=Math.min((t-last)/1000||0,.03);last=t;if(!over){if(keys.has('ArrowLeft'))x-=dt*.75;if(keys.has('ArrowRight'))x+=dt*.75;x=Math.max(.05,Math.min(.95,x));spawn-=dt;if(spawn<=0){items.push({x:Math.random(),y:0});spawn=.75}items.forEach(o=>o.y+=dt*.32);for(const o of items)if(o.y>.84&&o.y<.96&&Math.abs(o.x-x)<.07){if(kind==='dodge')over=true;else{o.caught=true;score++}}items=items.filter(o=>o.y<1.05&&!o.caught);if(!over){score+=dt*.5;status.textContent=`Score ${Math.floor(score)}`}}g.fillStyle='#0a1117';g.fillRect(0,0,600,280);items.forEach(o=>{g.fillStyle=kind==='dodge'?'#e56f5c':'#f2d86c';g.beginPath();g.arc(o.x*600,o.y*280,11,0,7);g.fill()});g.fillStyle='#c7f36b';g.fillRect(x*600-35,236,70,20);if(over){g.fillStyle='white';g.font='24px system-ui';g.fillText('Hit! Tap to try again',190,140);c.onclick=()=>{x=.5;items=[];score=0;over=false}}raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame);
    setCleanup(ctx,()=>{cancelAnimationFrame(raf);c.removeEventListener('pointermove',move);removeEventListener('keydown',down);removeEventListener('keyup',up)})
  }

  function shooter(ctx){
    const {status,c,ctx:g}=canvasShell(ctx,'Star Patrol','Move with arrows or pointer. Tap/click or press Space to shoot.');
    let x=.5,shots=[],enemies=[],score=0,last=0,spawn=0,raf=0,keys=new Set();const move=e=>{let r=c.getBoundingClientRect();x=Math.max(.05,Math.min(.95,(e.clientX-r.left)/r.width))};c.addEventListener('pointermove',move);
    const fire=()=>shots.push({x,y:.82}),down=e=>{keys.add(e.key);if(e.key===' '){e.preventDefault();fire()}},up=e=>keys.delete(e.key);addEventListener('keydown',down);addEventListener('keyup',up);c.addEventListener('pointerdown',fire);
    function frame(t){let dt=Math.min((t-last)/1000||0,.03);last=t;if(keys.has('ArrowLeft'))x-=dt*.8;if(keys.has('ArrowRight'))x+=dt*.8;spawn-=dt;if(spawn<0){enemies.push({x:Math.random(),y:0});spawn=.9}shots.forEach(o=>o.y-=dt*.9);enemies.forEach(o=>o.y+=dt*.17);for(const s of shots)for(const e of enemies)if(!e.dead&&Math.abs(s.x-e.x)<.04&&Math.abs(s.y-e.y)<.06){e.dead=true;s.dead=true;score++}shots=shots.filter(o=>o.y>0&&!o.dead);enemies=enemies.filter(o=>o.y<1&&!o.dead);g.fillStyle='#0a1117';g.fillRect(0,0,600,280);g.fillStyle='#c7f36b';g.fillRect(x*600-14,235,28,20);g.fillStyle='#9bd8ff';shots.forEach(o=>g.fillRect(o.x*600-2,o.y*280,4,10));g.fillStyle='#f0785b';enemies.forEach(o=>{g.beginPath();g.arc(o.x*600,o.y*280,12,0,7);g.fill()});status.textContent=`Invaders hit: ${score}`;raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame);
    setCleanup(ctx,()=>{cancelAnimationFrame(raf);c.removeEventListener('pointermove',move);c.removeEventListener('pointerdown',fire);removeEventListener('keydown',down);removeEventListener('keyup',up)})
  }

  function targetHunt(ctx){
    const {status,body}=shell(ctx.stage,'Target Hunt','Click the moving targets as quickly as you can.');
    let score=0,seconds=20,interval=null,timer=null;const area=make('div',undefined,body);area.style.cssText='position:relative;width:min(100%,420px);height:230px;margin:12px auto;background:#111923;border:1px solid #48505c;border-radius:10px;overflow:hidden';
    const target=button('◎',area,()=>{score++;status.textContent=`Targets: ${score} · ${seconds}s`;move()});target.style.cssText='position:absolute;width:52px;height:52px;border-radius:50%;background:#c7f36b;color:#111;font-size:26px;border:0;touch-action:manipulation';
    function move(){target.style.left=Math.floor(Math.random()*85)+'%';target.style.top=Math.floor(Math.random()*75)+'%'}
    function start(){clearInterval(interval);clearInterval(timer);score=0;seconds=20;move();status.textContent='20 seconds';interval=setInterval(move,900);timer=setInterval(()=>{seconds--;status.textContent=`Targets: ${score} · ${seconds}s`;if(seconds<=0){clearInterval(interval);clearInterval(timer);target.disabled=true;status.textContent=`Time! You hit ${score} targets.`}},1000);target.disabled=false}
    button('START',body,start);setCleanup(ctx,()=>{clearInterval(interval);clearInterval(timer)})
  }

  function precision(ctx){
    const {status,body}=shell(ctx.stage,'Ten-Second Timer','Start the clock, then stop as close to 10.00 seconds as possible.');
    let start=0,interval=0,running=false;const display=make('h2','10.00',body);
    function stop(){if(!running)return;running=false;clearInterval(interval);let elapsed=(performance.now()-start)/1000;display.textContent=elapsed.toFixed(2);let diff=Math.abs(elapsed-10);status.textContent=diff<.1?'Amazing timing!':`${(diff*1000).toFixed(0)} ms away from 10 seconds`}
    button('START',body,()=>{if(running)return;start=performance.now();running=true;status.textContent='Stop at 10.00';interval=setInterval(()=>display.textContent=((performance.now()-start)/1000).toFixed(2),20)});
    button('STOP',body,stop);button('RESET',body,()=>{running=false;clearInterval(interval);display.textContent='10.00';status.textContent='Ready when you are'});setCleanup(ctx,()=>clearInterval(interval))
  }

  function typingDash(ctx){
    const {status,body}=shell(ctx.stage,'Typing Dash','Type each word correctly to score. You have 30 seconds.');
    const words=['orbit','garden','puzzle','meteor','castle','runner','planet','memory','rocket','jungle'];let score=0,seconds=30,timer=null;const prompt=make('h2','',body),input=make('input',undefined,body);input.placeholder='Type the word';input.autocomplete='off';input.style='width:180px;padding:10px;background:#222;color:white;border:1px solid #555';const feedback=make('p','',body);let word='';
    function next(){word=words[Math.floor(Math.random()*words.length)];prompt.textContent=word;input.value='';input.focus()}
    input.addEventListener('input',()=>{if(timer&&input.value.trim().toLowerCase()===word){score++;feedback.textContent='Nice!';next();status.textContent=`Words ${score} · ${seconds}s`}});
    button('START',body,()=>{clearInterval(timer);score=0;seconds=30;next();status.textContent='30 seconds';input.disabled=false;timer=setInterval(()=>{seconds--;status.textContent=`Words ${score} · ${seconds}s`;if(seconds<=0){clearInterval(timer);timer=null;status.textContent=`Time! You typed ${score} words.`;input.disabled=true}},1000)});
    setCleanup(ctx,()=>clearInterval(timer))
  }

  function colorFocus(ctx){
    const {status,body}=shell(ctx.stage,'Color Focus','Choose the ink colour, not the word itself.');
    const colors=['RED','BLUE','GREEN','YELLOW'];let score=0,seconds=25,word='',ink='',timer=null;const label=make('h2','',body),info=make('p','',body);
    function next(){word=colors[Math.floor(Math.random()*4)];ink=colors[Math.floor(Math.random()*4)];label.textContent=word;label.style.color=ink.toLowerCase()}
    colors.forEach(c=>button(c,body,()=>{if(!timer)return;if(c===ink)score++;else score=Math.max(0,score-1);next();info.textContent=`Score ${score}`}));
    button('START',body,()=>{clearInterval(timer);score=0;seconds=25;next();timer=setInterval(()=>{seconds--;status.textContent=`${seconds}s remaining`;if(seconds<=0){clearInterval(timer);timer=null;status.textContent=`Time! Score: ${score}`}},1000)});
    status.textContent='Press start to begin';setCleanup(ctx,()=>clearInterval(timer))
  }

  function memoryGrid(ctx){
    const {status,body}=shell(ctx.stage,'Grid Memory','Remember the highlighted squares, then tap those same squares.');
    let level=1,answer=[],chosen=new Set(),locked=true,timers=[];const n=4,el=make('div',undefined,body);gridStyle(el,n,48);const cells=[];
    function startRound(){timers.forEach(clearTimeout);timers=[];chosen.clear();locked=true;answer=[];let count=Math.min(2+level,8);while(answer.length<count){let x=Math.floor(Math.random()*16);if(!answer.includes(x))answer.push(x)}cells.forEach(c=>{c.style.background='#222731';c.textContent=''});status.textContent=`Memorize ${count} squares`;answer.forEach((v,i)=>timers.push(setTimeout(()=>cells[v].style.background='#c7f36b',400+i*430)));timers.push(setTimeout(()=>{answer.forEach(v=>cells[v].style.background='#222731');locked=false;status.textContent=`Select ${count} squares`},400+count*430))}
    for(let i=0;i<16;i++){let c=button('',el,()=>{if(locked||chosen.has(i))return;chosen.add(i);c.style.background='#9bd8ff';if(chosen.size===answer.length){locked=true;let ok=answer.every(v=>chosen.has(v));if(ok){level++;status.textContent=`Correct! Level ${level}`;timers.push(setTimeout(startRound,700))}else{status.textContent='Not quite — try that level again';level=Math.max(1,level-1);timers.push(setTimeout(startRound,900))}}});c.style.cssText='width:48px;height:48px;background:#222731;border:1px solid #454b55';cells.push(c)}
    button('START / RESTART',body,()=>{level=1;startRound()});setCleanup(ctx,()=>timers.forEach(clearTimeout));status.textContent='Press start to begin'
  }

  window.EXTRA_GAME_CATALOG=catalog;
  window.startExtraGame=(id,ctx)=>{
    switch(id){
      case 'connect4':connect4(ctx);break;
      case 'gomoku':localGrid(ctx,id,11,5);break;
      case 'reversi':reversi(ctx);break;
      case 'dots':dots(ctx);break;
      case 'mancala':mancala(ctx);break;
      case 'nim':case 'misere':sticks(ctx,id);break;
      case 'rps':rps(ctx);break;
      case 'pig':pig(ctx);break;
      case 'battleship':battleship(ctx);break;
      case 'higher':higher(ctx);break;
      case 'guess':guess(ctx);break;
      case 'blackjack':blackjack(ctx);break;
      case 'mastermind':mastermind(ctx);break;
      case 'hangman':hangman(ctx);break;
      case 'scramble':scramble(ctx);break;
      case 'wordsearch':wordsearch(ctx);break;
      case '2048':game2048(ctx);break;
      case 'slide':sliding(ctx);break;
      case 'lights':lights(ctx);break;
      case 'mines':mines(ctx);break;
      case 'sudoku':sudoku(ctx);break;
      case 'simon':simon(ctx);break;
      case 'math':mathSprint(ctx);break;
      case 'sequence':sequenceGame(ctx);break;
      case 'maze':maze(ctx);break;
      case 'sokoban':sokoban(ctx);break;
      case 'nonogram':nonogram(ctx);break;
      case 'colorsort':colorSort(ctx);break;
      case 'whack':whack(ctx);break;
      case 'pong':pong(ctx);break;
      case 'flappy':flappy(ctx);break;
      case 'shooter':shooter(ctx);break;
      case 'dodge':case 'catch':fallingGame(ctx,id);break;
      case 'target':targetHunt(ctx);break;
      case 'precision':precision(ctx);break;
      case 'typing':typingDash(ctx);break;
      case 'colorcode':colorFocus(ctx);break;
      case 'memorygrid':memoryGrid(ctx);break;
      default:return false;
    }
    return true;
  };
})();
