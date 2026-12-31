import './App.css'

const WELCOME_PHRASES: string[] = [
  "Kick off your shoes and get comfortable!",
  "Please, make yourself at home.",
  "¡Mi casa es su casa!",
  "Let me show you around the place.",
  "Greetings, traveler."
]

function App() {
  const welcomePhraseIndex = Math.round(Math.random() * (WELCOME_PHRASES.length - 1));
  const welcomePhrase = WELCOME_PHRASES[welcomePhraseIndex]

  return <div>
    <h1>Hi, I'm Jake!</h1>
    <h4>{welcomePhrase}</h4>
  </div>
}

export default App
