const body = $("body")
const title = $("<h2>").text("Swap Glass Contents")
const container = $("<div>").addClass("container")

const state = { a: "tea", b: "coffee", c: "empty" }
const glasses = {}
let selected = null
let timer = null

function createGlass(key, labelText) {
  const box = $("<div>")
  const glass = $("<div>").on("click", () => handleClick(key))
  const label = $("<p>").text(labelText)
  box.append(glass, label)
  container.append(box)
  glasses[key] = glass
}

function render() {
  $.each(state, (key, content) => {
    glasses[key].text(content).removeClass("tea coffee empty selected").addClass("glass " + content).toggleClass("selected", selected === key)
  })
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

const resetBtn = $("<button>").attr("type", "button").text("Reset")
resetBtn.on("click", () => {
  clearTimeout(timer)
  timer = null
  state.a = "tea"
  state.b = "coffee"
  state.c = "empty"
  selected = null
  render()
})

createGlass("a", "Glass A")
createGlass("b", "Glass B")
createGlass("c", "Glass C")

body.append(title, container, resetBtn)
render()
