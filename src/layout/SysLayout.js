import styled from "styled-components";
import { Outlet } from 'react-router';
import SysLeft from "./left/SysLeft";
import Header from "./header/Header";

const SysLayout = () => {
    return (
        <>
            <Header/>
            <SysLeft/>
            <SysBody>
                <Outlet/>
            </SysBody>
        </>
    )
}

export const SysBody = styled.div`
    display: inline-block;  
    width: calc(100% - 210px);
    height: 100%;
    background-color: #fff;
`;

export default SysLayout;