const cargoForm = document.getElementById('cargoForm')
const cargoMessage = document.getElementById('cargoMessage')

cargoForm.addEventListener('submit', e => {
  e.preventDefault()

  const type = document.getElementById('type').value
  const from = document.getElementById('from').value
  const to = document.getElementById('to').value
  const weight = document.getElementById('weight').value

  // Добавляем в массив
  cargoes.push({ type, from, to, weight })

  cargoMessage.textContent = 'Груз добавлен!'
  cargoForm.reset()
})