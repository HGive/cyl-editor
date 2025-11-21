import styled from "styled-components";
import { Outlet } from 'react-router';
import OpmsLeft from "./left/OpmsLeft";
import Header from "./header/Header";

const OpmsLayout = () => {
    return (
        <>
            <Header/>
            <OpmsLeft/>
            <OpmsBody>
                <Outlet/>
            </OpmsBody>
        </>
    )
}

export const OpmsBody = styled.div`
    display: inline-block;  
    width: 85%;
    height: 100%;
    background-color: #fff;
`;

export default OpmsLayout;