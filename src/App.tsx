import { useEffect, useState } from 'react'

type Screen = 'home' | 'brew' | 'customize' | 'brewing' | 'recipes' | 'device' | 'maintenance'

type Drink = {
  name: string
  description: string
  volume: string
  tone: string
  milk: number
}

type Recipe = {
  id: number
  name: string
  detail: string
  tone: string
}

const drinks: Drink[] = [
  { name: 'Espresso', description: 'Rich, intense & velvety', volume: '40 ml', tone: '#8B5E48', milk: 0 },
  { name: 'Americano', description: 'Smooth, balanced & bold', volume: '120 ml', tone: '#A46D4D', milk: 0 },
  { name: 'Cappuccino', description: 'Airy foam, rich espresso', volume: '180 ml', tone: '#D1A477', milk: 55 },
  { name: 'Latte', description: 'Silky, mellow & comforting', volume: '240 ml', tone: '#C9A882', milk: 70 },
  { name: 'Flat White', description: 'Velvety milk, double shot', volume: '160 ml', tone: '#B88D65', milk: 45 },
]

const initialRecipes: Recipe[] = [
  { id: 1, name: 'Morning Cloud', detail: 'Latte · Medium · 62°C', tone: '#D2AA80' },
  { id: 2, name: 'Sunday Slow', detail: 'Flat White · Strong · 65°C', tone: '#A87558' },
  { id: 3, name: 'After Lunch', detail: 'Espresso · Intense · 68°C', tone: '#704638' },
]

const iconPaths: Record<string, React.ReactNode> = {
  home: <><path d="M3.5 10.7 12 3.8l8.5 6.9" /><path d="M5.5 9.5v10h13v-10M9.5 19.5v-6h5v6" /></>,
  cup: <><path d="M5 8h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z" /><path d="M17 10h1.3a2.7 2.7 0 0 1 0 5.4H17M8 4.5c0 1 1 1.2 1 2.2M12 4.5c0 1 1 1.2 1 2.2" /></>,
  heart: <path d="M20.3 5.7a5.1 5.1 0 0 0-7.2 0L12 6.8l-1.1-1.1a5.1 5.1 0 0 0-7.2 7.2L12 21l8.3-8.1a5.1 5.1 0 0 0 0-7.2Z" />,
  machine: <><path d="M6 3.5h12v17H6zM6 8.5h12M9 12h6M10 12v3.5h4V12M9 18h6" /><path d="M15.5 6h.01" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  back: <path d="m15 18-6-6 6-6" />,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  more: <><circle cx="5" cy="12" r=".8" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r=".8" fill="currentColor" stroke="none" /></>,
  check: <path d="m5 12 4 4 10-10" />,
  droplet: <path d="M12 3s6 6.2 6 11a6 6 0 1 1-12 0c0-4.8 6-11 6-11Z" />,
  bean: <><path d="M17.8 5.2c3.4 3.4 1.6 9.2-1.6 12.4-3.3 3.3-8 3.8-10.5 1.3S3.6 11.7 6.9 8.4c3.2-3.2 7.5-6.6 10.9-3.2Z" /><path d="M17.7 5.3c-1.2 4.3-5.3 4.4-6 8.2-.5 2.5-2 4.3-4.6 5.8" /></>,
  waste: <><path d="M6 7h12l-1 13H7L6 7ZM9 4h6M4 7h16" /></>,
  sparkle: <><path d="M12 2.5c.6 5 2.5 7 7.5 7.5-5 .6-7 2.5-7.5 7.5-.6-5-2.5-7-7.5-7.5 5-.6 7-2.5 7.5-7.5Z" /><path d="M19 16.5c.2 1.9 1 2.7 2.8 2.9-1.8.2-2.6 1-2.8 2.8-.2-1.8-1-2.6-2.8-2.8 1.8-.2 2.6-1 2.8-2.9Z" /></>,
  thermometer: <><path d="M10 14.8V5a2 2 0 1 1 4 0v9.8a4 4 0 1 1-4 0Z" /><path d="M12 8v9" /></>,
  edit: <><path d="m4 20 4.2-1 10.6-10.6-3.2-3.2L5 15.8 4 20Z" /><path d="m13.8 7 3.2 3.2" /></>,
  trash: <><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
}

