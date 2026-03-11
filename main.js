const apiURL = "https://www.cheapshark.com/api/1.0/deals?storeID=1"

let games = []
let currentPage = 1
let limit = 9
let totalPages = 1
const MAX_PAGES = 20

const gamesDiv = document.getElementById("games")
const paginationDiv = document.getElementById("pagination")
const loader = document.getElementById("loader")
const pageInfo = document.getElementById("pageInfo")
const limitSelect = document.getElementById("limitSelect")

async function loadGames(){

loader.style.display="block"

const response = await fetch(apiURL)
games = await response.json()

totalPages = Math.ceil(games.length / limit)

if(totalPages > MAX_PAGES){
totalPages = MAX_PAGES
games = games.slice(0, MAX_PAGES * limit)
}

renderPage()

loader.style.display="none"

}

function renderPage(){

const start = (currentPage-1) * limit
const end = start + limit

const gamesToShow = games.slice(start,end)

renderGames(gamesToShow)

pageInfo.textContent = `Página ${currentPage} de ${totalPages}`

renderPagination()

}

function renderGames(gamesList){

gamesDiv.innerHTML=""

gamesList.forEach(game=>{

const card = document.createElement("div")
card.className="card"

card.innerHTML=`

<img src="${game.thumb}">

<div class="card-content">

<h3>${game.title}</h3>

<p class="price">$${game.salePrice}</p>

</div>

`

gamesDiv.appendChild(card)

})

}

function renderPagination(){

paginationDiv.innerHTML=""

createButton("<<",1)
createButton("<",currentPage-1)

let start = Math.max(1,currentPage-4)
let end = Math.min(totalPages,currentPage+4)

for(let i=start;i<=end;i++){

const btn=document.createElement("button")

btn.textContent=i
btn.className="page-btn"

if(i===currentPage) btn.classList.add("active")

btn.onclick=()=>{

currentPage=i
renderPage()

}

paginationDiv.appendChild(btn)

}

createButton(">",currentPage+1)
createButton(">>",totalPages)

}

function createButton(text,page){

const btn=document.createElement("button")

btn.textContent=text
btn.className="page-btn"

btn.disabled = page<1 || page>totalPages

btn.onclick=()=>{

currentPage=page
renderPage()

}

paginationDiv.appendChild(btn)

}

limitSelect.addEventListener("change",()=>{

limit=parseInt(limitSelect.value)
currentPage=1

totalPages = Math.ceil(games.length / limit)

if(totalPages > MAX_PAGES){
totalPages = MAX_PAGES
}

renderPage()

})

loadGames()