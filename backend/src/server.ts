import {serveHTTP} from "./utils/ssl";
import {createApp} from "./app";
import path from "path";

const publicDir = path.join(__dirname, '..', 'public');
const app = createApp(publicDir);

serveHTTP(app, 80, '127.0.0.1');