function Icon({ name, size = 22, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}

function CoffeeCup({ tone = '#A87558', small = false }: { tone?: string; small?: boolean }) {
  return (
    <div className={`coffee-cup ${small ? 'coffee-cup--small' : ''}`}>
      <span className="steam steam-one" />
      <span className="steam steam-two" />
      <svg viewBox="0 0 140 116" aria-hidden="true">
        <ellipse cx="66" cy="98" rx="54" ry="8" fill="#4A3027" opacity=".1" />
        <path d="M23 33h87v44c0 19-15 30-39 30S29 96 26 77L23 33Z" fill="#FFFDF8" />
        <path d="M108 45h9c20 0 20 30 1 31h-10" fill="none" stroke="#FFFDF8" strokeWidth="9" />
        <ellipse cx="66.5" cy="34" rx="43.5" ry="11" fill="#E9DED0" />
        <ellipse cx="66.5" cy="34" rx="38" ry="8.5" fill={tone} />
        <path d="M48 32c8-6 29-6 37 0-8 7-29 7-37 0Z" fill="#F3E5D1" opacity=".9" />
      </svg>
    </div>
  )
}

function TopBar({ title, subtitle, back, action }: { title: string; subtitle?: string; back?: () => void; action?: React.ReactNode }) {
  return (
    <header className="top-bar">
      <div>{back && <button className="icon-button" onClick={back} aria-label="Go back"><Icon name="back" /></button>}</div>
      <div className="top-title"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      <div>{action}</div>
    </header>
  )
}

function BottomNav({ screen, go }: { screen: Screen; go: (screen: Screen) => void }) {
  const items = [
    ['home', 'home', 'Home'],
    ['brew', 'cup', 'Brew'],
    ['recipes', 'heart', 'Recipes'],
    ['device', 'machine', 'Device'],
  ]
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map(([target, icon, label]) => (
        <button key={target} className={screen === target ? 'active' : ''} onClick={() => go(target as Screen)}>
          <span><Icon name={icon} size={21} /></span><small>{label}</small>
        </button>
      ))}
    </nav>
  )
}

function Level({ icon, label, value, color = '#87927A' }: { icon: string; label: string; value: number; color?: string }) {
  return (
    <div className="level">
      <div className="level-icon" style={{ color }}><Icon name={icon} size={19} /></div>
      <div className="level-copy"><span>{label}</span><div className="meter"><i style={{ width: `${value}%`, background: color }} /></div></div>
      <strong>{value}%</strong>
    </div>
  )
}

