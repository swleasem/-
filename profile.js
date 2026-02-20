const myCargoList = document.getElementById('myCargoList')
const myTransportList = document.getElementById('myTransportList')

function renderProfile() {
  myCargoList.innerHTML = ''
  cargoes.forEach(c => {
    const card = document.createElement('div')
    card.className = 'bg-white p-4 rounded shadow'
    card.innerHTML = `<strong>${c.type}</strong><br>${c.from} → ${c.to}<br>Вес: ${c.weight}`
    myCargoList.appendChild(card)
  })

  myTransportList.innerHTML = ''
  transports.forEach(t => {
    const card = document.createElement('div')
    card.className = 'bg-white p-4 rounded shadow'
    card.innerHTML = `<strong>${t.vehicleType}</strong><br>Грузоподъемность: ${t.capacity}<br>Местоположение: ${t.location}`
    myTransportList.appendChild(card)
  })
}

renderProfile()