import { useState, useEffect } from 'react'
import './App.css'


function AutoSlides() {
  const dictionary = 
  ['/Screenshot 2026-05-20 222616.png',
   '/Screenshot 2026-05-20 223805.png',
   '/Screenshot 2026-05-20 223836.png',
   '/Screenshot 2026-05-20 223851.png',
   '/Screenshot 2026-05-20 223903.png'
  ]
  const [current, setCurrent] = useState(0)

    useEffect(() => {
      // 1. Set up the timer (5000 milliseconds = 5 seconds)
      const timer = setTimeout(() => {
          setCurrent((current + 1) % dictionary.length)
      }, 5000);
      // 2. Clean up the timer if the component unmounts
      return () => clearTimeout(timer);
    }, [current]);

  return(
  <> 
    <img className="images" src={dictionary[current]} alt="image of kome" /><br />
  </>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
    <header>
      <img src="" alt="kome's_logo/brand" />
    </header>
    <main>

      <div className='content'>
      {/*<AutoSlides />*/}        
      <p>
          Hello, <br />
          My name is Kome. <br />
          I am a hairstylist with x yrs of experience. <br />
          I specialize in working with 4c hair.
          I ... 
        </p>
      </div>

    </main>
    <footer>

    </footer>
    </div>
  )
}

export default App
