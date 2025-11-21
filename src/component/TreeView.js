import React, { useState } from 'react';
import {faPlusSquare,faMinusSquare} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

// 재귀 노드 컴포넌트
const TreeNode = ({ node, onSelect, selectedId }) => {
    const [expanded, setExpanded] = useState(false);
    const hasChildren = node.children && node.children.length > 0;

    return (
        <li style={{listStyle: 'none'}} >
            <div
                onClick={() => onSelect(node.id)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px 8px',
                    backgroundColor: selectedId === node.id ? '#e0f7ff' : 'transparent',
                    borderRadius: '4px',
                }}
            >
                {/*{hasChildren ? (
                    <span
                        onClick={() => setExpanded(!expanded)}
                        style={{ marginRight: 6, cursor: 'pointer', userSelect: 'none' }}
                    >
                        {expanded ? <FontAwesomeIcon icon={faMinusSquare} /> : <FontAwesomeIcon icon={faPlusSquare} />}
                    </span>
                ) : (
                    <span style={{ width: 12, marginRight: 6 }} /> // placeholder
                )}*/}
                <span
                    onClick={() => setExpanded(!expanded)}
                    style={{ marginRight: 6, cursor: 'pointer', userSelect: 'none' }}
                >
                        {expanded ? <FontAwesomeIcon icon={faMinusSquare} /> : <FontAwesomeIcon icon={faPlusSquare} />}
                    </span>
                <span>{node.label}</span>
            </div>

            {expanded && hasChildren && (
                <ul>
                    {node.children.map(child => (
                        <TreeNode
                            key={child.id}
                            node={child}
                            onSelect={onSelect}
                            selectedId={selectedId}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
};
// 최상위 TreeView
const TreeView = ({ data, onNodeSelect }) => {
    const [selectedId, setSelectedId] = useState(null);

    const handleSelect = (id) => {
        setSelectedId(id);
        const selectedNode = data.find(item => item.id === id);
        onNodeSelect && onNodeSelect(selectedNode); // 부모로 전달
    };

    // 평탄화된 데이터를 트리 구조로 변환
    const buildTree = (items) => {
        const idMap = {};
        const tree = [];

        // ID 기준으로 맵 구성
        items.forEach((item) => {
            idMap[item.id] = { ...item, children: [] };
        });

        // parent_id 기준으로 구조 구성
        items.forEach((item) => {
            if (item.parent_id && idMap[item.parent_id]) {
                // 부모가 존재할 때만 자식으로 추가
                idMap[item.parent_id].children.push(idMap[item.id]);
            } else if (!item.parent_id) {
                // 루트 노드만 직접 추가
                tree.push(idMap[item.id]);
            }
            // 부모가 존재하지 않으면 (부모가 삭제된 경우) 트리에서 제외됨
        });

        return tree;
    };

    const treeData = buildTree(data);

    return (
        <ul>
            {treeData.map((node) => (
                <TreeNode
                    key={node.id}
                    node={node}
                    onSelect={handleSelect}
                    selectedId={selectedId}
                />
            ))}
        </ul>
    );
};

export default TreeView;