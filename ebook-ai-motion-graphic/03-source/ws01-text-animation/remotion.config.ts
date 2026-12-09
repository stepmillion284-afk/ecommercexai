import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// ใช้ H.264 + yuv420p เพื่อให้เปิดได้ทุกแอป (LINE, Facebook, iPhone)
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
