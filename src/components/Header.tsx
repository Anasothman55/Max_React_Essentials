import {react_core_concepts} from "../assets";
import {CONTENT} from "../data.ts";






function Header(){

  function getRandom(): number {
    return Math.floor(Math.random() * (CONTENT.length - 0 + 1));
  }

  const des: string  = CONTENT[getRandom()]

  return <header>
    <img src={react_core_concepts} alt="Stylized atom" />
    <h1>React Essentials</h1>
    <p>
      {des} React concepts you will need for almost any app you are
      going to build!
    </p>
  </header>
}


export default Header