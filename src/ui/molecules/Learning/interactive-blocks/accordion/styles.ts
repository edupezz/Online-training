import styled from "styled-components";

export const Content = styled.div`
  padding: 0 2rem;
  display: flex;
  flex-direction: column;
  > img {
    margin: 1rem 0;
    max-height: 603px;
    object-fit: cover;
  }
  > * {
    font-size: 1.5rem;
    line-height: 2.5rem;
  }
  h1,
  h2,
  h3 {
    margin-top: 1.5rem;
  }
`;
