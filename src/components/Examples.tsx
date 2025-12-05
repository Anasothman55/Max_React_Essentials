import {useState} from "react";
import {EXAMPLES, TAB_BUTTON} from "../data.ts";
import {TabButton} from "./index.ts";
import Sections from "./Sections.tsx";
import Tabs from "./Tabs.tsx";


const Examples = () => {
  const [example, setExample]: [string, CallableFunction] = useState("Please Click a Button" );

  function handleClick(btn: string) {
    setExample(btn);
  }

  let tabContent = <p>{example}</p>

  if (example in EXAMPLES) {
    tabContent = (
      <div id={"tab-content"}>
        <h3>{EXAMPLES[example].title}</h3>
        <p>{EXAMPLES[example].description}</p>
        <pre>
          <code>
            {EXAMPLES[example].code}
          </code>
        </pre>
      </div>
    )
  }

  return <Sections id={"examples"} title={"Examples"}>
    <Tabs
      containerTag="menu"
      buttons={
      TAB_BUTTON.map((b, i)=>{
        return <TabButton
          onClick={()=>{handleClick(b)}}
          isSelect={example === b} key={i}
        >{b}</TabButton>
      })
    }>
      {tabContent}
    </Tabs>
  </Sections>

}
export default Examples
