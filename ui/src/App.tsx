import { useEffect, useRef, useState } from "react"
import { ScoreEvolution } from "./components/ScoreEvolution"
import { AttentionScore } from "./components/AttentionScore"

interface Data {
    name: string
    stats: number
}

export default function Analytics(props: any) {
    // This is a React component containing an Example component
    // - Replace <Example /> with your own code
    // - Find inspiration: https://www.framer.com/developers/
    const [site, setSite] = useState<string|undefined>(undefined)
    const [data, setData] = useState<Data|undefined>(undefined)

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search)

        // Отримати значення певного параметра, наприклад, "id"
        const site = searchParams.get("site")
        console.log({ site })
        // fetch(`http://127.0.0.1:8080/api/analytics?site=${site}`)
        //     .then((response) => response.json())
        //     .then((data) => setData(data))
    }, [])

    return (
        <div>
            {data ? <div>Stats: {data.stats}</div> : "loading"}
            <div style={{width:"400px",height:"400px"}}><AttentionScore></AttentionScore></div>
            <div style={{width:"600px",height:"200px"}}><ScoreEvolution></ScoreEvolution></div>
        </div>
    )
}

