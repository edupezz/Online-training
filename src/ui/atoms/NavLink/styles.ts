import { NavLink } from "react-router-dom";
import styled from "styled-components";

interface LinkProps {
  open: boolean;
}

export const Link = styled(NavLink)<LinkProps>`
  display: flex;
  align-items: center;
  color: #fff;

  svg:last-child {
    opacity: 0;
  }
  span {
    margin: 0 0.625rem;
  }
  &.active {
    color: #f2be2b;
    > span {
      color: #f2be2b;
    }
    > svg {
      color: #f2be2b;
      fill: #f2be2b;
    }
    svg:last-child {
      opacity: 1;
      transition: all 0.2s;
    }
  }
  :hover {
    > span {
      color: #f2be2b;
    }
    > svg {
      color: #f2be2b;
      fill: #f2be2b;
    }
  }
  svg,
  span {
    color: #fff;
  }

  @media (max-width: 900px) {
    > span {
      display: ${props => props.open ? 'block' : 'none'};
    }

    svg:last-child {
      display: none;
    }
  }
`;
