import { useRef, useState } from 'react'


function App() {
  const [count, setCount] = useState(1)
  const [cats, setCats] = useState([])
  const carouselRef = useRef(null)
  const rate = (num) => {
    return "😽".repeat(num)
  }

  const getCats = async () => {
    const res = await fetch(
      `https://api.freeapi.app/api/v1/public/cats?query=&page=1&limit=${count}`
    )
    const data = await res.json()
    console.log(data.data.data)
    setCats(data.data.data)
  }

  const scrollByCard = (direction) => {
    const track = carouselRef.current
    if (!track) return
    const card = track.querySelector('.cat-card')
    const amount = card ? card.offsetWidth + 24 : 320
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <div className='page'>
      <header className='hero'>
        <div className='hero-text'>
          <p className='eyebrow'>Cat Cards</p>
          <h1>Discover. Learn. Love Cats.</h1>
          <p className='subtitle'>
            Explore adorable breeds, fun facts, and personality quirks in a playful card carousel.
          </p>
          <div className='controls'>
            <label className='count-control'>
              <span>Cards to fetch</span>
              <input
                type='number'
                min='1'
                max='20'
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              />
            </label>
            <button className='btn primary' onClick={getCats}>
              Get Cats
            </button>
          </div>
        </div>
        <div className='hero-panel'>
          {cats.length > 0 ? (
            <section className='carousel'>
              <div className='carousel-head'>
                <h2>Meet the fluff squad</h2>
                <div className='nav-buttons'>
                  <button className='btn ghost' onClick={() => scrollByCard(-1)} aria-label='Scroll left'>
                    ◀
                  </button>
                  <button className='btn ghost' onClick={() => scrollByCard(1)} aria-label='Scroll right'>
                    ▶
                  </button>
                </div>
              </div>
              <div className='carousel-track' ref={carouselRef}>
                {cats.map((cat) => (
                  <article key={cat.id} className='cat-card'>
                    <div className='card-media'>
                      <img src={cat.image} alt={cat.name} loading='lazy' />
                      <span className='tag'>Favorite</span>
                    </div>
                    <div className='card-body'>
                      <div className='title-row'>
                        <h3>
                          <a href={cat.vetstreet_url} target='_blank' rel='noopener noreferrer'>
                            {cat.name}
                          </a>
                        </h3>
                        <span className='chip'>{cat.origin}</span>
                      </div>
                      <p className='desc'>{cat.description}</p>
                      <div className='facts'>
                        <span>Life span: {cat.life_span}</span>
                        <span>Temperament: {cat.temperament}</span>
                      </div>
                      <div className='ratings'>
                        <div>
                          <span>Affection</span>
                          <strong>{rate(cat.affection_level)}</strong>
                        </div>
                        <div>
                          <span>Grooming</span>
                          <strong>{rate(cat.grooming)}</strong>
                        </div>
                        <div>
                          <span>Intelligence</span>
                          <strong>{rate(cat.intelligence)}</strong>
                        </div>
                        <div>
                          <span>Stranger friendly</span>
                          <strong>{rate(cat.stranger_friendly)}</strong>
                        </div>
                      </div>
                      <a className='btn secondary' href={cat.vetstreet_url} target='_blank' rel='noopener noreferrer'>
                        View More
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <div className='carousel-empty'>
              <p>Swipeable cat cards appear here after you fetch them.</p>
            </div>
          )}
        </div>
      </header>
    </div>
  )
}


export default App
