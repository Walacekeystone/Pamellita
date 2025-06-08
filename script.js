const welcome = document.getElementById("welcome");
const book = document.getElementById("book");
const content = document.getElementById("content");
const finalText = document.getElementById("finalText");
const letterContent = document.getElementById("letterContent");
const nameInput = document.getElementById("nameInput");

let userName = "";
let currentPage = 0;

// Texto da história (páginas do livro)
const pages = [
  `Parabéns!<br><br>
  Você ganhou um vale história. Nossa história será narrada 
  pelo meu ponto de vista!<br><br>
  Deseja se perder por essa mini biblioteca comigo?<br><br>
  <img src="For-you.png" alt="Snoopy romântico" style="width: 255px; border-radius: 20px;">`,

  `Lembro do dia que te conheci. Você havia acabado de chegar na nossa igreja.<br><br>
  Nosso líder, Lucas, se aproximou e disse:<br>
  — "Olá, pessoal. Essa é a Pamella, ela é nova e gostaria que vocês mostrassem a igreja para ela."<br><br>
  Naquele momento, olhei para você… e não pude deixar de perceber o quanto estava envergonhada, 
  mesmo tentando disfarçar. Seu jeito quieto, o olhar meio perdido, mas atento… era impossível não notar.<br><br>
  As pessoas que estavam na minha mesa se levantaram e te levaram até a nossa sala, onde aconteceria a aula. <br><br>
  Mas algo me incomodou.<br>
  “Só até a sala? E o resto da igreja?” — pensei.
  <img src="Snoopy-questionando.png" alt="Snoopy questionando" style="width: 255px; border-radius: 20px;">`,

  `Então, reuni toda a minha coragem que eu nem sabia que tinha, me aproximei, morrendo de vergonha, e soltei:<br>
  — "Eh, oi... quer dar uma voltinha?"<br><br>
  Ok... não foram as melhores palavras. Você me olhou, meio sem saber o que responder, e disse, meio rindo, meio tímida:<br>
  — "É... hm... não..."<br><br>
  Naquele momento, eu só queria que aparecesse um buraco bem fundo no chão... e que eu pudesse me jogar dentro dele.<br><br>
  A vergonha me consumiu. Fiquei me perguntando:<br>
  “Meu Deus... ela nunca mais vai querer falar comigo. Como eu pude ser tão desastrado assim?”<br><br>
  Meu único objetivo era apresentar a igreja para ela... e consegui falhar até nisso.
  <img src="Snoopy-abatido-transparente.png" alt="Snoopy caído desmoronado" style="width: 255px; border-radius: 20px;">`,

  `O tempo foi passando... e, de longe, eu te observava.<br><br>
  Às vezes, me pegavam notando detalhes que os outros pareciam não perceber.<br><br>
  Lembro como se fosse ontem, a primeira vez que vi quando mudou seu cabelo. Foi no JUPC.<br><br>
  Sem nem perceber, deixei escapar em voz alta:<br>
  — "Uau, que cabelo lindo!"<br><br>
  As pessoas que estavam perto de mim começaram a rir da minha reação, eu ri junto, meio sem jeito.<br><br>
  Eu pensei em ir até você e falar..., mas, como sempre, meus pensamentos me travavam:<br>
  “Deixa... amanhã você fala...”
  <img src="Deixa-pra-la.png" alt="Snoopy deixa pra la" style="width: 255px; border-radius: 20px;">`,

  `Até que de repente...<br>
  — "Oi" — você me disse, acenando na minha direção.<br><br>
  Eu estava sentado no meu lugar na orquestra, com o violino na mão, pronto pra começar.<br><br>
  Na hora, fiquei tipo… “Ué?” Olhei pra trás, só pra ter certeza de que você não estava falando com mais ninguém.<br><br>
  E adivinha? Não tinha absolutamente ninguém atrás de mim.<br><br>
  Mesmo assim, perguntei, meio desconfiado:<br>
  — “Eu???”<br><br>
  Você confirmou, fazendo aquele joinha simpático, e eu, sem saber direito o que fazer, respondi:<br>
  — “Aaaah, oiii…”<br><br>
  Você riu de leve. E olha… que risada bonita.
  <img src="Hi-hello-kitty1.png" alt="Oi hello kitty1" style="width: 220px; border-radius: 20px;">`,

  `Aquele "oi" ficou ecoando na minha cabeça por dias...<br><br>
  Até que você curtiu uma música nas minhas notas.<br>
  “Ela gosta disso?” — pensei, meio surpreso, meio bobo.<br><br>
  E então veio aquele post… uma música natalina. -"Vou puxar assunto" penso<br><br>
  Começamos a falar de música, de clássicos... e, do nada, já falávamos sobre a Sala São Paulo.<br><br>
  Então perguntei:<br>
  — “Nunca teve a chance de ir?”<br><br>
  E você, do jeitinho mais fofo, respondeu que não, mas que espera um dia poder ir.
  <img src="Stitch-encantado.png" alt="Stitch encantado" style="width: 255px; border-radius: 20px;">`,

  `Fingi estar tranquilo:<br>
  — “Ah, qualquer dia a gente marca.”<br><br>
  Mas, por dentro, eu já estava decidido.<br>
  Abri o site, fiquei esperando liberar... e assim que abriu, comprei.<br><br>
  Quando chegou o dia de te chamar... estava bem nervoso de ir até você.<br><br>
  Você estava com o pessoal na aula de música.<br>
  Respirei fundo, me aproximei e falei.<br><br>
  E você... aceitou sem pensar duas vezes.<br><br>
  Saí dali sorrindo sozinho, bobo, feliz...
  <img src="Pernalonga-estiloso.png" alt="pernalonga saindo no estilo" style="width: 255px; border-radius: 20px;">`,

  `E quando finalmente chegou o dia...<br><br>
  Lá estávamos nós. E sim, teve aqueles silêncios constrangedores. Eu morria de vergonha.<br><br>
  Mas... sabe? Mesmo assim, eu estava feliz. Feliz por estar ali, do seu lado.<br><br>
  E quanto mais você se abria, mais eu descobria o quão incrível você é.<br><br>
  E quer saber? Essa é só uma parte da nossa história, que eu espero escrever por muito, muito tempo... 💜
  <img src="Snoopy-hello-kitty.png" alt="Snoopy e Hello kitty de mãos dadas" style="width: 280px; border-radius: 20px;">`
];

