

const body = document.querySelector("body")
const input = document.querySelector("input")
const div = document.querySelector("div")


const h1 = document.createElement("h1")
const img = document.createElement("img")
const p = document.createElement("p")
h1.textContent = "hello js"
h1.classList.add("text")
p.textContent = 'hello html'
h1.setAttribute("id", "h1")
img.setAttribute("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStDqaTqRMrn8OL4XN6bCteJ6mkRVAhBlKpDIkAMc2l-nZZnek8Sxc_Qfg&s=10")
img.setAttribute("alt", "nature")
body.append(h1, img)
div.before(p)


// append = oxiriga qoshsih
// prepend = 'boshiga qoshish
// after = oshandan keyin qoshish
// before = oshandan oldin qoshadi


let inputPlaceholder = input.getAttribute("type")
input.removeAttribute("placeholder")

console.log(inputPlaceholder);
