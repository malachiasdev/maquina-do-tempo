const dataEL = document.getElementById("data");
const fotoEL = document.getElementById("foto");
const legendaEL = document.getElementById("legenda");
const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");

const momentos = [
  {
    data: "18 de out 2025",
    imagem: "18out.jpeg",
    texto: `Eu lembro que eu escrevi um 'oi' mas eu apaguei pq fiquei com vergonha<br>
Depois que vc me respondeu eu ainda profetizei nosso futuro com uma grande cantada<br>
'Só mudaria uma coisa em você… seu estado civil rs'`
  },
  {
    data: "25 de out 2025",
    imagem: "25nov.jpeg",
    texto: ` Nosso primeiro beijo. Eu estava morrendo de vergonha de beijar voce e voce<br>
    tal qual uma loba querendo me devorar desde SEMPRE. Mulher louca sapatona louca senhor`
  },
  {
    data: "8 de nov 2025",
    imagem: "8nov.jpeg",
    texto: `Nosso primeiro DATE!!!!!! Eu tava muito feliz por estar com voce!!!! nesse dia<br>
    eu tive meu primeiro pensamento de futuro com voce, percebi que gostava ate demais<br>
    da sua compania<br>
    tambem lembro que vc jogou um jogo de corrida e nao sabia dirigir bateu o carro cabo o frei`
  },
  {
    data: "25 de nov 2025",
    imagem: "25out.jpeg",
    texto: ` Um mes de ficamento, nem eu nem voce lembramos e eu acho que iso define muito a gente<br>
    Eu lembro que a gnt ficou sentada no jardim da faculdade conversando e eu nem tinha aula esse dia<br>
    nao conta pra ninguem, eu AMO conversar com voce`
  },
  {
    data: "7 de dez 2025",
    imagem: "7dez.jpeg",
    texto: ` Nosso primeiro show juntas como um saBOR casal!!! E tambem primeira vez que<br>
    dormimos juntas rs`
  },
  {
    data: "Não vou comentar rs",
    imagem: "77dez.jpeg",
    texto: ` rs a melhor decisão q eu tomei na vida foi te chamar pra ir pro meu quarto`
  },
  {
    data: "7 dez 2025",
    imagem: "88dez.jpeg",
    texto: `Essa foto sapatonas loucas senhor<br>
    foi aqui q eu percebi q te amava`
  },
  {
    data: "23 dez 2025",
    imagem: "23dez.jpeg",
    texto: `O DIA Q SAIU A NOTICIA Q O MUNDO NAO ACREDITOU<br>
    Eu disse q te amava e voce ficou BEGE`
  },
  {
    data: "31 dez 2025",
    imagem: "31dez.jpeg",
    texto: ` Se passar ano novo com ficante eh feio somos horrosas`
  },
  {
    data: "3 jan 2026",
    imagem: "3jan.jpeg",
    texto: `Te dei flores pq voce disse q amava<br>
    quebrei a regra da musica posso ate n te dar flores `
  },
  {
    data: "11 jan 2026",
    imagem: "11jan.jpeg",
    texto: ` Quando minha disse q vc agora era da familia<br>
    EU QUE FIQUEI BEGE`
  },
   {
    data: "21 jan 2026",
    imagem: "21jan.jpeg",
    texto: ` Quando eu disse q nunc afui num rodizio de japa e voce me levou<br>
    cada momento com voce é muito especial pra mim!!! lembro que quase te matei<br>
    pq te fiz comer wassabi`
  },
   {
    data: "25 jan 2026",
    imagem: "vishkk.jpeg",
    texto: ` TRES MESES JUNTAS!!!! Eu nao tenho uma foto nossa nesse dia<br>
    mas a gente foi naqle festival de musica eletronica<br>
    tomamo chuva e voce achou q eu ia odiar e ter crise de autismo<br>
    meu sincero te amo !! cada momento com voce é a melhor escolha q eu faço!!`
  },
   {
    data: "7 fev 2026",
    imagem: "7fev.jpeg",
    texto: `Nosso primeiro carnaval juntas!!! Voce bebada eh um perigo para a sociedade<br>
    nos dois dias voce ficou bem crazy e queria me devorar`
  },
   {
    data: "Ainda não acabou",
    imagem: "cao.jpeg",
    texto: `Ainda temos muita historia pela frente e eu quero viver masi moentos<br>
    com voce!! eu sou muito felix ao seu lado e eu espero poder te fazer feliz tambem<br>
    assim como voce me faz!!`
  }
];

let indiceAtual = 0;

function mostrarMomento() {
  dataEL.textContent = momentos[indiceAtual].data;
  fotoEL.src = momentos[indiceAtual].imagem;
  legendaEL.innerHTML = momentos[indiceAtual].texto;
}

mostrarMomento();

btnAvancar.addEventListener("click", () => {
  if (indiceAtual < momentos.length - 1) {
    indiceAtual++;
    mostrarMomento();
  }
});

btnVoltar.addEventListener("click", () => {
  if (indiceAtual > 0) {
    indiceAtual--;
    mostrarMomento();
  }
});
