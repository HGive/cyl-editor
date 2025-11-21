import {useEffect, useState} from "react";
import {aiPopup} from "../../component/Popup";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import TreeView from "../../component/TreeView";

const DeptPopup = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');

    // 부모창으로 팝업창 데이터 전송
    const dataPost = () => {
        //테스트용 데이터
        aiPopup.setChildData(token,selectedNode);
        window.close()
    }

    const [data, setData] = useState([{"id": null, "label": null, "parent_id": null}]); //id: 코드값, label: 이름, parent_id: 상위코드
    const [selectedNode, setSelectedNode] = useState(null);

    useEffect(()=> {
        const userData = async () => {
            try {
                const response = await commonApiGET('/opms/dept/list','');
                const treeData = response.list.map(item => ({
                    id: item.dept_cd,
                    label: item.dept_nm,
                    parent_id: item.upper_cd,
                    parent_nm: item.upper_nm,
                }));
                console.log("data1",treeData);
                setData(treeData);
            } catch (error) {
                console.error("!!!!! ERROR USER SAVE !!!!! ", error);
            }
        }

        userData();
    },[]);

    const handleNodeSelect = (node) => {
        setSelectedNode(node);
        console.log('선택된 노드:', node); // 여기서 사용 가능
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>부서선택</h2>
            <TreeView data={data} onNodeSelect={handleNodeSelect} />
            {selectedNode !== null && (
                <div className="btn_area_right">
                    <button  type="button" className="btn_type1" onClick={dataPost}>확인</button>
                </div>
            )}
        </div>
    );
};

export default DeptPopup;