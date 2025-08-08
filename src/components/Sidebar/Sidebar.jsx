import PropTypes from "prop-types";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

import logo from "../../assets/logo.png";

const topRoutes = [
  { title: "Home", icon: "fas-solid fa-house", path: "/" },
  { title: "Sales", icon: "chart-line", path: "/sales" },
  { title: "Costs", icon: "chart-column", path: "/costs" },
  { title: "Payments", icon: "wallet", path: "/payments" },
  { title: "Finances", icon: "chart-pie", path: "/finances" },
  { title: "Messages", icon: "envelope", path: "/messages" },
];

const bottomRoutes = [
  { title: "Settings", icon: "sliders", path: "/settings" },
  { title: "Support", icon: "phone-volume", path: "/support" },
];

const fadeInDown = `
  @keyframes fadeInDown {
    0% {
      opacity: 0;
      transform: translateY(-20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const SidebarContainer = styled.div`
  width: ${({ collapsed }) => (collapsed ? "80px" : "250px")};
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  height: 100vh;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  padding: 10px 15px;
  border-top-right-radius: 16px;
  border-bottom-right-radius: 16px;
  border-right: 1px solid rgba(0, 0, 0, 0.2);
`;

const CollapseButton = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: ${({ theme, collapsed }) =>
    collapsed ? theme.button : theme.buttonActive};
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  right: ${({ collapsed }) => (collapsed ? "-50px" : "-15px")};

  svg {
    color: ${({ theme }) => theme.textHover};
  }
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
`;

const LogoBox = styled.div`
  display: flex;
  align-items: center;
  column-gap: 15px;
`;

const Logo = styled.img`
  width: 50px;
  height: auto;
`;

const LogoText = styled.span`
  color: ${({ theme }) => theme.textActive};
  font-weight: 700;
  font-size: 22px;
  opacity: ${({ collapsed }) => (collapsed ? 0 : 1)};
  transition: opacity 0.6s ease;
  white-space: nowrap;
  overflow: hidden;
  width: ${({ collapsed }) => (collapsed ? "0px" : "auto")};
`;

const NavContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
`;

const NavList = styled.div`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;
`;

const NavItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 12px;
  column-gap: 15px;
  border-radius: 8px;
  cursor: pointer;
  background: ${({ active, theme }) =>
    active ? theme.backgroundActive : "transparent"};
  transition: background 0.4s ease;

  animation: fadeInDown 0.5s ease-out forwards;
  opacity: 0;

  &:nth-child(1) {
    animation-delay: 0.1s;
  }
  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation-delay: 0.3s;
  }
  &:nth-child(4) {
    animation-delay: 0.4s;
  }
  &:nth-child(5) {
    animation-delay: 0.5s;
  }
  &:nth-child(6) {
    animation-delay: 0.6s;
  }

  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.backgroundHover};
    }
    &:hover svg {
      color: ${({ theme }) => theme.textHover};
    }

    &:hover span {
      color: ${({ theme }) => theme.textHover};
    }
  }

  svg {
    width: 22px;
    height: auto;
    color: ${({ active, theme }) =>
      active ? theme.textActive : theme.textLogo};
    transition: color 0.4s;
  }

  span {
    color: ${({ active, theme }) => (active ? theme.textActive : theme.text)};
    transition: color 0.4s;
  }

  ${fadeInDown}
`;

const NavText = styled.span`
  opacity: ${({ collapsed }) => (collapsed ? 0 : 1)};
  transition: opacity 0.2s ease;
  white-space: nowrap;
  overflow: hidden;
  width: ${({ collapsed }) => (collapsed ? "0px" : "auto")};
  font-weight: 500;
`;

const ThemeCheckbox = styled.input`
  width: 0px;
  height: 0px;
  opacity: 0;
  position: absolute;
`;

const ThemeToggle = styled.label`
  width: 60px;
  height: 29px;
  background-color: ${({ theme }) => theme.background};
  display: flex;
  border-radius: 30px;
  transition: 0.3s all ease;
  border: 2px solid ${({ theme }) => theme.text};
  cursor: pointer;

  &:before {
    content: "";
    background: ${({ theme }) => theme.textLogo};
    background-size: cover;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    margin-top: 2px;
    margin-left: 1px;
    transition: 0.3s all ease;
  }

  #theme:checked + .toggle {
    background-color: #303072;
  }

  #theme:checked + &:before {
    transform: translateX(32px);
  }
`;

const Sidebar = ({ toggleTheme }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <SidebarContainer collapsed={collapsed}>
      <LogoRow collapsed={collapsed}>
        <LogoBox collapsed={collapsed}>
          <Logo src={logo} alt="TensorFlow logo" />
          <LogoText collapsed={collapsed}>TensorFlow</LogoText>
        </LogoBox>
        <CollapseButton
          collapsed={collapsed}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <FontAwesomeIcon icon={"angle-right"} />
          ) : (
            <FontAwesomeIcon icon={"angle-left"} />
          )}
        </CollapseButton>
      </LogoRow>

      <NavContainer>
        <NavList>
          {topRoutes.map((item) => (
            <NavItem
              key={item.title}
              active={active === item.title}
              onClick={() => setActive(item.title)}
            >
              <FontAwesomeIcon icon={item.icon} />
              <NavText collapsed={collapsed}>{item.title}</NavText>
            </NavItem>
          ))}
        </NavList>

        <NavList>
          {bottomRoutes.map((item) => (
            <NavItem
              key={item.title}
              active={active === item.title}
              onClick={() => setActive(item.title)}
            >
              <FontAwesomeIcon icon={item.icon} />
              <NavText collapsed={collapsed}>{item.title}</NavText>
            </NavItem>
          ))}

          <ThemeCheckbox type="checkbox" id="theme" />
          <ThemeToggle onClick={toggleTheme} htmlFor="theme"></ThemeToggle>
        </NavList>
      </NavContainer>
    </SidebarContainer>
  );
};

Sidebar.propTypes = {
  toggleTheme: PropTypes.func.isRequired,
};

export default Sidebar;
