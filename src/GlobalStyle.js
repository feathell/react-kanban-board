import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: Inter;
    src: url('/fonts/inter.ttf') format('truetype');
    font-weight: 100 900;
  }

  body {
    margin: 0;
    font-family: Inter, sans-serif;
  }

  button, input, select, textarea {
    font: inherit;
  }
`
