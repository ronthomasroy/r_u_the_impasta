/* app.js - Imposter Game logic */
(function(){
  const DEFAULT_WORDS = ["laptop","apple","river","chair","piano","rocket","book","pizza","camera","bottle","phone","guitar","dog","cat","tree"];

  const el = id => document.getElementById(id);
  const numPlayersInput = el('numPlayers');
  const startBtn = el('startBtn');
  const addWordBtn = el('addWordBtn');
  const wordInput = el('wordInput');
  const wordListEl = el('wordList');
  const roleModal = el('roleModal');
  const roleCard = document.querySelector('.roleCard');
  const passModal = el('passModal');
  const passConfirmBtn = el('passConfirmBtn');
  const roleHeader = el('roleHeader');
  const roleIcon = el('roleIcon');
  const roleText = el('roleText');
  const secretWordEl = el('secretWord');
  const roleHint = el('roleHint');
  const nextPlayerBtn = el('nextPlayerBtn');

  let customWords = [];
  let players = 3;
  let secretWord = '';
  let imposterIndex = 0;
  let currentIndex = 0;
  let roles = [];

  function renderWordList(){
    wordListEl.innerHTML = '';
    customWords.forEach((w,i)=>{
      const li = document.createElement('li');
      li.textContent = w;
      li.title = 'Click to remove';
      li.addEventListener('click', ()=>{ customWords.splice(i,1); renderWordList(); });
      wordListEl.appendChild(li);
    });
  }

  addWordBtn.addEventListener('click', ()=>{
    const val = wordInput.value.trim();
    if(!val) return;
    customWords.push(val);
    wordInput.value = '';
    renderWordList();
  });

  startBtn.addEventListener('click', ()=>{
    players = Math.max(3, parseInt(numPlayersInput.value) || 3);
    // choose secret word from custom or default
    const pool = (customWords.length >= 1) ? customWords : DEFAULT_WORDS;
    secretWord = pool[Math.floor(Math.random()*pool.length)];
    // pick imposter
    imposterIndex = Math.floor(Math.random()*players);
    // roles array
    roles = Array.from({length:players}, (_,i)=> i===imposterIndex ? 'imposter' : 'player');
    currentIndex = 0;
    showRole(currentIndex);
  });

  function showRole(index){
    const playerNum = index+1;
    roleHeader.textContent = `Player ${playerNum}`;
    roleCard.classList.remove('imposter');
    if(roles[index] === 'imposter'){
      // show imposter view
      roleIcon.textContent = '🙈';
      roleText.textContent = `YOU ARE THE IMPOSTER!`;
      secretWordEl.textContent = '';
      roleHint.textContent = `Try to blend in without knowing the secret word`;
      roleCard.classList.add('imposter');
    } else {
      roleIcon.textContent = '👁️';
      roleText.textContent = `Your secret word is:`;
      secretWordEl.textContent = secretWord;
      roleHint.textContent = `Remember this word and find the imposter`;
    }
    nextPlayerBtn.textContent = (index === players-1) ? 'All Seen' : 'Next Player';
    roleModal.classList.remove('hidden');
  }

  // Single Next button handler. This avoids adding/removing listeners dynamically
  nextPlayerBtn.addEventListener('click', ()=>{
    // If we're showing the end summary, treat this as "New Game" and reset
    if(roleCard.classList.contains('end')){
      roleModal.classList.add('hidden');
      resetToSetup();
      roleCard.classList.remove('end');
      nextPlayerBtn.textContent = 'Next Player';
      return;
    }

    // Hide the role view and show the pass-device divider so the next player can't see the previous role
    roleModal.classList.add('hidden');
    passModal.classList.remove('hidden');
  });

  // When the next person is ready, show their role (or the end card if everyone has seen)
  passConfirmBtn.addEventListener('click', ()=>{
    passModal.classList.add('hidden');
    // If currentIndex was the last player's index, we've finished and should show the end card
    if(currentIndex >= players-1){
      // small delay for a smoother transition
      setTimeout(()=> showEndCard(), 200);
      return;
    }
    // otherwise advance to the next player and show their role
    currentIndex++;
    setTimeout(()=> showRole(currentIndex), 200);
  });

  function showEndCard(){
    // Show a small end summary modal in the role modal area
    roleHeader.textContent = `Game Started!`;
    roleIcon.textContent = '✨';
    roleText.textContent = `${players} players have seen their roles`;
    secretWordEl.textContent = '';
    roleHint.textContent = `Take turns describing the word without saying it. Vote after discussion.`;
    nextPlayerBtn.textContent = 'New Game';
    roleCard.classList.remove('imposter');
    // mark the role card as being in the end state so the single handler treats the button as New Game
    roleCard.classList.add('end');
    roleModal.classList.remove('hidden');
  }

  function resetToSetup(){
    // reset to initial state
    currentIndex = 0; roles = []; secretWord = '';
  }

  // small extra: allow pressing Enter to add word
  wordInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter'){ addWordBtn.click(); } });

  // init bubble motion slight randomness
  function initBubbles(){
    const b = document.querySelectorAll('.bubble');
    b.forEach((el,i)=>{
      el.style.transformOrigin = '50% 50%';
      const dur = 9 + Math.random()*8;
      el.style.animationDuration = dur + 's';
      el.style.opacity = 0.85 - Math.random()*0.3;
    });
  }

  initBubbles();
  renderWordList();
})();