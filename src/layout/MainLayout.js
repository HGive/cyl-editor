import styled from "styled-components";
import { Outlet } from 'react-router';
import Header from "./header/Header";
import MainLeft from "./left/MainLeft";

const MainLayout = () => {
    return (
        <>
            <Header/>
            {/*<MainLeft/>*/}
            <MainBody>
                <Outlet/>
            </MainBody>
        </>
    )
}

export const MainBody = styled.div`
    display: block;  
    width: 100%;
    height: 100%;
    padding:0;
`;

export default MainLayout;