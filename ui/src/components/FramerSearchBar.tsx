import { useEffect, useRef, useState } from 'react'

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
  domain: string
  icon?: string
}

const css = `
  .adlx-input-wrapper {
    position: relative;
    display: flex;
  }
  .adlx-input {
    background-color: white;
    color: black;
    padding: 16px;
    border: 2px solid gray;
    outline: none;
    border-radius: 6px;
  }
  .adlx-results-wrapper {
    position: relative;
    margin-top: 5px;
  }
  .adlx-results {
    background-color: white;
    color: black;
    display: flex;
    flex-direction: column;
    position: absolute;
    border: 2px solid gray;
    width:100%;
    z-index: 99;
  }
  .adlx-result {
    margin: 10px;
    height: 48px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    cursor: pointer;
  }
  .adlx-result-icon {
    padding: 5px;
    width: 24px;
    height: 24px;
  }
  .adlx-results-inner {
    display: flex;
    flex-direction: column;
  }
`

function FramerSearchBar() {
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
    <div>
      <div className='adlx-input-wrapper'>
        <input onChange={e => setTerm(e.target.value)} className='adlx-input'></input>
      </div>
      <div className="adlx-results-wrapper">
        <div className='adlx-results'>
        {data.map((d) => <div key={d.name} className='adlx-result' onClick={()=>{
          location.href=`/analytics?site=${d.domain}`
        }}>
          <div className="adlx-result-icon">{d.icon?<img src={d.icon} width="24" height="24" />: <>no</>}</div>
          <div className='adlx-result-inner'>
            <div>{d.name}</div>
            <div>{d.domain}</div>
          </div>
        </div>)}
      </div>
      </div>
      <style type='text/css'>{css}</style>
    </div>
  )
}

export default FramerSearchBar
