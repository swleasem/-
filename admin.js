const pendingCargoes = document.getElementById('pendingCargoes')
const pendingTransports = document.getElementById('pendingTransports')

// Добавим поле approved к каждому объекту
cargoes.forEach(c => { if(c.approved === undefined) c.approved = false })
transports.forEach(t => { if(t.approved === undefined) t.approved = false })

function renderAdmin() {
  // Грузы
  pendingCargoes.innerHTML = ''
  cargoes.forEach((c, i) => {
    if(!c.approved) {
      const card = document.createElement('div')
      card.className = 'bg-white p-4 rounded shadow'
      card.innerHTML = `
        <strong>${c.type}</strong><br>
        ${c.from} → ${c.to}<br>
        Вес: ${c.weight}<br>
        <button data-index="${i}" class="approveCargo bg-green-600 text-white px-2 py-1 mt-2 rounded hover:bg-green-700">Утвердить</button>
      `
      pendingCargoes.appendChild(card)
    }
  })

  // Транспорт
  pendingTransports.innerHTML = ''
  transports.forEach((t, i) => {
    if(!t.approved) {
      const card = document.createElement('div')
      card.className = 'bg-white p-4 rounded shadow'
      card.innerHTML = `
        <strong>${t.vehicleType}</strong><br>
        Грузоподъемность: ${t.capacity}<br>
        Местоположение: ${t.location}<br>
        <button data-index="${i}" class="approveTransport bg-green-600 text-white px-2 py-1 mt-2 rounded hover:bg-green-700">Утвердить</button>
      `
      pendingTransports.appendChild(card)
    }
  })

  // Добавляем обработчики кнопок
  document.querySelectorAll('.approveCargo').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = e.target.dataset.index
      cargoes[idx].approved = true
      renderAdmin()
    })
  })

  document.querySelectorAll('.approveTransport').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = e.target.dataset.index
      transports[idx].approved = true
      renderAdmin()
    })
  })
}

// Изначально рендерим
renderAdmin()