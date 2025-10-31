import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
:root {
  font-family: "Montserrat",Inter, Avenir, Helvetica, Arial, sans-serif;
  line-height: 24px;
  color-scheme: light dark;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
  font-family: 'Montserrat', sans-serif;    
  color: #000;

}
*{
    margin: 0;
    padding: 0;
    outline: 0;
    ::-webkit-scrollbar{
      background: transparent;
      width: .8rem;
    }
    ::-webkit-scrollbar-track{
      border-radius: 20px;
    }
    ::-webkit-scrollbar-thumb{
      background: #727272;
      border-radius: 20px;
    }
  }

  
input, textarea {
  background: none ;
  color:#000;
}
html,body{
  width:100%;
  heigth:100%;
}
a {
  text-decoration: inherit;
  :hover {
  color: #535bf2;
}
}
button {
  cursor: pointer;
}


button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}



 
  
`;

export default GlobalStyle;
