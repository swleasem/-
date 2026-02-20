// Пример массива грузов (пока пустой, будем добавлять)
let cargoes = []

// Элементы страницы
const cargoList = document.getElementById('cargoList')
const searchBtn = document.getElementById('searchBtn')

function renderCargoes(list) {
  cargoList.innerHTML = ''
  if (list.length === 0) {
    cargoList.innerHTML = '<p>Грузы не найдены</p>'
    return
  }

  list.forEach(c => {
    const card = document.createElement('div')
    card.className = 'bg-white p-4 rounded shadow'
    card.innerHTML = `<strong>${c.type}</strong><br>${c.from} → ${c.to}<br>Вес: ${c.weight}`
    cargoList.appendChild(card)
  })
}

// Поиск
searchBtn.addEventListener('click', () => {
  const query = document.getElementById('searchCargo').value.toLowerCase()
  const results = cargoes.filter(c => c.type.toLowerCase().includes(query))
  renderCargoes(results)
})

// При загрузке показываем все грузы
renderCargoes(cargoes)