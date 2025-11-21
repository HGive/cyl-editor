import styled from "styled-components";
import { Outlet } from 'react-router';
import Header from "./header/Header";
import MainLeft from "./left/MainLeft";

const PopupLayout = () => {
    return (
        <>
            {/*<PopupHeader/>*/}
            <PopupBody>
                <Outlet/>
            </PopupBody>
            {/*<PopupFoter/>*/}
        </>
    )
}


export const PopupBody = styled.div`
    display: inline-block;  
    width: 100%;
    height: 100%;
    background-color: #fff;
`;

export default PopupLayout;