function Home({ go, choose }: { go: (s: Screen) => void; choose: (d: Drink) => void }) {
  return (
    <div className="screen">
      <main className="content home-content">
        <div className="home-head">
          <div><p className="eyebrow">GOOD MORNING</p><h1>Hi, Mia <span className="sun">☼</span></h1><p>Ready for a beautiful cup?</p></div>
          <button className="avatar" aria-label="Profile">M</button>
        </div>

        <button className="recommend-card" onClick={() => choose(drinks[2])}>
          <div className="recommend-copy">
            <span className="pill">TODAY'S PICK</span>
            <h2>Golden<br />Cappuccino</h2>
            <p>Velvety foam with a rich, nutty finish.</p>
            <span className="text-link">Brew this <Icon name="chevron" size={14} /></span>
          </div>
          <div className="hero-art"><span className="bean b1" /><span className="bean b2" /><CoffeeCup tone="#8B5E48" /></div>
        </button>

        <section>
          <div className="section-head"><h2>Quick brew</h2><button onClick={() => go('brew')}>See all</button></div>
          <div className="quick-grid">
            {drinks.slice(0, 3).map((drink, i) => (
              <button key={drink.name} className="quick-card" onClick={() => choose(drink)}>
                <div className={`mini-cup mini-cup-${i}`}><i /></div>
                <strong>{drink.name}</strong><small>{drink.volume}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="machine-card">
          <div className="machine-title"><div className="device-icon"><Icon name="machine" /></div><div><div className="connected"><i /> CONNECTED</div><h3>Barista One</h3></div><button className="icon-button" onClick={() => go('device')} aria-label="Device details"><Icon name="chevron" size={19} /></button></div>
          <div className="levels-row">
            <Level icon="droplet" label="Water" value={78} color="#809A9A" />
            <Level icon="bean" label="Beans" value={64} color="#A87558" />
          </div>
        </section>
      </main>
      <BottomNav screen="home" go={go} />
    </div>
  )
}

function Brew({ go, choose }: { go: (s: Screen) => void; choose: (d: Drink) => void }) {
  return (
    <div className="screen">
      <TopBar title="Choose your coffee" subtitle="What are you in the mood for?" />
      <main className="content brew-list">
        {drinks.map((drink, i) => (
          <button className="drink-card" key={drink.name} onClick={() => choose(drink)} style={{ animationDelay: `${i * 45}ms` }}>
            <div className="drink-visual" style={{ '--coffee': drink.tone } as React.CSSProperties}>
              <div className={`drink-cup drink-cup-${i}`}><i /></div>
            </div>
            <div className="drink-copy"><h2>{drink.name}</h2><p>{drink.description}</p><span>{drink.volume}</span></div>
            <Icon name="chevron" size={19} />
          </button>
        ))}
      </main>
      <BottomNav screen="brew" go={go} />
    </div>
  )
}

function Segmented({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return <div className="segmented">{options.map(option => <button key={option} className={value === option ? 'selected' : ''} onClick={() => onChange(option)}>{option}</button>)}</div>
}

function Customize({ drink, go, onSave, onBrew }: { drink: Drink; go: (s: Screen) => void; onSave: (name: string) => void; onBrew: () => void }) {
  const [strength, setStrength] = useState('Medium')
  const [milk, setMilk] = useState(drink.milk)
  const [temp, setTemp] = useState('Hot')
  const [saved, setSaved] = useState(false)

  const save = () => {
    onSave(`My ${drink.name}`)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <div className="screen customize">
      <TopBar title="Make it yours" subtitle={drink.name} back={() => go('brew')} />
      <main className="content">
        <div className="custom-hero">
          <div className="halo" />
          <CoffeeCup tone={drink.tone} />
          <div className="volume-badge">{drink.volume}</div>
        </div>
        <div className="control-card">
          <div className="control-heading"><span><Icon name="bean" size={19} /></span><div><h3>Coffee strength</h3><p>How bold do you like it?</p></div></div>
          <Segmented options={['Mild', 'Medium', 'Strong']} value={strength} onChange={setStrength} />
        </div>
        <div className="control-card">
          <div className="control-heading"><span><Icon name="droplet" size={19} /></span><div><h3>Milk amount</h3><p>{milk === 0 ? 'No milk' : `${milk}% silky milk`}</p></div><strong>{milk}%</strong></div>
          <input aria-label="Milk amount" className="range" type="range" min="0" max="100" value={milk} onChange={e => setMilk(Number(e.target.value))} style={{ '--fill': `${milk}%` } as React.CSSProperties} />
          <div className="range-labels"><span>Less</span><span>More</span></div>
        </div>
        <div className="control-card">
          <div className="control-heading"><span><Icon name="thermometer" size={19} /></span><div><h3>Temperature</h3><p>Choose your perfect warmth</p></div></div>
          <Segmented options={['Warm', 'Hot', 'Extra hot']} value={temp} onChange={setTemp} />
        </div>
        <div className="action-stack">
          <button className={`secondary-button ${saved ? 'saved' : ''}`} onClick={save}><Icon name={saved ? 'check' : 'heart'} size={18} />{saved ? 'Saved to recipes' : 'Save recipe'}</button>
          <button className="primary-button" onClick={onBrew}>Start brewing <Icon name="chevron" size={18} /></button>
        </div>
      </main>
    </div>
  )
}

function Brewing({ drink, go }: { drink: Drink; go: (s: Screen) => void }) {
  const [seconds, setSeconds] = useState(42)
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(s => s > 0 ? s - 1 : 0), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const progress = Math.min(100, ((42 - seconds) / 42) * 100)
  const stage = seconds > 29 ? 'Grinding fresh beans' : seconds > 13 ? 'Extracting espresso' : seconds > 0 ? 'Finishing your coffee' : 'Your coffee is ready'

  return (
    <div className="screen brewing-screen">
      <TopBar title="Brewing" back={() => go('customize')} />
      <main className="content brewing-content">
        <div className="brew-status"><p className="eyebrow">{seconds ? 'CRAFTING YOUR' : 'READY TO ENJOY'}</p><h1>{drink.name}</h1><p>{seconds ? 'Good things take a little time.' : 'Made just the way you like it.'}</p></div>
        <div className="brew-animation">
          <span className="steam brew-steam-one" /><span className="steam brew-steam-two" />
          <svg className="machine-art" viewBox="0 0 220 240" aria-hidden="true">
            <rect x="46" y="12" width="128" height="130" rx="30" fill="#4A3027" />
            <rect x="62" y="28" width="96" height="44" rx="14" fill="#5C4035" />
            <circle cx="83" cy="50" r="8" fill="#C58B55" />
            <rect x="117" y="46" width="27" height="7" rx="3.5" fill="#F4E9DB" opacity=".45" />
            <path d="M94 141h32v23H94z" fill="#4A3027" />
            <path d="M104 162h12v30h-12z" fill="#4A3027" />
            {seconds > 0 && <path className="coffee-stream" d="M110 185v22" stroke="#A86845" strokeWidth="5" strokeLinecap="round" />}
            <ellipse cx="110" cy="223" rx="65" ry="10" fill="#4A3027" opacity=".12" />
            <path d="M69 193h70v21c0 18-14 25-35 25s-32-8-35-25v-21Z" fill="#FFFCF6" />
            <path d="M137 198h8c15 0 15 21 0 22h-7" fill="none" stroke="#FFFCF6" strokeWidth="7" />
            <ellipse cx="104" cy="194" rx="35" ry="7" fill={drink.tone} />
          </svg>
        </div>
        <div className="timer-block"><strong>{seconds ? `0:${String(seconds).padStart(2, '0')}` : 'Done'}</strong><span>{seconds ? 'remaining' : 'ready'}</span></div>
        <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
        <div className="stage-row"><span className="stage-icon"><Icon name={seconds ? 'settings' : 'check'} size={19} /></span><div><small>CURRENT STAGE</small><strong>{stage}</strong></div><span>{Math.round(progress)}%</span></div>
        <button className={seconds ? 'cancel-button' : 'primary-button'} onClick={() => go(seconds ? 'home' : 'home')}>{seconds ? 'Cancel brewing' : 'Back to home'}</button>
      </main>
    </div>
  )
}

function Recipes({ recipes, go, choose, remove }: { recipes: Recipe[]; go: (s: Screen) => void; choose: (d: Drink) => void; remove: (id: number) => void }) {
  const [editing, setEditing] = useState<number | null>(null)
  return (
    <div className="screen">
      <TopBar title="My recipes" subtitle={`${recipes.length} personal blends`} action={<button className="icon-button solid" onClick={() => choose(drinks[3])} aria-label="New recipe"><Icon name="plus" /></button>} />
      <main className="content recipes-content">
        <button className="new-recipe" onClick={() => choose(drinks[3])}><span><Icon name="plus" /></span><div><strong>Create a new recipe</strong><small>Craft your perfect cup</small></div><Icon name="chevron" size={19} /></button>
        <div className="recipe-list">
          {recipes.map((recipe, i) => (
            <article className="recipe-card" key={recipe.id} style={{ animationDelay: `${i * 45}ms` }}>
              <button className="recipe-main" onClick={() => choose(drinks.find(d => recipe.detail.includes(d.name)) || drinks[3])}>
                <span className="recipe-art" style={{ '--tone': recipe.tone } as React.CSSProperties}><i /></span>
                <span><strong>{recipe.name}</strong><small>{recipe.detail}</small><em>Tap to brew</em></span>
              </button>
              <button className="more-button" onClick={() => setEditing(editing === recipe.id ? null : recipe.id)} aria-label={`Options for ${recipe.name}`}><Icon name="more" /></button>
              {editing === recipe.id && <div className="recipe-menu"><button onClick={() => setEditing(null)}><Icon name="edit" size={16} /> Edit</button><button onClick={() => remove(recipe.id)}><Icon name="trash" size={16} /> Delete</button></div>}
            </article>
          ))}
        </div>
      </main>
      <BottomNav screen="recipes" go={go} />
    </div>
  )
}

function Device({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen">
      <TopBar title="Your machine" subtitle="Barista One" action={<button className="icon-button"><Icon name="settings" /></button>} />
      <main className="content device-content">
        <section className="device-hero">
          <div className="device-glow" />
          <div className="machine-illustration"><div className="machine-face"><i /><i /><i /></div><div className="machine-spout" /><div className="machine-mug" /></div>
          <div className="connection-badge"><i /> Connected</div>
          <h2>Barista One</h2><p>Ready to brew · Kitchen</p>
        </section>
        <section className="status-card">
          <h3>Supplies & status</h3>
          <Level icon="droplet" label="Water tank" value={78} color="#769396" />
          <Level icon="bean" label="Coffee beans" value={64} color="#A87558" />
          <Level icon="waste" label="Waste container" value={22} color="#87927A" />
        </section>
        <section>
          <div className="section-head"><h2>Care & maintenance</h2><span>All good</span></div>
          <button className="maintenance-card" onClick={() => go('maintenance')}>
            <span className="maintenance-icon"><Icon name="sparkle" /></span>
            <div><strong>Machine care</strong><small>Next cleaning in 8 brews</small></div>
            <Icon name="chevron" />
          </button>
        </section>
        <div className="device-meta"><span>Firmware</span><strong>v2.4.1 · Up to date</strong></div>
      </main>
      <BottomNav screen="device" go={go} />
    </div>
  )
}

function Maintenance({ go }: { go: (s: Screen) => void }) {
  const [cleaning, setCleaning] = useState(false)
  return (
    <div className="screen">
      <TopBar title="Machine care" subtitle="Keep every cup tasting perfect" back={() => go('device')} />
      <main className="content maintenance-content">
        <div className="care-hero"><div><Icon name="sparkle" size={34} /></div><h2>Your machine is happy</h2><p>All systems are clean and working beautifully.</p></div>
        <section className="care-list">
          <div><span className="care-check"><Icon name="check" size={17} /></span><p><strong>Rinse cycle</strong><small>Completed today</small></p><em>Good</em></div>
          <div><span className="care-check"><Icon name="check" size={17} /></span><p><strong>Descale</strong><small>Due in 26 days</small></p><em>Good</em></div>
          <div><span className="care-check"><Icon name="check" size={17} /></span><p><strong>Water filter</strong><small>68% life remaining</small></p><em>Good</em></div>
        </section>
        <section className="clean-card"><span><Icon name="droplet" /></span><div><h3>Quick clean</h3><p>Run a 3-minute rinse to keep your machine fresh.</p></div><button className="primary-button" onClick={() => setCleaning(true)}>{cleaning ? 'Cleaning started' : 'Start quick clean'}{cleaning && <Icon name="check" />}</button></section>
        <p className="care-note">For best results, empty the drip tray and place a container under the coffee spout before cleaning.</p>
      </main>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [drink, setDrink] = useState(drinks[2])
  const [recipes, setRecipes] = useState(initialRecipes)
  const [transitionKey, setTransitionKey] = useState(0)

  const go = (next: Screen) => {
    setScreen(next)
    setTransitionKey(key => key + 1)
  }
  const choose = (chosen: Drink) => {
    setDrink(chosen)
    go('customize')
  }
  const saveRecipe = (name: string) => {
    setRecipes(current => current.some(r => r.name === name) ? current : [{ id: Date.now(), name, detail: `${drink.name} · Medium · 65°C`, tone: drink.tone }, ...current])
  }

  let page
  if (screen === 'home') page = <Home go={go} choose={choose} />
  else if (screen === 'brew') page = <Brew go={go} choose={choose} />
  else if (screen === 'customize') page = <Customize key={drink.name} drink={drink} go={go} onSave={saveRecipe} onBrew={() => go('brewing')} />
  else if (screen === 'brewing') page = <Brewing drink={drink} go={go} />
  else if (screen === 'recipes') page = <Recipes recipes={recipes} go={go} choose={choose} remove={id => setRecipes(current => current.filter(r => r.id !== id))} />
  else if (screen === 'maintenance') page = <Maintenance go={go} />
  else page = <Device go={go} />

  return <div className="app-shell"><div key={transitionKey} className="page-enter">{page}</div></div>
}
