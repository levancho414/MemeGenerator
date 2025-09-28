import {useState, useEffect} from "react"


export default function Main() {
    const [meme,setMeme] = useState({
        topText: "",
        bottomText: "",
        randomImage: "https://i.imgflip.com/1bij.jpg"
    })

    const [allMemes, setAllMemes] = useState([])
    useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(data => {
            setAllMemes(data.data.memes)
            // Set a random meme image after memes are loaded
            const memesArr = data.data.memes
            const randomNumber = Math.floor(Math.random() * memesArr.length)
            setMeme(prev => ({
                ...prev,
                randomImage: memesArr[randomNumber].url
            }))
        })
}, [])

// i want this function to change the text in meme with toptext and bottomtext ( not the same text)
    function handleChange(event) {
        const {name ,value} = event.currentTarget
        setMeme(prev =>({
            ...prev,
            [name]: value
        
        }))

    
    }

    function getRandomMeme() {
    if (allMemes.length === 0) return;
    const randomNumber = Math.floor(Math.random() * allMemes.length);
    setMeme(prev => ({
        ...prev,
        randomImage: allMemes[randomNumber].url
    }));
}
 
    
    
    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={getRandomMeme}>Get a new meme image </button>
            </div>
            <div className="meme">
                <img src={meme.randomImage} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}