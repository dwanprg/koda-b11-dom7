const title = document.createElement("h2")
title.textContent = "Swap Glass Contents"

const container = document.createElement("div")
container.setAttribute("class", "container")

const state = { a: "tea", b: "coffee", c: "empty" }
const glasses = {}
let selected = null
let timer = null

function createGlass(key, labelText) {
  const box = document.createElement("div")

  const glass = document.createElement("div")
  glass.addEventListener("click", () => handleClick(key))

  const label = document.createElement("p")
  label.textContent = labelText

  box.append(glass, label)
  container.append(box)
  glasses[key] = glass
}

createGlass("a", "Glass A")
createGlass("b", "Glass B")
createGlass("c", "Glass C")

const resetBtn = document.createElement("button")
resetBtn.setAttribute("type", "button")
resetBtn.textContent = "Reset"
resetBtn.addEventListener("click", () => {
  clearTimeout(timer)
  timer = null
  state.a = "tea"
  state.b = "coffee"
  state.c = "empty"
  selected = null
  render()
})

document.body.append(title, container, resetBtn)

function render() {
  for (const key in state) {
    const content = state[key]
    const el = glasses[key]
    el.textContent = content
    el.setAttribute("class", "glass " + content)

    if (selected === key) {
      el.classList.add("selected")
    }
  }
}

function handleClick(key) {
  if (timer) return

  if (selected && state[key] === "empty") {
    const from = selected
    const temp = state[from]
    selected = null
    state[from] = "empty"
    render()

    timer = setTimeout(() => {
      state[key] = temp
      timer = null
      render()
    }, 500)
  } else if (state[key] !== "empty") {
    selected = key
    render()
  } else {
    selected = null
    render()
  }
}

render()
