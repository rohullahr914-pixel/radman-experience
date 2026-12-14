import { useEffect } from "react";
import { useScene } from "../context/SceneContext";
import { profile } from "../radman-data";
const rooms = new Set(["gallery", "studio", "about", "contact"]);
export function getInitialRoomFromUrl() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
  return rooms.has(path) ? path : null;
}
// Keep room URLs synchronized with the original scene navigation.
export function useDocumentMeta() {
  const { currentRoom } = useScene();
  useEffect(() => {
    document.title = `${currentRoom ? currentRoom[0].toUpperCase() + currentRoom.slice(1) : profile.name} — RADMAN · Portfolio`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", profile.bio);
    const path = currentRoom ? `/${currentRoom}` : `/`;
    if (window.location.pathname !== path) window.history.replaceState({}, "", path);
  }, [currentRoom]);
}
