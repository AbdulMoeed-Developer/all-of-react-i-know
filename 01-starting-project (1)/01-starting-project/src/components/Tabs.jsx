import { Children } from "react";

export default function Tabs({children , buttons , buttonsContainer}){
    const ButtonsContainer = buttonsContainer; //here we assigned value bcs uppercase letters are for custom components and if we write button it will look for built in component which doesnt exist
    return <>
     <ButtonsContainer>
      {buttons}
     </ButtonsContainer>
     {children}
    </>
}