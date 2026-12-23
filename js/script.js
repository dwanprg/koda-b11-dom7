const body = document.body

const title = document.createElement("h2")
title.textContent = "Swap Glass Contents"

const container = document.createElement("div")
container.setAttribute("class", "container")

const state = { a: "tea", b: "coffee", c: "empty" }
const elements = {}
let selected = null
let timer = null

function createGlass(key, name) {
  const box = document.createElement("div")
  const glass = document.createElement("div")
  glass.addEventListener("click", () => handle(key))

  const label = document.createElement("p")
  label.textContent = name

  box.append(glass, label)
  container.append(box)
  elements[key] = glass
}

createGlass("a", "Glass A")
createGlass("b", "Glass B")
createGlass("c", "Glass C")

const reset = document.createElement("button")
reset.setAttribute("type", "button")
reset.textContent = "Reset"
reset.addEventListener("click", () => {
  clearTimeout(timer)
  state.a = "tea"
  state.b = "coffee"
  state.c = "empty"
  selected = null
  render()
})

body.append(title, container, reset)

function render() {
  for (const key in state) {
    const content = state[key]
    const el = elements[key]
    el.textContent = content
    el.setAttribute("class", "glass " + content.toLowerCase())
    if (selected === key) el.classList.add("selected")
  }
}

function handle(key) {
  if (selected && state[key] === "empty") {
    const from = selected
    const temp = state[from]
    selected = null
    state[from] = "empty"
    render()

    timer = setTimeout(() => {
      state[key] = temp
      render()
    }, 500)
    return
  }
  selected = state[key] !== "empty" ? key : null
  render()
}
render()

