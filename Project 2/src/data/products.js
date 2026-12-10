const product = (id, title, price, image, description, imageInfo) => ({
  id,
  title,
  price,
  brand: 'MyStore Athletics',
  image: `${import.meta.env.BASE_URL}images/${image}.svg`,
  description,
  imageInfo,
})

export const shirts = [
  product('s1', 'Core Cotton Crew', 24.00, 'tee', 'Midweight, soft-touch cotton with an easy everyday fit.', 'White cotton crew tee shown on a neutral background.'),
  product('s2', 'Clubhouse Polo', 38.00, 'polo', 'A breathable performance knit with a clean profile.', 'Navy performance polo shown from the front.'),
  product('s3', 'Sideline Fleece Hoodie', 64.00, 'jacket', 'A warm brushed-fleece layer built for cool mornings.', 'Blue athletic pullover shown on a neutral background.'),
  product('s4', 'Training Day Tee', 28.00, 'tee', 'Lightweight comfort for warm-ups and days off.', 'White cotton crew tee shown on a neutral background.'),
  product('s5', 'Performance Polo', 42.00, 'polo', 'Quick-drying fabric and a classic three-button collar.', 'Navy performance polo shown from the front.'),
  product('s6', 'Warm-Up Pullover', 72.00, 'jacket', 'A versatile mid-layer with a streamlined athletic fit.', 'Blue athletic pullover shown on a neutral background.'),
  product('s7', 'Everyday Long Sleeve', 34.00, 'tee', 'A dependable long-sleeve staple in soft cotton.', 'White cotton crew tee shown on a neutral background.'),
  product('s8', 'Travel Polo', 46.00, 'polo', 'Polished enough for travel, comfortable enough for all day.', 'Navy performance polo shown from the front.'),
  product('s9', 'Cold-Weather Fleece', 68.00, 'jacket', 'A soft, warm layer for early starts and late finishes.', 'Blue athletic pullover shown on a neutral background.'),
]

export const shoes = [
  product('h1', 'Velocity Trainer', 88.00, 'sneaker', 'Responsive cushioning for training days and daily miles.', 'White performance trainer shown from the side.'),
  product('h2', 'Summit Trail Boot', 128.00, 'boot', 'A supportive, durable build for changing conditions.', 'Brown lace-up trail boot shown from the side.'),
  product('h3', 'Recovery Slide', 42.00, 'sandal', 'Lightweight comfort for post-training recovery.', 'Tan recovery slide shown from above.'),
  product('h4', 'Court Classic', 78.00, 'sneaker', 'A stable low-top with a clean, versatile finish.', 'White performance trainer shown from the side.'),
  product('h5', 'Fieldhouse Boot', 138.00, 'boot', 'All-day support with a grippy, hard-wearing sole.', 'Brown lace-up trail boot shown from the side.'),
  product('h6', 'Everyday Slide', 36.00, 'sandal', 'An easy-on essential for warm weather and downtime.', 'Tan recovery slide shown from above.'),
  product('h7', 'Pace Runner', 96.00, 'sneaker', 'A cushioned daily runner with a breathable upper.', 'White performance trainer shown from the side.'),
  product('h8', 'Ridge Hiker', 148.00, 'boot', 'Confident traction and dependable ankle support.', 'Brown lace-up trail boot shown from the side.'),
  product('h9', 'Weekend Sandal', 48.00, 'sandal', 'A secure, comfortable fit for off-duty days.', 'Tan recovery slide shown from above.'),
]

export const accessories = [
  product('a1', 'Training Duffle', 58.00, 'bag', 'A roomy carry-all with space for your daily essentials.', 'Canvas training duffle shown from the front.'),
  product('a2', 'Six-Panel Cap', 30.00, 'cap', 'A structured everyday cap with an adjustable fit.', 'Navy six-panel cap shown from the front.'),
  product('a3', 'Field Watch', 112.00, 'watch', 'A clean, durable timepiece for work and weekends.', 'Minimal field watch with a dark strap.'),
  product('a4', 'Canvas Gear Tote', 42.00, 'bag', 'A versatile tote designed to keep essentials close.', 'Canvas training duffle shown from the front.'),
  product('a5', 'Heritage Cap', 32.00, 'cap', 'A low-profile cap with a curved brim.', 'Navy six-panel cap shown from the front.'),
  product('a6', 'Sport Chronograph', 148.00, 'watch', 'A dependable statement piece with a classic face.', 'Minimal field watch with a dark strap.'),
  product('a7', 'Weekend Carryall', 64.00, 'bag', 'A lightweight bag for training, travel, and beyond.', 'Canvas training duffle shown from the front.'),
  product('a8', 'Performance Cap', 34.00, 'cap', 'Breathable comfort with an adjustable back closure.', 'Navy six-panel cap shown from the front.'),
  product('a9', 'Everyday Watch', 98.00, 'watch', 'A refined, versatile design made for everyday wear.', 'Minimal field watch with a dark strap.'),
]
