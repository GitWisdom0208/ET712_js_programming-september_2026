export const imagePath = (image) => {
  const base = document.documentElement.dataset.storeAssetBase || import.meta.env.BASE_URL
  return `${base}images/${image}.jpg`
}

const product = (id, title, brand, price, image, description, imageInfo) => ({
  id,
  title,
  price,
  brand,
  image: imagePath(image),
  description,
  imageInfo,
})

export const shirts = [
  product('s1', 'Dri-FIT Training Tee', 'Nike', 24.00, 'dri-fit-training', 'Sweat-wicking pink Nike Dri-FIT training tee for workouts and active days.', 'Woman wearing a pink Nike Dri-FIT training tee.'),
  product('s2', 'Pro Training Tee', 'Nike', 38.00, 'pro-training-tee', 'Breathable gray Nike Pro training tee with a lightweight fitted athletic cut.', 'Man wearing a gray Nike Pro fitted training tee.'),
  product('s3', '3-Stripes Track Jacket', 'adidas', 64.00, 'adidas-jacket', 'Iconic track jacket with a warm-up-ready athletic fit.', 'Athlete wearing an adidas track-style jacket.'),
  product('s4', 'Essential Training Tee', 'Accel Athletics', 28.00, 'tee-training', 'Soft moisture-wicking training tee for workouts and gym sessions.', 'Black training tee on a hanger.'),
  product('s5', 'HeatGear Training Tee', 'Under Armour', 42.00, 'heatgear-training', 'Fast-drying blue HeatGear training tee with stretch comfort.', 'Man wearing a blue Under Armour HeatGear training tee.'),
  product('s6', 'Powerblend Training Jacket', 'Champion', 72.00, 'powerblend-jacket', 'Warm, flexible navy training jacket for cool-weather workouts.', 'Man wearing a navy and white athletic track jacket.'),
  product('s7', 'PACE Training Hoodie', 'Puma', 34.00, 'puma-tee-alt', 'Lightweight Puma training hoodie for warm-ups and recovery.', 'Black Puma branded hoodie.'),
  product('s8', 'Run Training Tee', 'New Balance', 46.00, 'tee-new-balance', 'Race-ready blue New Balance training tee for running and active days.', 'Blue New Balance training tee worn by an athlete.'),
  product('s9', 'Thermal Training Jacket', 'The North Face', 68.00, 'north-face-jacket', 'Insulated outdoor training jacket for cold-weather activity.', 'Athlete wearing a red and black The North Face jacket.'),
]

export const shoes = [
  product('h1', 'Pegasus Running Shoe', 'Nike', 88.00, 'sneaker', 'Responsive daily running shoe with breathable support.', 'Bright green running sneaker in profile.'),
  product('h2', 'Terrex Trail Boot', 'adidas', 128.00, 'boot', 'Grip-focused trail footwear for changing terrain.', 'Blue hiking and trail boot on a rocky surface.'),
  product('h3', 'Recovery Slide', 'Accel Athletics', 42.00, 'sandal', 'Post-workout slide with lightweight cushioned support.', 'White recovery slides.'),
  product('h4', 'Fresh Foam X 1080', 'New Balance', 78.00, 'fresh-foam-1080', 'Plush cushioning for daily runs and long training sessions.', 'Cream New Balance Fresh Foam X 1080 running shoe in side profile.'),
  product('h5', 'Moab 3 Mid GTX', 'Merrell', 138.00, 'merrell-boot', 'All-day support with dependable traction and protection.', 'Brown hiking boots on rocky terrain.'),
  product('h6', 'Suede Classic XXI', 'Puma', 36.00, 'puma-suede', 'A heritage suede sneaker with a cushioned everyday platform.', 'White and pink PUMA suede sneakers.'),
  product('h7', 'FuelCell Rebel v4', 'New Balance', 96.00, 'fuelcell-rebel-v4', 'Fast, lightweight runner for tempo sessions and daily miles.', 'Mint green and white New Balance FuelCell Rebel v4 running shoe.'),
  product('h8', 'Quest 4 GTX Hiking Boot', 'Salomon', 148.00, 'quest-4-gtx', 'Technical weather-ready hiking footwear with confident traction.', 'Black Salomon Quest 4 GTX hiking boot in side profile.'),
  product('h9', 'Classic Recovery Slide', 'adidas', 48.00, 'adidas-recovery-slide', 'Secure, cushioned slide for recovery and warm-ups.', 'Blue adidas recovery slides with white stripes.'),
]

export const accessories = [
  product('a1', 'Crossbody Training Bag', 'Accel Athletics', 58.00, 'bag-athletic', 'Compact hands-free bag for gym essentials and daily training.', 'Woman carrying a crossbody gym bag.'),
  product('a2', 'Aerobill Training Cap', 'Nike', 30.00, 'aerobill-cap', 'Lightweight Nike AeroBill performance cap for running.', 'Athlete wearing a black Nike AeroBill running cap.'),
  product('a3', 'Chronograph Field Watch', 'MVMT', 112.00, 'field-watch', 'Rugged chronograph field watch with a fabric strap and bold dial.', 'MVMT field watch with a green strap.'),
  product('a4', 'Duffel 50 Gym Bag', 'Accel Athletics', 42.00, 'duffel-50', 'Black 50-liter gym duffel with large main storage and carry handles.', 'Black athletic duffel bag.'),
  product('a5', 'Run Performance Cap', 'Nike', 32.00, 'run-performance-cap', 'Sweat-ready black perforated running cap for outdoor training.', 'Black Nike perforated running cap.'),
  product('a6', 'Core Fitness Watch', 'Accel Athletics', 148.00, 'watch-athletic-2', 'Workout and activity tracking for daily sessions.', 'Person using a square fitness watch.'),
  product('a7', 'Canvas Weekender Duffel', 'Accel Athletics', 64.00, 'bag-athletic-3', 'Weather-resistant weekender for gear and travel.', 'Brown canvas carry bag on a wooden floor.'),
  product('a8', 'Trail Performance Cap', 'Accel Athletics', 34.00, 'cap-3', 'Quick-dry white mesh cap for trail sessions.', 'White mesh-brim performance cap.'),
  product('a9', 'Venu Fitness Watch', 'Garmin', 98.00, 'watch-athletic-3', 'Advanced activity and health tracking with a training-focused display.', 'Smart fitness watch worn outdoors.'),
]
