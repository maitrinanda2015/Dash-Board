// import React, { useState, useEffect, useRef } from "react";
// import * as d3 from "d3";
// import TankD3 from "./TankD3";
// import "./Dashboard.css";

// // ✅ Fixed PNG imports
// import RotaryPumpImg from "../assets/RotaryPump.png";
// import PumpImg from "../assets/Pump.png";
// import CentrifugalPumpImg from "../assets/CentrifugalPump.png";

// export default function Dashboard() {
//   const [darkMode, setDarkMode] = useState(false);
//   const [tanks, setTanks] = useState({
//     tank1: { x: 150, y: 50, color: "#0077cc", label: "Collection Tank", level: 75, flow: 500 },
//     tank2: { x: 350, y: 50, color: "#228B22", label: "DAF Unit", level: 45, flow: 320 },
//     tank3: { x: 550, y: 50, color: "#c93", label: "RO Unit", level: 60, flow: 400 },
//     tank4: { x: 750, y: 50, color: "#cc3333", label: "Filtration Unit", level: 30, flow: 200 },
//     tank5: { x: 150, y: 250, color: "#8a2be2", label: "Storage Tank", level: 55, flow: 350 },
//     tank6: { x: 350, y: 250, color: "#ff6600", label: "Chemical Dosing", level: 40, flow: 220 },
//     tank7: { x: 550, y: 250, color: "#00cccc", label: "Sedimentation", level: 65, flow: 450 },
//     tank8: { x: 750, y: 250, color: "#ff33aa", label: "Treated Water Tank", level: 35, flow: 180 },
//   });

//   const [uploadedImages, setUploadedImages] = useState([]);
//   const [droppedItems, setDroppedItems] = useState([]);
//   const [connections, setConnections] = useState([]);
//   const [draggingItem, setDraggingItem] = useState(null);
//   const [draggingConnector, setDraggingConnector] = useState(null);
//   const [tempLine, setTempLine] = useState(null);

//   const svgRef = useRef();

