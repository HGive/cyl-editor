import React, { useEffect, useRef } from "react";

const RealGridSample = () => {
    const gridRef = useRef(null);
    const gridViewRef = useRef(null);
    const dataProviderRef = useRef(null);

    useEffect(() => {
        if (!window.RealGrid) {
            console.error("RealGrid not found");
            return;
        }

        // 라이선스 키 등록
        window.RealGrid.setLicenseKey("upVcPE+wPOmtLjqyBIh9RkM/nBOseBrflwxYpzGZyYm9cY8amGDkiHqyYT2U1Yh3Dufv8SUhNy5bbRVRaPlpTmtFjXof5zyFWfFFZwdsKh2ODI9rmLRT0ItQxVEAzdam/WC8QoVsCZI=\n");

        const { LocalDataProvider, GridView } = window.RealGrid;

        const dataProvider = new LocalDataProvider();
        const gridView = new GridView(gridRef.current);

        dataProviderRef.current = dataProvider;
        gridViewRef.current = gridView;

        dataProvider.setFields([
            { fieldName: "id" },
            { fieldName: "name" },
        ]);

        gridView.setColumns([
            { name: "id", fieldName: "id", header: "ID", width: 80 },
            { name: "name", fieldName: "name", header: "Name", width: 150 },
        ]);

        gridView.setDataSource(dataProvider);

        gridView.setRowIndicator({
            visible: false
        });
        gridView.setStateBar({
            visible: false
        });
        gridView.setCheckBar({
            visible: false
        });

        dataProvider.setRows([
            { id: 1, name: "홍길동" },
            { id: 2, name: "이순신" },
        ]);

        return () => {
            gridView.destroy();
        };
    }, []);

    return (
        <div>
            <h2>RealGrid2 - Local File 적용</h2>
            <div
                ref={gridRef}
                style={{ height: "400px", width: "500px", border: "1px solid gray" }}
            ></div>
        </div>
    );
};

export default RealGridSample;
