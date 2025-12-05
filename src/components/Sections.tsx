import type {HTMLAttributes, ReactNode,} from "react";

interface Props extends HTMLAttributes<HTMLElement>{
  title: string;
  children?: ReactNode;
}




const Sections = ({title, children, ...attribute}: Props) => {
  return <section {...attribute}>
    <h2>{title}</h2>
    {children}
  </section>

}
export default Sections
