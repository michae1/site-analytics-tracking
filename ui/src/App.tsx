import { useEffect, useRef, useState } from 'react'
import './App.css'

// To use in framer we would have all in one file

const useDebounce = (value: string, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState("");
  const timerRef = useRef<number>();

  useEffect(() => {
    timerRef.current = setTimeout(() => setDebouncedValue(value), delay);

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [value, delay]);

  return debouncedValue;
};

interface Data {
  name: string
}

function App() {
  const [term, setTerm] = useState("")
  const [data, setData] = useState<Data[]>([])
  const debouncedTerm = useDebounce(term, 500);
  const isInitialMount = useRef(true);
  useEffect(()=>{
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      fetch(`http://127.0.0.1:8080/api/search?term=${debouncedTerm}`)
        .then(response=>response.json())
        .then(data => setData(data))
    }
  }, [debouncedTerm])

  return (
    <>
      <input onChange={e => setTerm(e.target.value)}></input>
      {data.map((d) => <div key={d.name}>{d.name}</div>)}
    </>
  )
}

export default App
