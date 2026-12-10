import { useState } from 'react'
import Card from '../components/Card.jsx'
import ModalWindow from '../components/ModalWindow.jsx'

const pageDescriptions = {
  Shirts: 'Technical training tops, performance tees, and athletic outerwear.',
  Shoes: 'Running, trail, hiking, and recovery footwear selected for every pace.',
  Accessories: 'Gym bags, performance caps, and fitness watches for active days.',
}

export default function ProductPage({ title, products, onAdd }) {
  const [selected, setSelected] = useState(null)

  return (
    <section>
      <div className="category-page-heading">
        <p className="eyebrow">Accel Athletics / {title}</p>
        <h1>{title}</h1>
        <p>{pageDescriptions[title]}</p>
      </div>
      <div className="grid">
        {products.map((product) => (
          <Card key={product.id} product={product} onAdd={onAdd} onOpen={setSelected} />
        ))}
      </div>
      <ModalWindow product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