//   // 🔄 Simulate real-time IoT tank data update
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTanks(prev => {
//         const updated = {};
//         for (const key in prev) {
//           updated[key] = {
//             ...prev[key],
//             level: Math.random() * 100,
//             flow: 150 + Math.random() * 400,
//           };
//         }
//         return updated;
//       });
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   // 🖱 D3 drag setup
//   useEffect(() => {
//     const svg = d3.select(svgRef.current);

//     Object.keys(tanks).forEach(key => {
//       svg.select(`#${key}-group`).call(
//         d3.drag().on("drag", (event) => {
//           setTanks(prev => ({
//             ...prev,
//             [key]: { ...prev[key], x: event.x, y: event.y }
//           }));
//         })
//       );
//     });

//     droppedItems.forEach(item => {
//       svg.select(`#${item.id}-group`).call(
//         d3.drag().on("drag", (event) => {
//           setDroppedItems(prev =>
//             prev.map(it => (it.id === item.id ? { ...it, x: event.x, y: event.y } : it))
//           );
//         })
//       );
//     });
//   }, [tanks, droppedItems]);

//   const fixedImages = [
//     { src: RotaryPumpImg, label: "Rotary Pump" },
//     { src: PumpImg, label: "Pump" },
//     { src: CentrifugalPumpImg, label: "Centrifugal Pump" },
//   ];

//   const startDrag = (src) => setDraggingItem({ src, x: 0, y: 0 });

//   const handleImageUpload = (e) => {
//     const newImgs = Array.from(e.target.files).map(file => URL.createObjectURL(file));
//     setUploadedImages(prev => [...prev, ...newImgs]);
//   };

//   const handleMouseMove = (e) => {
//     const svgRect = svgRef.current.getBoundingClientRect();
//     if (draggingItem) {
//       setDraggingItem(prev => ({
//         ...prev,
//         x: e.clientX - svgRect.left - 30,
//         y: e.clientY - svgRect.top - 30,
//       }));
//     }
//     if (draggingConnector) {
//       setTempLine({
//         x1: draggingConnector.x,
//         y1: draggingConnector.y,
//         x2: e.clientX - svgRect.left,
//         y2: e.clientY - svgRect.top,
//       });
//     }
//   };

//   const handleMouseUp = () => {
//     if (draggingItem) {
//       setDroppedItems(prev => [
//         ...prev,
//         { id: `img-${Date.now()}`, src: draggingItem.src, x: draggingItem.x, y: draggingItem.y },
//       ]);
//       setDraggingItem(null);
//     }
//     setTempLine(null);
//     setDraggingConnector(null);
//   };

//   const handleConnectorStart = (id, x, y) => setDraggingConnector({ fromId: id, x, y });
//   const handleConnectorEnd = (targetId, targetX, targetY) => {
//     if (draggingConnector && draggingConnector.fromId !== targetId) {
//       setConnections(prev => [...prev, { fromId: draggingConnector.fromId, toId: targetId }]);
//     }
//     setDraggingConnector(null);
//     setTempLine(null);
//   };

//   const tankKeys = Object.keys(tanks);
//   const pipes = tankKeys.slice(0, -1).map((key, i) => {
//     const from = tanks[key];
//     const to = tanks[tankKeys[i + 1]];
//     return { x1: from.x + 40, y1: from.y + 50, x2: to.x + 40, y2: to.y + 50 };
//   });

//   return (
//     <div>
//       {/* Dark Mode Toggle */}
//       <div style={{ textAlign: "center", marginBottom: "10px" }}>
//         <button onClick={() => setDarkMode(prev => !prev)} className="darkmode-btn">
//           {darkMode ? "Light Mode" : "Dark Mode"}
//         </button>
//       </div>

//       <div
//         className={`plant-dashboard-container ${darkMode ? "dark" : ""}`}
//         onMouseMove={handleMouseMove}
//         onMouseUp={handleMouseUp}
//       >
//         {/* Left Panel */}
//         <div className="left-panel">
//           <h3 className="panel-title">Plant Icons</h3>
//           <svg width="100%" height="500">
//             {fixedImages.map((img, idx) => (
//               <g key={idx}>
//                 <image
//                   href={img.src}
//                   x="15"
//                   y={30 + idx * 90}
//                   width="60"
//                   height="60"
//                   style={{ cursor: "grab" }}
//                   onMouseDown={() => startDrag(img.src)}
//                 />
//                 <text x="45" y={100 + idx * 90} textAnchor="middle" fontSize="12" fill="#003366">
//                   {img.label}
//                 </text>
//               </g>
//             ))}
//             {uploadedImages.map((src, idx) => (
//               <image
//                 key={idx}
//                 href={src}
//                 x="15"
//                 y={300 + idx * 90}
//                 width="60"
//                 height="60"
//                 style={{ cursor: "grab" }}
//                 onMouseDown={() => startDrag(src)}
//               />
//             ))}
//           </svg>
//           <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="upload-btn" />
//         </div>

//         {/* Main Canvas */}
//         <svg ref={svgRef} width="70%" height="500" viewBox="0 0 1000 400">
//           {pipes.map((p, i) => (
//             <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} className="pipe" />
//           ))}

//           {tankKeys.map(key => (
//             <g key={key} id={`${key}-group`}>
//               <TankD3
//                 id={key}
//                 {...tanks[key]}
//                 onConnectorStart={(x, y) => handleConnectorStart(key, x, y)}
//                 onConnectorEnd={(x, y) => handleConnectorEnd(key, x, y)}
//               />
//             </g>
//           ))}

//           {droppedItems.map(item => (
//             <g
//               key={item.id}
//               id={`${item.id}-group`}
//               transform={`translate(${item.x},${item.y})`}
//               onMouseDown={() => handleConnectorStart(item.id, item.x + 30, item.y + 30)}
//               onMouseUp={() => handleConnectorEnd(item.id, item.x + 30, item.y + 30)}
//             >
//               <image href={item.src} width="60" height="60" style={{ cursor: "pointer" }} />
//             </g>
//           ))}

//           {connections.map((c, i) => {
//             const from = tanks[c.fromId] || droppedItems.find(d => d.id === c.fromId);
//             const to = tanks[c.toId] || droppedItems.find(d => d.id === c.toId);
//             if (!from || !to) return null;
//             return (
//               <line
//                 key={i}
//                 x1={(from.x || 0) + 30}
//                 y1={(from.y || 0) + 30}
//                 x2={(to.x || 0) + 30}
//                 y2={(to.y || 0) + 30}
//                 stroke="#ff6600"
//                 strokeWidth="3"
//               />
//             );
//           })}

//           {tempLine && (
//             <line
//               x1={tempLine.x1}
//               y1={tempLine.y1}
//               x2={tempLine.x2}
//               y2={tempLine.y2}
//               stroke="#00cc00"
//               strokeWidth="3"
//               strokeDasharray="5,5"
//             />
//           )}

//           {draggingItem && (
//             <image
//               href={draggingItem.src}
//               x={draggingItem.x}
//               y={draggingItem.y}
//               width="60"
//               height="60"
//               opacity="0.7"
//             />
//           )}
//         </svg>

//         {/* Right Panel - Live Tank Data with Status */}
//         <div className="right-panel">
//           <h3 className="panel-title">Live Tank Data</h3>
//           {Object.values(tanks).map((tank, idx) => {
//             let status = "Normal";
//             let statusColor = "green";
//             if (tank.level < 20) {
//               status = "Critical";
//               statusColor = "red";
//             } else if (tank.level < 50) {
//               status = "Low";
//               statusColor = "orange";
//             }
//             return (
//               <div key={idx} className="info-box">
//                 <h4>{tank.label}</h4>
//                 <p><strong>Level:</strong> {tank.level.toFixed(1)}%</p>
//                 <p><strong>Flow:</strong> {tank.flow.toFixed(0)} L/min</p>
//                 <p><strong>Status:</strong>{" "}
//                   <span style={{ color: statusColor, fontWeight: "600" }}>{status}</span>
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect, useRef, useCallback } from "react";
import * as d3 from "d3";
import TankD3 from "./TankD3";
import "./Dashboard.css";

// Placeholder Image URLs are used since local file paths are not accessible.
import RotaryPumpImg from "../assets/RotaryPump.png";
import PumpImg from "../assets/Pump.png";
import CentrifugalPumpImg from "../assets/CentrifugalPump.png";

export default function Dashboard() {
    const [darkMode, setDarkMode] = useState(false);
    const [tanks, setTanks] = useState({
        tank1: { x: 150, y: 50, color: "#0077cc", label: "Collection Tank", level: 75, flow: 500 },
        tank2: { x: 350, y: 50, color: "#228B22", label: "DAF Unit", level: 45, flow: 320 },
        tank3: { x: 550, y: 50, color: "#c93", label: "RO Unit", level: 60, flow: 400 },
        tank4: { x: 750, y: 50, color: "#cc3333", label: "Filtration Unit", level: 30, flow: 200 },
        tank5: { x: 150, y: 250, color: "#8a2be2", label: "Storage Tank", level: 55, flow: 350 },
        tank6: { x: 350, y: 250, color: "#ff6600", label: "Chemical Dosing", level: 40, flow: 220 },
        tank7: { x: 550, y: 250, color: "#00cccc", label: "Sedimentation", level: 65, flow: 450 },
        tank8: { x: 750, y: 250, color: "#ff33aa", label: "Treated Water Tank", level: 35, flow: 180 },
    });

    const [uploadedImages, setUploadedImages] = useState([]);
    const [droppedItems, setDroppedItems] = useState([]);
    const [connections, setConnections] = useState([]);
    const [draggingItem, setDraggingItem] = useState(null);
    const [draggingConnector, setDraggingConnector] = useState(null);
    const [tempLine, setTempLine] = useState(null);

    const svgRef = useRef();

    // Simulate real-time IoT tank data update
    useEffect(() => {
        const interval = setInterval(() => {
            setTanks(prev => {
                const updated = {};
                for (const key in prev) {
                    updated[key] = {
                        ...prev[key],
                        level: Math.max(0, Math.min(100, (prev[key].level + (Math.random() - 0.5) * 5))),
                        flow: 150 + Math.random() * 400,
                    };
                }
                return updated;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // D3 drag setup for moving elements
    useEffect(() => {
        const svg = d3.select(svgRef.current);

        // Tank Drag setup
        Object.keys(tanks).forEach(key => {
            const tankGroup = svg.select(`#${key}-group`);
            if (!tankGroup.empty()) {
                tankGroup.call(
                    d3.drag().on("drag", (event) => {
                        setTanks(prev => ({
                            ...prev,
                            [key]: { ...prev[key], x: event.x, y: event.y }
                        }));
                    })
                );
            }
        });

        // Dropped Items Drag setup
        droppedItems.forEach(item => {
            const itemGroup = svg.select(`#${item.id}-group`);
            if (!itemGroup.empty()) {
                itemGroup.call(
                    d3.drag().on("drag", (event) => {
                        setDroppedItems(prev =>
                            prev.map(it => (it.id === item.id ? { ...it, x: event.x, y: event.y } : it))
                        );
                    })
                );
            }
        });
    }, [tanks, droppedItems]);

    const fixedImages = [
        { src: RotaryPumpImg, label: "Rotary Pump" },
        { src: PumpImg, label: "Pump" },
        { src: CentrifugalPumpImg, label: "Centrifugal Pump" },
    ];

    const startDrag = (src) => setDraggingItem({ src, x: 0, y: 0 });

    const handleImageUpload = (e) => {
        const newImgs = Array.from(e.target.files).map(file => URL.createObjectURL(file));
        setUploadedImages(prev => [...prev, ...newImgs]);
    };

    const handleMouseMove = useCallback((e) => {
        const svgRect = svgRef.current.getBoundingClientRect();
        const svgX = e.clientX - svgRect.left;
        const svgY = e.clientY - svgRect.top;

        if (draggingItem) {
            setDraggingItem(prev => ({
                ...prev,
                x: svgX - 30,
                y: svgY - 30,
            }));
        }
        if (draggingConnector) {
            setTempLine({
                x1: draggingConnector.x,
                y1: draggingConnector.y,
                x2: svgX,
                y2: svgY,
            });
        }
    }, [draggingItem, draggingConnector]);

    const handleMouseUp = useCallback(() => {
        if (draggingItem) {
            setDroppedItems(prev => [
                ...prev,
                { id: `img-${Date.now()}`, src: draggingItem.src, x: draggingItem.x, y: draggingItem.y, label: `Pump ${prev.length + 1}` },
            ]);
            setDraggingItem(null);
        }
        setTempLine(null);
        setDraggingConnector(null);
    }, [draggingItem]);

    // Handlers for drawing new connections
    const handleConnectorStart = (id, x, y) => setDraggingConnector({ fromId: id, x, y });

    const handleConnectorEnd = (targetId, targetX, targetY) => {
        if (draggingConnector && draggingConnector.fromId !== targetId) {
            const newConnection = { fromId: draggingConnector.fromId, toId: targetId };
            const exists = connections.some(c =>
                (c.fromId === newConnection.fromId && c.toId === newConnection.toId)
            );
            if (!exists) {
                setConnections(prev => [...prev, newConnection]);
            }
        }
        setDraggingConnector(null);
        setTempLine(null);
    };

    const getConnectionCoordinates = useCallback((id, items, tanks) => {
        if (tanks[id]) {
            const tank = tanks[id];
            return { x: tank.x + 60, y: tank.y + 75 };
        }
        const item = items.find(d => d.id === id);
        if (item) {
            return { x: item.x + 30, y: item.y + 30 };
        }
        return null;
    }, []);

    const tankKeys = Object.keys(tanks);
    const defaultPipes = tankKeys.slice(0, -1).map((key, i) => {
        const from = tanks[key];
        const to = tanks[tankKeys[i + 1]];
        return {
            x1: from.x + 40, y1: from.y + 50,
            x2: to.x + 40, y2: to.y + 50
        };
    });

    return (
        <div style={{ fontFamily: "Poppins, sans-serif" }}>
            <h2 style={{ textAlign: "center", margin: "10px 0", color: "#003366" }}>
                IoT-Based Smart Water Balance Dashboard (React + D3)
            </h2>
            <div style={{ textAlign: "center", marginBottom: "10px" }}>
                <button onClick={() => setDarkMode(prev => !prev)} className="darkmode-btn">
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
            </div>
            <div
                className={`plant-dashboard-container ${darkMode ? "dark" : ""}`}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            >
                <div className="left-panel">
                    <h3 className="panel-title">Plant Icons</h3>
                    <svg width="100%" height="500">
                        {fixedImages.map((img, idx) => (
                            <g key={idx}>
                                <image
                                    href={img.src}
                                    x="40"
                                    y={30 + idx * 90}
                                    width="60"
                                    height="60"
                                    style={{ cursor: "grab" }}
                                    onMouseDown={() => startDrag(img.src)}
                                />
                                <text x="70" y={100 + idx * 90} textAnchor="middle" fontSize="12" fill={darkMode ? "#f0f0f0" : "#003366"}>
                                    {img.label}
                                </text>
                            </g>
                        ))}
                        {uploadedImages.map((src, idx) => (
                            <image
                                key={idx}
                                href={src}
                                x="40"
                                y={300 + idx * 90}
                                width="60"
                                height="60"
                                style={{ cursor: "grab" }}
                                onMouseDown={() => startDrag(src)}
                            />
                        ))}
                    </svg>
                    <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="upload-btn" />
                </div>
                <svg ref={svgRef} width="70%" height="500" viewBox="0 0 1000 400" className="main-canvas">
                    {defaultPipes.map((p, i) => (
                        <line key={`pipe-${i}`} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} className="pipe" />
                    ))}
                    {connections.map((c, i) => {
                        const fromCoords = getConnectionCoordinates(c.fromId, droppedItems, tanks);
                        const toCoords = getConnectionCoordinates(c.toId, droppedItems, tanks);
                        if (!fromCoords || !toCoords) return null;
                        return (
                            <line
                                key={`conn-${i}`}
                                x1={fromCoords.x}
                                y1={fromCoords.y}
                                x2={toCoords.x}
                                y2={toCoords.y}
                                className="flow-line"
                            />
                        );
                    })}
                    {tankKeys.map(key => (
                        <g key={key} id={`${key}-group`}>
                            <TankD3
                                id={key}
                                {...tanks[key]}
                                onConnectorStart={handleConnectorStart}
                                onConnectorEnd={handleConnectorEnd}
                            />
                        </g>
                    ))}
                    {droppedItems.map(item => (
                        <g
                            key={item.id}
                            id={`${item.id}-group`}
                            transform={`translate(${item.x},${item.y})`}
                        >
                            <image href={item.src} width="60" height="60" style={{ cursor: "pointer" }} />
                            <circle
                                cx={30}
                                cy={30}
                                className="connector-anchor"
                                onMouseDown={(e) => {
                                    e.stopPropagation();
                                    handleConnectorStart(item.id, item.x + 30, item.y + 30);
                                }}
                                onMouseUp={(e) => {
                                    e.stopPropagation();
                                    handleConnectorEnd(item.id, item.x + 30, item.y + 30);
                                }}
                            />
                        </g>
                    ))}
                    {tempLine && (
                        <line
                            x1={tempLine.x1}
                            y1={tempLine.y1}
                            x2={tempLine.x2}
                            y2={tempLine.y2}
                            stroke="#00cc00"
                            strokeWidth="3"
                            strokeDasharray="5,5"
                        />
                    )}
                    {draggingItem && (
                        <image
                            href={draggingItem.src}
                            x={draggingItem.x}
                            y={draggingItem.y}
                            width="60"
                            height="60"
                            opacity="0.7"
                            style={{ pointerEvents: "none" }}
                        />
                    )}
                </svg>
                <div className="right-panel">
                    <h3 className="panel-title">Live Tank Data</h3>
                    {Object.values(tanks).map((tank, idx) => {
                        let status = "Normal";
                        let statusColor = "green";
                        if (tank.level < 20) {
                            status = "Critical";
                            statusColor = "red";
                        } else if (tank.level < 50) {
                            status = "Low";
                            statusColor = "orange";
                        }
                        return (
                            <div key={idx} className="info-box">
                                <h4>{tank.label}</h4>
                                <p><strong>Level:</strong> {tank.level.toFixed(1)}%</p>
                                <p><strong>Flow:</strong> {tank.flow.toFixed(0)} L/min</p>
                                <p><strong>Status:</strong>{" "}
                                    <span style={{ color: statusColor, fontWeight: "600" }}>{status}</span>
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
