import styled from "styled-components";

export const Label = styled.label`
  display: inline-block;
  color: black;
  width: 100%;
  color: #000000;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  margin-bottom: 0.6rem;
`;
export const Input = styled.textarea`
  width: 96%;
  border: 2px solid #d9d9d9;
  height: 3.2rem;
  border-radius: 4px;
  padding-left: 1rem;
  font-family: 'Montserrat';
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  padding-top: 1rem;
  min-height: 7rem;
  &.invalid {
    border-color: #ac6e8e;
  }
`;
