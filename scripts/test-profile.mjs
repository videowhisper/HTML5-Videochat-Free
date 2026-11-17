import {readFileSync,existsSync} from 'node:fs';import assert from 'node:assert/strict';
const source=readFileSync(new URL('../src/services/freeProfile.js',import.meta.url),'utf8');const {FREE_PROFILE,freeConfig,acquireFreeMedia}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
assert.deepEqual(FREE_PROFILE,{width:640,height:360,framerate:15,videoBitrate:750,audioBitrate:32});
const config=freeConfig({bitrate:10000,audioBitrate:320,maxFrameRate:120,resolutionHeight:2160,nonce:'kept',serverURL:'/host'});assert.equal(config.bitrate,750);assert.equal(config.audioBitrate,32);assert.equal(config.nonce,'kept');assert.equal(config.serverURL,'/host');
let attempts=[];const stream={};assert.equal(await acquireFreeMedia({async getUserMedia(c){attempts.push(c);if(attempts.length===1)throw Object.assign(new Error(),{name:'OverconstrainedError'});return stream;}},{video:{width:{max:640},height:{max:360}},audio:true}),stream);assert.equal(attempts.length,2);assert.deepEqual(attempts[1].video.width,{ideal:640});
let denied=0;await assert.rejects(acquireFreeMedia({async getUserMedia(){denied++;throw Object.assign(new Error('Denied'),{name:'NotAllowedError'})}},{video:true}),/Denied/);assert.equal(denied,1);
for(const file of ['components/Recorder.jsx','components/Presentation.jsx','containers/CollaborationScreen.jsx'])assert(!existsSync(new URL('../src/'+file,import.meta.url)));
assert(!readFileSync(new URL('../src/containers/App.js',import.meta.url),'utf8').includes('https://\' + server + \'.com/l.php'));
console.log('Free profile: fixed limits, host auth preservation, constraint fallback, denied-permission single attempt and source separation passed.');