// Texto final da carta
const finalLetter = `
Querida Pamella,<br><br>
Espero que esse gesto tenha lhe trazido bons sorrisos.
Foi a primeira vez que fiz um site do zero sozinho, então espero que não repare em algumas imperfeições. Rsrsrs..<br><br>
Com carinho,<br>
Walace 💜
`;

// Inicia a história
function fadeInMusic(audioElement, duration = 4000) {
  audioElement.volume = 0;
  audioElement.play();

  const step = 0.05; // quanto aumenta o volume a cada passo
  const intervalTime = duration * step; // tempo entre cada aumento

  const fadeInterval = setInterval(() => {
    if (audioElement.volume < 1.0) {
      audioElement.volume = Math.min(audioElement.volume + step, 1);
    } else {
      clearInterval(fadeInterval);
    }
  }, intervalTime);
}

function startStory() {
  const userName = nameInput.value.trim();

  if (userName.toLowerCase() !== "pâmella" && userName.toLowerCase() !== "pamellita") {
    alert("Ops, só a Pâmella pode continuar.");
    nameInput.value = "";
    return;
  }

  welcome.style.display = "none";
  book.style.display = "flex";
  document.getElementById("navigation").style.display = "flex";

  currentPage = 0;
  showPage(currentPage);
  generateParticles();

  // Tocar a música com fade in
  const music = document.getElementById("backgroundMusic");
  if (music) {
    fadeInMusic(music, 8000); // duração do fade in em ms (4 segundos)
  }
}



// Mostra uma página específica
function showPage(pageIndex) {
  if (pageIndex < 0 || pageIndex >= pages.length) return;

  content.innerHTML = pages[pageIndex];

  const backButton = document.querySelector(".back-button");
  const nextButton = document.querySelector(".next-button");
  const finalButton = document.getElementById("finalButton");

  backButton.style.display = pageIndex === 0 ? "none" : "inline-block";

  if (pageIndex === pages.length - 1) {
    nextButton.style.display = "none"; // Esconde Próxima
    finalButton.style.display = "inline-block"; // Mostra Final
  } else {
    nextButton.style.display = "inline-block";
    finalButton.style.display = "none";
  }
}
document.getElementById("finalButton").addEventListener("click", () => {
  document.getElementById("book").style.display = "none";
  document.getElementById("navigation").style.display = "none";
  document.getElementById("finalText").style.display = "flex";
  document.getElementById("letterContent").innerHTML = finalLetter;
});


// Avança para a próxima página
function nextPage() {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage(currentPage);
  } else if (currentPage === pages.length - 1) {
    book.style.display = "none";
    document.getElementById("navigation").style.display = "none";
    finalText.style.display = "flex";
    letterContent.innerHTML = finalLetter;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });

}

// Volta para a página anterior
function previousPage() {
  if (currentPage > 0) {
    currentPage--;
    showPage(currentPage);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // <<< aqui também
  }
}


// Reinicia tudo
function restartBook() {
  finalText.style.display = "none";
  welcome.style.display = "flex";
  book.style.display = "none";
  document.getElementById("navigation").style.display = "flex";
  nameInput.value = "";
  userName = "";
  currentPage = 0;

  // Reseta a página para a inicial e atualiza os botões
  showPage(currentPage);
}


// Gera as partículas animadas
function generateParticles() {
  const particles = document.getElementById("particles");
  const symbols = ["💜", "⭐", "🎶", "✨", "💖"];

  for (let i = 0; i < 40; i++) {
    const span = document.createElement("span");
    span.className = "particle";
    span.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (Math.random() * 5 + 5) + "s";
    span.style.fontSize = (Math.random() * 20 + 10) + "px";
    particles.appendChild(span);
  }
}

// Event listeners
document.getElementById("startBtn").addEventListener("click", startStory);
document.querySelector(".next-button").addEventListener("click", nextPage);
document.querySelector(".back-button").addEventListener("click", previousPage);
document.querySelector(".restart-button").addEventListener("click", restart);

// Botão para mostrar o conteúdo final
document.getElementById("finalButton").addEventListener("click", () => {
  document.getElementById("finalContent").style.display = "block";
  document.getElementById("finalButton").style.display = "none";
});
