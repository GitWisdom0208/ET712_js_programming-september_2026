import { useState } from 'react'
import Card from '../components/Card.jsx'
import ModalWindow from '../components/ModalWindow.jsx'

export default function ProductPage({ title, products, onAdd }) {
  const [selected, setSelected] = useState(null)

  return (
    <section>
      <h1>{title}</h1>
      <div className="grid">
        {products.map((product) => (
          <Card key={product.id} product={product} onAdd={onAdd} onOpen={setSelected} />
        ))}
      </div>
      <ModalWindow product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
