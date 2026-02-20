const transportForm = document.getElementById('transportForm')
const transportMessage = document.getElementById('transportMessage')

let transports = []

transportForm.addEventListener('submit', e => {
  e.preventDefault()

  const vehicleType = document.getElementById('vehicleType').value
  const capacity = document.getElementById('capacity').value
  const location = document.getElementById('location').value

  transports.push({ vehicleType, capacity, location })

  transportMessage.textContent = 'Транспорт добавлен!'
  transportForm.reset()
})