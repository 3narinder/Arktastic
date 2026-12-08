import React from "react";
import socketio from "socket.io-client";
import { BACK_URI } from "../config/keys";

export const socket = socketio.connect(`${BACK_URI}`);
export const SocketContext = React.createContext();
