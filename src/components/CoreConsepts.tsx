import {CORE_CONCEPTS} from "../data.ts";
import {CoreConcept} from "./index.ts";
import Sections from "./Sections.tsx";

const CoreConsepts = () => {
  return <Sections id={"core-concepts"} title={"Time to get started!"}>
    <ul>
      {
        CORE_CONCEPTS.map((c, i) => {
          return <CoreConcept key={i} {...c}/>
        })
      }
    </ul>
  </Sections>
}
export default CoreConsepts
