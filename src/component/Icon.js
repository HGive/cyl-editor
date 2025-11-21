import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faBook, faCheckSquare, faFlag, faPlus, faShareSquare, faTasks} from '@fortawesome/free-solid-svg-icons';

export const Icon = {
    PROJECT : <FontAwesomeIcon icon={faTasks} className="nav-menu-icon"/>,
    NOTE : <FontAwesomeIcon icon={faBook} className="nav-menu-icon"/>,
    CHECK : <FontAwesomeIcon icon={faCheckSquare} className="nav-menu-icon"/>,
    SHARE : <FontAwesomeIcon icon={faShareSquare} className="nav-menu-icon"/>,
    SUPPORT : <FontAwesomeIcon icon={faFlag} className="nav-menu-icon"/>,
}

export const CommonButton = {
    MORE : <FontAwesomeIcon icon={faPlus} className="nav-menu-icon"/>,
}