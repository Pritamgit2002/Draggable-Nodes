"use client";
import React from "react";
import {
  Background,
  BackgroundVariant,
  Connection,
  Controls,
  Edge,
  EdgeChange,
  Handle,
  MiniMap,
  Node,
  NodeChange,
  Position,
  ReactFlow,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { FaRegQuestionCircle, FaSignOutAlt } from "react-icons/fa";
import FlowDialog from "./flow-dialog";

// Custom Node Component with Input and Output Handles
function CustomNode({ data }: { data: { label: string } }) {
  return (
    <div
      style={{
        backgroundColor: data.label.includes("Node 1")
          ? "blue"
          : data.label.includes("Node 2")
          ? "red"
          : "green",
        color: "white",
        padding: "10px",
        borderRadius: "5px",
        fontSize: "12px",
        fontWeight: "bold",
        minWidth: "100px",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Input Handle (on the left/top) */}
      <Handle
        type="target"
        position={Position.Top}
        style={{ background: "#444" }}
      />

      <div>{data.label}</div>

      {/* Output Handle (on the right/bottom) */}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: "#000" }}
      />
    </div>
  );
}

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes: Node[] = [
  {
    id: "n1",
    type: "custom",
    position: { x: 0, y: 0 },
    data: { label: "Node 1" },
  },
  {
    id: "n2",
    type: "custom",
    position: { x: 0, y: 100 },
    data: { label: "Node 2" },
  },
];
const initialEdges: Edge[] = [
  {
    id: "n1-n2",
    source: "n1",
    target: "n2",
    sourceHandle: undefined,
    targetHandle: undefined,
  },
];

export default function FlowDiagram() {
  const { data: session } = useSession();
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [backgroundVariant, setBackgroundVariant] = useState<
    BackgroundVariant | undefined
  >(BackgroundVariant.Dots);
  const [showMiniMap, setShowMiniMap] = useState<boolean>(true);

  const handleOpenDialog = () => {
    if (!isDialogOpen) {
      setIsDialogOpen(true);
    }
  };

  const handleCloseDialog = () => {
    if (isDialogOpen) {
      setIsDialogOpen(false);
    }
  };

  const handleAddNode = () => {
    const newNodeToAdd: Node = {
      id: `n${nodes.length + 1}`,
      type: "custom",
      position: {
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
      },
      data: { label: `Node ${nodes.length + 1}` },
    };
    setNodes((nodesSnapshot) => [...nodesSnapshot, newNodeToAdd]);
  };

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );
  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    []
  );

  return (
    <div className="relative">
      <div
        className={`w-full h-screen ${
          isDialogOpen
            ? "blur-sm opacity-50 bg-black/50 pointer-events-none"
            : ""
        }`}
      >
        <div className="absolute top-4 right-4 z-20 flex gap-3">
          <button
            className="rounded-md bg-gray-600 text-white px-4 py-2 hover:bg-gray-700 transition-all duration-300 cursor-pointer font-medium shadow-lg flex items-center gap-2"
            onClick={handleOpenDialog}
          >
            <FaRegQuestionCircle className="w-4 h-4" />
          </button>
          <button
            className="rounded-md bg-blue-500 text-white px-4 py-2 hover:bg-blue-600 transition-all duration-300 cursor-pointer font-medium shadow-lg"
            onClick={handleAddNode}
          >
            Add Node
          </button>
          <button
            className="rounded-md bg-red-400 hover:bg-red-500 text-white px-4 py-2 transition-all duration-300 cursor-pointer font-medium shadow-lg flex items-center gap-2"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <FaSignOutAlt className="w-4 h-4" />
            Logout
          </button>
        </div>
        {session?.user && (
          <div className="absolute top-4 left-4 z-20 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="text-sm text-white dark:text-gray-300 flex items-center gap-2 ">
              Welcome,{" "}
              <span className="font-semibold">
                {session.user.name || session.user.email}
              </span>
              {session.user.image && (
                <Image
                  src={session.user.image}
                  alt="User"
                  width={20}
                  height={20}
                  className="rounded-full w-6 h-6 border-2 border-gray-200"
                />
              )}
            </div>
          </div>
        )}
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Controls />
          {showMiniMap && <MiniMap />}
          {backgroundVariant && (
            <Background variant={backgroundVariant} gap={16} size={1} />
          )}
        </ReactFlow>
      </div>
      <FlowDialog
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        backgroundVariant={backgroundVariant}
        onBackgroundVariantChange={setBackgroundVariant}
        showMiniMap={showMiniMap}
        onShowMiniMapChange={setShowMiniMap}
      />
    </div>
  );
}
