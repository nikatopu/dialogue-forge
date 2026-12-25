"use client";

import {
  ReactFlow, ReactFlowProvider, Background, Controls, MiniMap, BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { BookOpen, SkipForward, X } from "lucide-react";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { nodeTypes } from "@/components/nodes";
import { edgeTypes } from "@/components/edges";
import { ContextMenu } from "@/components/organisms/ContextMenu";
import { SearchOverlay } from "@/components/organisms/SearchOverlay";
import cn from "classnames";
import { NO_CHAPTER } from "@/lib/chapters";
import { useCanvasInteractions } from "./useCanvasInteractions";
import { useChapterView } from "./useChapterView";
import { EmptyCanvasState } from "./EmptyCanvasState";
import { CanvasTools } from "./CanvasTools";
import { ConnectMenu } from "./ConnectMenu";
import style from "./GraphCanvas.module.scss";
import { useShallow } from "zustand/react/shallow";

export function GraphCanvas() {
  return (
    <ReactFlowProvider>
      <FlowEditor />
      <ContextMenu />
    </ReactFlowProvider>
  );
}

export { SearchOverlay };

function FlowEditor() {
  const {
    pickingJumpFor,
    mode,
    setChapterFilter,
  } = useEditorStore(
    useShallow((s) => ({
      pickingJumpFor: s.pickingJumpFor,
      mode: s.mode,
      setChapterFilter: s.setChapterFilter,
    })),
  );
  const {
    nodes,
    edges,
    chapters,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useGraphStore(
    useShallow((s) => ({
      nodes: s.nodes,
      edges: s.edges,
      chapters: s.chapters,
      onNodesChange: s.onNodesChange,
      onEdgesChange: s.onEdgesChange,
      onConnect: s.onConnect,
    })),
  );
  const { filter, shownNodes, shownEdges, visibleCount } = useChapterView(nodes, edges, chapters);
  const filterIndex = filter ? chapters.findIndex((c) => c.id === filter) : -1;
  const filterLabel = filter === NO_CHAPTER
    ? "No chapter"
    : filterIndex >= 0 ? `${filterIndex + 1}. ${chapters[filterIndex].name || "Untitled chapter"}` : "";
  const {
    reactFlowWrapper, isMobile, onDragOver, onDrop, onNodeClick, onPaneClick,
    onNodeContextMenu, isValidConnection, onNodeDragStart, onKeyDown,
    connectMenu, onConnectEnd, onConnectPick, closeConnectMenu,
  } = useCanvasInteractions();

  return (
    <div
      ref={reactFlowWrapper}
      className={cn(style.wrapper, pickingJumpFor && style.picking)}
      onKeyDown={onKeyDown}
      // Drop handling lives on the wrapper, not <ReactFlow>, so drops that
      // land on overlays above the canvas (the empty state, search) still
      // bubble up here and add the node.
      onDrop={onDrop}
      onDragOver={onDragOver}
      tabIndex={-1}
    >
      <ReactFlow
        nodes={shownNodes}
        edges={shownEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onConnectEnd={onConnectEnd}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodeContextMenu={onNodeContextMenu}
        onNodeDragStart={onNodeDragStart}
        isValidConnection={isValidConnection}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        // Capped at 100% so the first node dropped onto an empty canvas isn't
        // blown up to fill the screen when React Flow fits to it.
        fitViewOptions={{ padding: 0.3, maxZoom: 1 }}
        deleteKeyCode={null}
        multiSelectionKeyCode="Shift"
        selectionKeyCode="Shift"
        panActivationKeyCode="Space"
        zoomOnPinch={true}
        panOnDrag={isMobile ? [1, 2] : true}
        selectionOnDrag={!isMobile}
        preventScrolling={true}
        defaultEdgeOptions={{ type: "dialogue", animated: false }}
        connectionLineStyle={{ stroke: "oklch(0.585 0.233 260)", strokeWidth: 1.5, strokeDasharray: "5 5" }}
        className={style.flow}
        colorMode={mode}
        proOptions={{ hideAttribution: false }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.2} color="var(--canvas-dot)" />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(n) =>
            n.type === "character" ? "oklch(0.585 0.233 260)"
              : n.type === "start" ? "var(--accent-teal)"
              : "var(--accent-green)"
          }
          maskColor="var(--minimap-mask)"
          pannable zoomable ariaLabel="Minimap"
        />
        {!isMobile && <CanvasTools />}
      </ReactFlow>

      {pickingJumpFor && (
        <div className={style.pickBanner}>
          <SkipForward size={14} className={style.pickBannerIcon} />
          Click a node to set as jump target — or press
          <kbd className={style.kbd}>Esc</kbd> to cancel
        </div>
      )}

      {filter && !pickingJumpFor && (
        <div className={style.chapterBanner} role="status">
          <BookOpen size={13} className={style.chapterBannerIcon} />
          <span className={style.chapterBannerText}>
            Showing <strong>{filterLabel}</strong>
            <span className={style.chapterBannerCount}>
              {visibleCount} of {nodes.length} nodes
            </span>
          </span>
          <button type="button" className={style.chapterBannerBtn} onClick={() => setChapterFilter(null)}>
            <X size={11} /> Show all
          </button>
        </div>
      )}

      <SearchOverlay />

      {connectMenu && <ConnectMenu state={connectMenu} onPick={onConnectPick} onClose={closeConnectMenu} />}

      {nodes.length === 0 && <EmptyCanvasState />}
    </div>
  );
}
