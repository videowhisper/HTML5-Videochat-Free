// SPDX-License-Identifier: GPL-3.0-or-later
export const FREE_PROFILE = Object.freeze({width:640,height:360,framerate:15,videoBitrate:750,audioBitrate:32});
export function freeConfig(config = {}) {
 return {...config,bitrate:750,videoBitrate:750,audioBitrate:32,resolutionHeight:360,maxResolutionHeight:360,maxBitrate:750,frameRate:15,maxFrameRate:15,recorderDisable:true,collaboration:0};
}

export async function acquireFreeMedia(devices, constraints) {
 try { return await devices.getUserMedia(constraints); } catch (error) {
  if(error.name!=='OverconstrainedError' || !constraints.video) throw error;
  const video={...constraints.video,width:{ideal:640},height:{ideal:360},frameRate:{ideal:15}};
  return devices.getUserMedia({...constraints,video});
 }
}
