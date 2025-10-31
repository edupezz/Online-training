import styled from "styled-components";

export const Progress = styled.progress`
  -webkit-appearance: none;
  appearance: none;
  width: 100%;

  ::-webkit-progress-bar {
    background-color: #d9d9d9;
    border-radius: 15px;
    overflow: hidden;
    height: 50px;
  }
  ::-webkit-progress-value {
    background: #000;
  }
`;
