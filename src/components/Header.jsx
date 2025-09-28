import img from "../images/troll-face.png"


export default function Header() {
  return(
    <header className="header">
            <img 
                src={img} 
                alt="Troll Face" 
                className="header--image" 
            />
            <h1>Meme Generator</h1>
        </header>
  )
}