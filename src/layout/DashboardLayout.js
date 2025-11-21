import styled from "styled-components";
import { Outlet } from 'react-router';
import Header from "./header/Header";

const DashboardLayout = () => {
    return (
        <>
            <Header/>
            <DashboardBody>
                <Outlet/>
            </DashboardBody>
        </>
    )
}

export const DashboardBody = styled.div` 
    width: 100%;
    height: calc(100% - 60px);
    padding:0;
`;

export default DashboardLayout;