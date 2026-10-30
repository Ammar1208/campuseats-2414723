import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsa', 'Uthman', 'Zubair']

// A plain function: values in, errors object out. Empty object means valid.
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }
  // TODO: mahallah must be chosen
  if (!values.mahallah) {
    errors.mahallah = 'Choose your mahallah.'
  }
  // TODO: pickupTime must be between '07:00' and '22:00' (strings compare fine)
  if (!values.pickupTime || values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Choose a pickup time between 07:00 and 22:00.'
  }
  return errors
}

export function CheckoutForm() {
  const [values, setValues] = useState({ name: '', mahallah: '', pickupTime: '' })
  const [errors, setErrors] = useState({})
  const { placeOrder } = useCart()
  const navigate = useNavigate()

  // One handler for every input: the input's name matches a key in values.
  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the page reloading
    const found = validate(values)
    setErrors(found)

    // TODO: if found has no keys, call onPlaceOrder(values)
    if (Object.keys(found).length === 0) {
      placeOrder(values)
      navigate('/orders')
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>

      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="mahallah">Mahallah</label>
      <select
        id="mahallah"
        name="mahallah"
        value={values.mahallah}
        onChange={handleChange}
      >
        <option value="">Select...</option>
        {MAHALLAHS.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      {/* TODO: show errors.mahallah */}
      {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}

      {/* TODO: label + <input type="time" name="pickupTime" ...> + its error */}
      <label htmlFor="pickupTime">Pickup time</label>
      <input
        type="time"
        id="pickupTime"
        name="pickupTime"
        value={values.pickupTime}
        onChange={handleChange}
      />
      {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}

      <button type="submit" className="btn">Place order</button>
    </form>
  )
}

export default CheckoutForm