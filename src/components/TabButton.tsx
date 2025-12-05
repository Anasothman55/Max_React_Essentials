import type {ReactNode, HTMLAttributes} from "react";

interface Props extends HTMLAttributes<HTMLElement>{
  children?: ReactNode;
  isSelect?: boolean | false;
}


const TabButton = ({children, isSelect, ...attribute}: Props) => {
  return <li>
    <button className={isSelect ? 'active' : undefined} {...attribute}>{children}</button>
  </li>
}
export default TabButton
