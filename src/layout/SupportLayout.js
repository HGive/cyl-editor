import styled from "styled-components";
import { Outlet } from 'react-router';
import SupportLeft from "./left/SupportLeft";
import Header from "./header/Header";

const SupportLayout = () => {
    return (
        <>
            <Header/>
            <SupportLeft/>
            <SupportBody>
                <Outlet/>
            </SupportBody>
        </>
    )
}

export const SupportBody = styled.div`
    display: inline-block;  
    width: calc(100% - 210px);
    height: 100%;
    background-color: #fff;
`;

export default SupportLayout;