import styled from "styled-components";
import { Outlet } from 'react-router';

const LoginLayout = () => {
    return (
        <LoginBody>
            <Outlet/>
        </LoginBody>
    )
}

export const LoginBody = styled.div`
  width: 100%;
  min-height: 30vh;
  margin: 10% auto;
  max-width: 500px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export default LoginLayout;