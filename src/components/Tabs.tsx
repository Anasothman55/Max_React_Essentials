
import type {HTMLAttributes, ReactNode, ReactElement, ElementType} from "react";

interface Props extends HTMLAttributes<HTMLElement>{
  children?: ReactNode;
  buttons?: ReactElement | ReactElement[];
  containerTag?: ElementType
}


const Tabs = ({children, buttons,containerTag: Tag = "menu"}: Props) => {
  return <>
    <Tag>
      {buttons}
    </Tag>
    {children}
  </>
}
export default Tabs
