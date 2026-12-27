import { useCallback, useEffect, useRef, useState } from "react";
import { useReactFlow, type NodeMouseHandler, type OnConnectEnd } from "@xyflow/react";
import { useIsMobile } from "@/hooks/useBreakpoint";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { computeAutoLayout } from "@/lib/autoLayout";
import { trackNodeAdded, withBranchVia } from "@/lib/analytics/funnel";
import { optionData, type NodeOption } from "@/components/nodes/nodeOptions";
import type { ConnectMenuState } from "./ConnectMenu";
import { ACTION_STRIP } from "@/components/organisms/NodeInspector/nodeInspectorConfig";
import type { ForgeNodeType, ForgeNode, ActionType } from "@/types";
import { useShallow } from "zustand/react/shallow";

/** Rough footprint of a freshly created node, before React Flow measures it. */
const NEW_NODE_SIZE = { width: 220, height: 120 };

export function useCanvasInteractions() {
  const { screenToFlowPosition, fitView, setCenter, getZoom, getNode, getEdge } = useReactFlow();
  const isMobile = useIsMobile();
  const {
    setSelectedNodeId,
    setSelectedEdgeId,
    setContextMenu,
    setSearchOpen,
    setPickingJumpFor,
    setMobileInspectorOpen,
  } = useEditorStore(
    useShallow((s) => ({
      setSelectedNodeId: s.setSelectedNodeId,
      setSelectedEdgeId: s.setSelectedEdgeId,
      setContextMenu: s.setContextMenu,
      setSearchOpen: s.setSearchOpen,
      setPickingJumpFor: s.setPickingJumpFor,
      setMobileInspectorOpen: s.setMobileInspectorOpen,
    })),
  );
  const {
    nodes,
    addNode,
    addConnectedNode,
    duplicateNode,
    removeNodes,
    copySelected,
    pasteSelected,
    setJumpTarget,
    undo,
    redo,
    saveSnapshot,
    setNodePositions,
  } = useGraphStore(
    useShallow((s) => ({
      nodes: s.nodes,
      addNode: s.addNode,
      addConnectedNode: s.addConnectedNode,
      duplicateNode: s.duplicateNode,
      removeNodes: s.removeNodes,
      copySelected: s.copySelected,
      pasteSelected: s.pasteSelected,
      setJumpTarget: s.setJumpTarget,
      undo: s.undo,
      redo: s.redo,
      saveSnapshot: s.saveSnapshot,
      setNodePositions: s.setNodePositions,
    })),
  );
  const [connectMenu, setConnectMenu] = useState<ConnectMenuState | null>(null);

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<{ nodeId: string; time: number } | null>(null);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const placeNode = useCallback((nodeType: ForgeNodeType, position: { x: number; y: number }, actionType?: ActionType) => {
    const previousNodeCount = useGraphStore.getState().nodes.length;
    const id = addNode(
      nodeType,
      position,
      nodeType === "action" && actionType ? { actionType, label: `New ${ACTION_STRIP[actionType].label}` } : undefined,
    );
    setSelectedNodeId(id);
    trackNodeAdded({
      nodeType,
      previousNodeCount,
      projectId: useEditorStore.getState().currentProjectId,
    });
  }, [addNode, setSelectedNodeId]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const nodeType = e.dataTransfer.getData("application/forge-node-type") as ForgeNodeType;
    if (!nodeType) return;
    const actionType = (e.dataTransfer.getData("application/forge-action-type") || undefined) as ActionType | undefined;
    placeNode(nodeType, screenToFlowPosition({ x: e.clientX, y: e.clientY }), actionType);
  }, [screenToFlowPosition, placeNode]);

  /*
   * Sidebar "+" button: drop the node at the centre of the visible canvas,
   * stepping down past any node already there so repeated clicks stack into
   * a readable column instead of on top of each other.
   */
  const pendingNodeAdd = useEditorStore((s) => s.pendingNodeAdd);
  useEffect(() => {
    if (!pendingNodeAdd) return;
    useEditorStore.getState().setPendingNodeAdd(null);
    const rect = reactFlowWrapper.current?.getBoundingClientRect();
    if (!rect) return;
    const center = screenToFlowPosition({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    const position = { x: center.x - NEW_NODE_SIZE.width / 2, y: center.y - NEW_NODE_SIZE.height / 2 };
    const existing = useGraphStore.getState().nodes;
    const overlaps = (n: ForgeNode) => {
      const w = n.measured?.width ?? NEW_NODE_SIZE.width;
      const h = n.measured?.height ?? NEW_NODE_SIZE.height;
      return position.x < n.position.x + w && position.x + NEW_NODE_SIZE.width > n.position.x
        && position.y < n.position.y + h && position.y + NEW_NODE_SIZE.height > n.position.y;
    };
    for (let i = 0; i < 50; i++) {
      const hit = existing.find(overlaps);
      if (!hit) break;
      position.y = hit.position.y + (hit.measured?.height ?? NEW_NODE_SIZE.height) + 24;
    }
    placeNode(pendingNodeAdd.type, position, pendingNodeAdd.actionType);
  }, [pendingNodeAdd, screenToFlowPosition, placeNode]);

  /* A request from outside the canvas (the validation bar) to show a node. */
  const focusNodeId = useEditorStore((s) => s.focusNodeId);
  useEffect(() => {
    if (!focusNodeId) return;
    useEditorStore.getState().setFocusNodeId(null);
    const node = useGraphStore.getState().nodes.find((n) => n.id === focusNodeId);
    if (!node) return;
    // Hidden by the chapter filter: show everything rather than centre on nothing.
    if (getNode(node.id)?.hidden) useEditorStore.getState().setChapterFilter(null);
    setSelectedNodeId(node.id);
    const w = node.measured?.width ?? NEW_NODE_SIZE.width;
    const h = node.measured?.height ?? NEW_NODE_SIZE.height;
    setCenter(node.position.x + w / 2, node.position.y + h / 2, { zoom: Math.max(getZoom(), 1), duration: 400 });
  }, [focusNodeId, setCenter, getZoom, getNode, setSelectedNodeId]);

  /*
   * The inspector follows `selectedNodeId`; Delete and Copy follow React
   * Flow's `selected` flags. When a node is picked outside the canvas (a new
   * node, search, the quest map, the validation bar), select it on the canvas
   * too, so every action works on the node the inspector shows. A node that's
   * already selected is left alone, which keeps a shift-click multi-selection.
   */
  const selectedNodeId = useEditorStore((s) => s.selectedNodeId);
  useEffect(() => {
    if (!selectedNodeId) return;
    const node = useGraphStore.getState().nodes.find((n) => n.id === selectedNodeId);
    if (node && !node.selected) useGraphStore.getState().selectOnlyNode(selectedNodeId);
  }, [selectedNodeId]);

  const onNodeClick = useCallback<NodeMouseHandler>((_, node) => {
    const { pickingJumpFor: picking } = useEditorStore.getState();
    if (picking) {
      if (node.id !== picking) setJumpTarget(picking, node.id);
      setPickingJumpFor(null);
      return;
    }
    setSelectedNodeId(node.id);
    setSelectedEdgeId(null);
    setContextMenu(null);
    if (isMobile) {
      const now = Date.now();
      const last = lastTapRef.current;
      if (last && last.nodeId === node.id && now - last.time < 350) {
        setMobileInspectorOpen(true);
        lastTapRef.current = null;
      } else {
        lastTapRef.current = { nodeId: node.id, time: now };
      }
    }
  }, [isMobile, setSelectedNodeId, setSelectedEdgeId, setContextMenu, setJumpTarget, setPickingJumpFor, setMobileInspectorOpen]);

  const onPaneClick = useCallback(() => {
    if (useEditorStore.getState().pickingJumpFor) { setPickingJumpFor(null); return; }
    // An edge stays selected (and in the inspector) until something else is: clicking
    // it again no longer toggles it off.
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setContextMenu(null);
  }, [setSelectedNodeId, setSelectedEdgeId, setContextMenu, setPickingJumpFor]);

  const onNodeContextMenu = useCallback<NodeMouseHandler>((e, node) => {
    e.preventDefault();
    setSelectedNodeId(node.id);
    setContextMenu({ x: e.clientX, y: e.clientY, nodeId: node.id });
  }, [setSelectedNodeId, setContextMenu]);

  const isValidConnection = useCallback((connection: { target: string | null }) => {
    const target = nodes.find((n) => n.id === connection.target) as ForgeNode | undefined;
    return target?.type !== "start";
  }, [nodes]);

  /*
   * A connection dropped on empty canvas opens a menu there to pick the node
   * it leads to (1.8-10). Dropped on a handle, or on a node, it's an ordinary
   * connection attempt, and React Flow handles it.
   */
  const onConnectEnd = useCallback<OnConnectEnd>((event, state) => {
    if (state.isValid || state.toNode || !state.fromNode || !state.fromHandle) return;
    if (useEditorStore.getState().pickingJumpFor) return;
    const point = "changedTouches" in event ? event.changedTouches[0] : event;
    if (!point) return;
    if (document.elementFromPoint(point.clientX, point.clientY)?.closest(".react-flow__node")) return;
    setConnectMenu({ x: point.clientX, y: point.clientY, fromNodeId: state.fromNode.id, handle: state.fromHandle.type });
  }, []);

  const closeConnectMenu = useCallback(() => setConnectMenu(null), []);

  const onConnectPick = useCallback((option: NodeOption) => {
    if (!connectMenu) return;
    setConnectMenu(null);
    const drop = screenToFlowPosition({ x: connectMenu.x, y: connectMenu.y });
    // The new node's input (top) or output (bottom) lands where the line was dropped.
    const position = {
      x: drop.x - NEW_NODE_SIZE.width / 2,
      y: connectMenu.handle === "source" ? drop.y : drop.y - NEW_NODE_SIZE.height,
    };
    const previousNodeCount = useGraphStore.getState().nodes.length;
    const id = withBranchVia("connect_menu", () => addConnectedNode(
      { nodeId: connectMenu.fromNodeId, handle: connectMenu.handle },
      option.nodeType,
      position,
      optionData(option),
    ));
    setSelectedNodeId(id);
    trackNodeAdded({
      nodeType: option.nodeType,
      previousNodeCount,
      projectId: useEditorStore.getState().currentProjectId,
    });
  }, [connectMenu, screenToFlowPosition, addConnectedNode, setSelectedNodeId]);

  const onNodeDragStart = useCallback(() => { saveSnapshot(); }, [saveSnapshot]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
    const ctrl = e.ctrlKey || e.metaKey;

    // With Shift held, e.key is "Z" on Windows and Linux but stays "z" with Cmd on a Mac.
    const key = e.key.toLowerCase();
    if (ctrl && (key === "y" || (e.shiftKey && key === "z"))) { e.preventDefault(); redo(); return; }
    if (ctrl && key === "z") { e.preventDefault(); undo(); return; }
    if (ctrl && key === "d") {
      e.preventDefault();
      const { selectedNodeId } = useEditorStore.getState();
      if (selectedNodeId) duplicateNode(selectedNodeId);
      return;
    }
    if (ctrl && key === "c") {
      // Never what the chapter filter hides: it may still be selected from before.
      const selectedIds = useGraphStore.getState().nodes.filter((n) => n.selected && !getNode(n.id)?.hidden).map((n) => n.id);
      if (selectedIds.length > 0) copySelected(selectedIds);
      return;
    }
    if (ctrl && key === "v") {
      e.preventDefault();
      const newIds = pasteSelected();
      setSelectedNodeId(newIds.length === 1 ? newIds[0] : null);
      return;
    }
    if (ctrl && key === "f") { e.preventDefault(); setSearchOpen(true); return; }
    if (ctrl && key === "l") {
      e.preventDefault();
      const positions = computeAutoLayout(useGraphStore.getState().nodes, useGraphStore.getState().edges);
      setNodePositions(positions);
      setTimeout(() => fitView({ padding: 0.2, duration: 400 }), 50);
      return;
    }
    if (e.key === "Escape") {
      setPickingJumpFor(null); setSelectedNodeId(null); setSelectedEdgeId(null); setContextMenu(null);
      useGraphStore.getState().selectOnlyNode(null);
      return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      const { nodes: currentNodes, edges: currentEdges } = useGraphStore.getState();
      const selectedNodeIds = currentNodes.filter((n) => n.selected && !getNode(n.id)?.hidden).map((n) => n.id);
      const selectedEdgeIds = currentEdges.filter((ed) => ed.selected && !getEdge(ed.id)?.hidden).map((ed) => ed.id);
      if (selectedNodeIds.length > 0 || selectedEdgeIds.length > 0) {
        removeNodes(selectedNodeIds, selectedEdgeIds);
        setSelectedNodeId(null);
        setSelectedEdgeId(null);
      }
    }
  }, [undo, redo, duplicateNode, copySelected, pasteSelected, removeNodes, setSelectedNodeId, setSelectedEdgeId, setContextMenu, setSearchOpen, setNodePositions, setPickingJumpFor, fitView, getNode, getEdge]);

  return {
    reactFlowWrapper, isMobile,
    onDragOver, onDrop, onNodeClick, onPaneClick, onNodeContextMenu,
    isValidConnection, onNodeDragStart, onKeyDown,
    connectMenu, onConnectEnd, onConnectPick, closeConnectMenu,
  };
}
