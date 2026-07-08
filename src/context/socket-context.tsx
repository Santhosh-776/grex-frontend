"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useAuth } from "@/hooks/use-auth";
import { useQueryClient } from "@tanstack/react-query";
import { mapNotificationFromBackend } from "@/services/api/notifications";

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  joinTeam: (teamId: string) => void;
  leaveTeam: (teamId: string) => void;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: false,
  joinTeam: () => {},
  leaveTeam: () => {},
});

export const useSocket = () => useContext(SocketContext);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!user) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
      }
      return;
    }

    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";
    const socketSession = io(socketUrl, {
      transports: ["websocket", "polling"],
      withCredentials: true,
      autoConnect: true,
    });

    socketSession.on("connect", () => {
      setIsConnected(true);
      console.log("WebSocket connected to backend");
    });

    socketSession.on("disconnect", () => {
      setIsConnected(false);
      console.log("WebSocket disconnected from backend");
    });

    socketSession.on("notification:new", (newNotification) => {
      console.log("New notification received:", newNotification);
      const mappedNotification = mapNotificationFromBackend(newNotification);
      queryClient.setQueryData<any[]>(["notifications"], (old) => {
        if (!old) return [mappedNotification];
        if (old.some(n => n.id === mappedNotification.id)) return old;
        return [mappedNotification, ...old];
      });
    });

    setSocket(socketSession);

    return () => {
      socketSession.off("notification:new");
      socketSession.disconnect();
    };
  }, [user]);

  const joinTeam = (teamId: string) => {
    if (socket) {
      socket.emit("room:join", { teamId });
      console.log(`Joined team room: ${teamId}`);
    }
  };

  const leaveTeam = (teamId: string) => {
    if (socket) {
      socket.emit("room:leave", { teamId });
      console.log(`Left team room: ${teamId}`);
    }
  };

  return (
    <SocketContext.Provider value={{ socket, isConnected, joinTeam, leaveTeam }}>
      {children}
    </SocketContext.Provider>
  );
}
