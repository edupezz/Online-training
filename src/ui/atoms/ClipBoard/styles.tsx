import styled from "styled-components";
import Tooltip from "../Tooltip";

export const Container = styled.div`
  border: 2px solid #d9d9d9;
  border-radius: 0.1rem;
  width: 3.2rem;
  height: 3.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0 0.25rem;
`;

export const IconContainer = styled(Tooltip)`
  margin: 0;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    margin: 0;
  }
  span {
    background: #312e38;
    color: #fff;
    text-align: center;
    
    &::before {
      border-color: #312e38 transparent;
    }
  }
`;