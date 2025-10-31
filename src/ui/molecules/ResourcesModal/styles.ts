import styled from "styled-components";
export const Label = styled.label`
  color: black;
  width: 100%;
  color: #000000;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  margin: 0.6rem 0;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 94%;
  h2 {
    font-weight: 500;
    font-size: 1.8rem;
  }
  div {
    display: flex;
    flex-direction: column;
  }

  label {
    font-weight: 500;
    font-size: 1rem;
    margin: 1.2rem 0 0.6rem 0;
  }
  button {
    height: 3.2rem;
    border: none;
    border-radius: 5px;
    font-size: 0.8rem;
    cursor: pointer;
    border: none;
    border-radius: 5px;
    margin: 0 0 0.6rem 0;
  }
`;
