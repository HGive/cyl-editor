import {useState, useEffect, Fragment} from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSort, faSortDown, faSortUp, faStepBackward, faStepForward } from '@fortawesome/free-solid-svg-icons';
import {commonApiGET} from "../api/commonApi";

const Table = (props) => {
    const option = props.option;
    const searchOption = props.searchOption;
    const refreshTokken = props.refreshTokken;

    const [refresh, setRefresh] = useState(false);

    const [data, setData] = useState([]);   // 목록 data
    const [isAllChecked, setIsAllChecked] = useState(false);
    const [isChecked, setIsChecked] = useState({});//행 체크박스
    const [align, setAlign] = useState(option.defaultSort ? option.defaultSort : [{col:option.headers[1].col, direction:"desc"}]); // 목록 정렬
    const [paging, setPaging] = useState({});   // 페이징

    // 목록 조회
    const getUserList = async () => {
        try {
            const params = getRequestParams();
            const userList = await commonApiGET(option.apiUrl, params);
            setData(userList.list);
            params.total = userList.total;
            params.totalPages = Math.floor(userList.total/params.pageSize) + (userList.total%params.pageSize > 0 ? 1 : 0);
            delete params.align;
            setPaging(params);
        } catch (error) {
            console.error("!!!!! ERROR USER LIST !!!!! ", error);
        }
    };

    const getRequestParams = () => {
        const params = {};
        if (option.enablePaging) {
            if (!Object.keys(paging).length) {
                params.pageSize = 10;
                params.currentPage = 1;
            } else {
                params.pageSize = paging.pageSize;
                params.currentPage = paging.currentPage;
            }
            params.offset = (params.currentPage-1) * params.pageSize;
        }
        params.enablePaging = option.enablePaging;

        if (option.enableHeaderSort) {
            if (align.length > 0) {
                const alignStr = align
                    .filter(a => a.direction)
                    .map(a => `${a.col} ${a.direction}`)
                    .join(", ");
                params.align = alignStr;
            }
        }

        if (Object.keys(searchOption).length) {
            Object.keys(searchOption).map((search, index)=>{
                params[search] = searchOption[search];
            });
        }

        if(option.param){
            Object.assign(params, option.param);
        }
        return params;
    }

    // 헤더 정렬 사용 아이콘
    const getSortIcon = (col) => {
        if (option.enableHeaderSort) {
            const found = align.find(a=>a.col === col);
            if (!found) return <FontAwesomeIcon icon={faSort} className="sort-icon" />;
            if (found.direction === "asc") return <FontAwesomeIcon icon={faSortUp} className="sort-icon" />;
            if (found.direction === "desc") return <FontAwesomeIcon icon={faSortDown} className="sort-icon" />;
        } else {
            return "";
        }
    }

    // 헤더 정렬 클릭 이벤트
    const toggleHeaderSort = (col) => {
        const newAlign = [...align];
        const index = newAlign.findIndex(a => a.col === col);

        if (index === -1) {
            newAlign.push({ col, direction: "desc" });
        } else {
            const current = newAlign[index];
            if (current.direction === "desc") {
                newAlign[index] = { col, direction: "asc" };
            } else if (current.direction === "asc") {
                newAlign.splice(index, 1); // 제거
            }
        }

        setAlign(newAlign);
        refreshList();
    }

    // 열 이벤트 설정
    const getColEvent = (col, rowIdx) => {
        const events = option.colEventFn;
        if (events) {
            const colFn = events.filter(event => event.col === col)[0];
            if (colFn) {
                const callBackData = data[rowIdx];//보낼 데이터 세팅
                return colFn.fn(callBackData);
            }
        }
        return undefined;
    }

    // 행 번호
    const getRowNum = (idx) => {
        let no = 0;
        if (option.enablePaging) {
            no = paging.total - paging.offset - idx;
        } else {
            no = paging.total - idx;
        }
        return no;
    }

    //페이지네이션
    const getPagination = () => {
        let pages = [];
        let pagingSize = Math.min(paging.totalPages, option.pagingOption.pagingSize)
        for (let i=0; i<pagingSize; i++) {
            pages.push(<a key={i} className="page-num" onClick={ ()=>{movePage(i+1)}}>{i+1}</a>);
        }
        return pages
    }

    //page 크기 설정
    const setTablePageSelect = ({
            useAll = false,
            begin = 10,
            size = 10,
            end = 50,
            onChangeFn,
        } = {}) => {
        const options = [];
        for (let i = begin; i <= end; i += size) {
            const label = `${i}개씩 보기`;
            options.push(
                <option key={i} value={i}>
                    {label}
                </option>
            );
        }

        return (
            <select onChange={onChangeFn ? onChangeFn : undefined}>
                {useAll ? <option value="">전체</option> : ""}
                {options}
            </select>
        );
    };

    //페이지이동
    const movePage = (page) => {
        const newPaging = {...paging};
        newPaging.currentPage = page;
        setPaging(newPaging);
        refreshList();
    }

    //몇개씩 보기
    const changPageSize = (e) => {
        const selectSize = e.target.value;
        const newPaging = {...paging};
        newPaging.pageSize = selectSize;
        newPaging.currentPage = 1;
        setPaging(newPaging);
        refreshList();
    }

    //목록 조회
    const refreshList = () => {
        const newList = refresh;
        setRefresh(!newList);
    }


    const toggleAllCheck = (e) => {
        const checkAll = e.target.checked;
        const checked = {}
        data.map((row, rowIdx)=>{
            if (checkAll) {
                checked[rowIdx] = true;
            } else {
                checked[rowIdx] = false;
            }
        });
        setIsChecked(checked);
    }

    const toggleRowCheck = (e) => {
        const rowIdx = e.target.value;
        const checked = e.target.checked;
        const wasChecked = {...isChecked};
        wasChecked[rowIdx] = checked;
        setIsChecked(wasChecked);
    }

    const checkAllChecked = () => {
        let result = false;
        if (Object.keys(isChecked).length === 0) {
            result = false;
        } else if (Object.values(isChecked).some(value => value === false)) {
            result = false;
        } else {
            result = true;
        }
        setIsAllChecked(result);
    }

    const callBackCheckBoxChange = () => {
        const checkedRows = Object.entries(isChecked)
            .filter(([index, checked]) => checked)
            .map(([index]) => data[Number(index)]);
        option.checkBoxChangeEvent && option.checkBoxChangeEvent(checkedRows);
    }

    const callBackClickChange = (rowIdx, col) => {
        const clickRow = data[Number(rowIdx)];
        option.clickChange && option.clickChange(clickRow,rowIdx,col);
    }

    const setColDefault = (col, rowIdx) => {
        const {type, value, condition, onClickFn} = col.default || {};
        let flag = true;
        const rowData = data[rowIdx];
        if (condition) {
            flag = false;
            const {c, o, v} = condition;
            const cv = rowData[c];
            if (o === 'eq') {
                if (cv === v) {
                    flag = true;
                }
            } else if (o === 'ge') {
                if (cv >= v) {
                    flag = true;
                }
            } else if (o === 'le') {
                if (cv <= v) {
                    flag = true;
                }
            } else if (o === 'g') {
                if (cv > v) {
                    flag = true;
                }
            } else if (o === 'l') {
                if (cv < v) {
                    flag = true;
                }
            }
        }

        if (!flag) return '';

        if (type === 'text') {
            return value;
        } else if (type === 'button') {
            return (
                <button onClick={()=>{onClickFn && onClickFn(rowData)}}>
                    {value}
                </button>
            )
        }
    }

    useEffect(()=> {
        getUserList();
    },[refresh, searchOption, refreshTokken]);// paging을 사용하면 getUserList에서 무한루프걸림 -> refresh 사용

    useEffect( () => {
        checkAllChecked();
        callBackCheckBoxChange();
    },[isChecked]);

    return (
        <>
            <div className="table-head">
                <h3 className="table-title">{option.name}</h3>
            </div>
            <div className="table-top-btn">
                <div className="table-head-left">
                    {option.topButtons && option.topButtons.map((button, idx)=>{
                        return button;
                    })}
                </div>

                {option.enablePaging && (
                    <div className="table-head-right">
                        <span className="table-total-cnt">Total : {paging.total}</span>
                        {setTablePageSelect({
                            useAll:option.pagingOption.sizeSelect.useAll,
                            begin:option.pagingOption.sizeSelect.begin,
                            end:option.pagingOption.sizeSelect.end,
                            size:option.pagingOption.sizeSelect.size,
                            onChangeFn: changPageSize
                        })}
                    </div>
                )}
            </div>
            <div className="table-list">
                <table id={option.id} className="board_area">
                    <thead className="cyl-thead">
                    <tr className="cyl-thead-tr">
                        {option.enableCheckBox ? <th style={{width:"2%"}}><input type="checkbox" className="table-check-all" checked={isAllChecked} onChange={toggleAllCheck}/></th> : ""}
                        {option.headers && option.headers.map((header, index) => {
                            return (
                                <th key={index} className="cyl-thead-th" onClick={header.sort ? () => {toggleHeaderSort(header.col)} : undefined} style={{width:header.width}}>
                                    {header.title}
                                    <span style={{ marginLeft: "5px" }}>{header.sort && getSortIcon(header.col)}</span>
                                </th>
                            );
                        })}
                    </tr>
                    </thead>
                    <tbody className="cyl-tbody">
                    {!data && (<tr><td className="tac" colSpan={option.headers.length + (option.enableCheckBox ? 1 : 0)}>데이터가 없습니다</td></tr>)}
                    {data && data.map((row, rowIdx) => (
                        <Fragment key={rowIdx}>
                        <tr key={rowIdx}>
                            {option.enableCheckBox ? <td><input type="checkbox" name="table-row-check" value={rowIdx} checked={isChecked[rowIdx]} onChange={toggleRowCheck}/></td> : ""}
                            {option.headers.map((col, colIdx) => (
                                <td key={colIdx} className={`${col.align === "center" ? "tac" : ""} ${option.colEventFn && option.colEventFn.find(c=>c.col === col.col) ? 'cp fwb' : ''}`} onClick={()=>{getColEvent(col.col, rowIdx)}}>
                                    {col.col === "no" ? getRowNum(rowIdx) : (row[col.col] ? row[col.col] : col.fncol === "Y" ? <a onClick={() => callBackClickChange(rowIdx,col)}>{col.content}</a> : (col.default ? setColDefault(col, rowIdx) : '-'))}
                                </td>
                            ))}
                        </tr>
                            {/*customRowRenderer가 정의된 경우 해당 row 아래에 추가 렌더링*/}
                            {option.customRowRenderer && option.customRowRenderer(row, rowIdx)}
                    </Fragment>
                    ))}
                    </tbody>
                </table>
            </div>
            <div className="table-foot">
                {option.enablePaging && (
                    <div className="table-paging">
                        <FontAwesomeIcon icon={faStepBackward} className="paging-icon paging-icon-prev-page" />
                        {getPagination()}
                        <FontAwesomeIcon icon={faStepForward} className="paging-icon paging-icon-next-page" />
                    </div>
                )}
            </div>
        </>
    );
};

export default Table;