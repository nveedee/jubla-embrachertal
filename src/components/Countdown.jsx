import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from './Scrapbook'

const LAGER_DATE = new Date('2027-07-17T08:00:00')
const LAGER_ENDE = new Date('2027-07-24T18:00:00')

function getTimeLeft() {
  const diff = LAGER_DATE - new Date()
  if (diff <= 0) return null
  return {
    Tage: Math.floor(diff / 86400000),
    Stunden: Math.floor(diff / 3600000) % 24,
    Minuten: Math.floor(diff / 60000) % 60,
    Sekunden: Math.floor(diff / 1000) % 60,
  }
}

// Abreisskalender-Blätter
export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="bg-azure torn py-20">
      <div className="container-page text-center">
        {!timeLeft ? (
          <h2 className="text-5xl !text-white">
            {new Date() < LAGER_ENDE ? 'Das Sommerlager läuft gerade! Wir sind im Lager – bis bald!' : 'Schön wars im Sommerlager 2027!'}
          </h2>
        ) : (
          <>
            <h2 className="text-5xl md:text-6xl !text-white mb-3">Noch so lange bis zum Lager!</h2>
            <p className="font-hand text-3xl text-white mb-10">17. – 24. Juli 2027 · Ort wird noch bekannt gegeben</p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {Object.entries(timeLeft).map(([label, value], i) => (
                <Reveal key={label} rotate={i % 2 ? 3 : -3} delay={i * 0.08}>
                  <div className="w-32 sm:w-40 bg-paper shadow-zettel">
                    <div className="bg-ink h-8 flex justify-around items-center">
                      <span className="w-3 h-3 rounded-full bg-paper" />
                      <span className="w-3 h-3 rounded-full bg-paper" />
                    </div>
                    <p className="font-title text-6xl sm:text-7xl text-ink tabular-nums pt-3">{String(value).padStart(2, '0')}</p>
                    <p className="font-hand text-2xl pb-2">{label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link to="/lager" className="btn-paper mt-12">Zum Sommerlager →</Link>
          </>
        )}
      </div>
    </section>
  )
}
