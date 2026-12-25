import{S as e,T as t,_,a as E,d,f as a,g,h,i,n,o,s,t as p,u,v,w,x,y}from"./ink-CqGPKGKv.js";import{_ as b,a as l,c,f,g as S,i as C,m,o as T,r,s as D,t as O,u as k,v as ee}from"./shapes-D5eJKItz.js";var A=[[2.1,.13,.5,.3],[1.75,.2,2.4,-.5],[2.5,.08,4.1,.9],[2.25,.16,5.3,-1.1],[1.9,.07,1.4,1.2]],j=[{s:0,at:[0,0,6.6],look:[0,0,0]},{s:1,at:[0,.5,8.4],look:[0,.35,0]},{s:1.45,at:[0,1.1,3.4],look:[0,.3,-3],isFlyby:!0},{s:2,at:[2.3,.2,6.2],look:[0,0,0]},{s:2.42,at:[0,0,.6],look:[0,0,-4],isFlyby:!0},{s:2.62,at:[-1.2,.6,-3],look:[0,-.4,1],isFlyby:!0},{s:3,at:[-4.3,1.75,-6],look:[.3,-.35,0]},{s:4,at:[1.6,.1,-6.9],look:[0,.15,0]},{s:5,at:[.6,.6,-8.4],look:[0,.2,0]},{s:5.5,at:[-2.4,.9,-4],look:[0,-.2,0],isFlyby:!0},{s:6,at:[-1.6,1,-6.2],look:[0,-.45,0]},{s:7,at:[0,5.6,-6.4],look:[0,-.2,0]}].map(e=>({...e,at:new t(...e.at),look:new t(...e.look)})),M=[...document.querySelectorAll(`#trail a`)],N=document.getElementById(`flood`);(async function(){let P=await u(h),F=s(),I=o(document.getElementById(`ink`),F),{camera:L,uniforms:R}=I,z=[d(F,P,{deep:.16}),D(F),c(F),r(F),k(F),l(F),C(F),T(F)],B=function(t){let E={value:1},d=new e({uniforms:{uTime:t.uTime,uWobble:E},vertexShader:`
      uniform float uTime, uWobble; varying vec3 vBent, vView;
      float lift(vec3 p) {
        return (sin(p.x * 2.6 + uTime * .9) * sin(p.y * 2.2 - uTime * .7) * .13
          + sin(p.z * 3.4 + uTime * 1.1 + p.x * 2.) * .07 + sin(p.y * 6. + uTime * 1.6 + p.z * 3.) * .02) * uWobble;
      }
      void main() {
        vec3 n = normalize(position);
        vec3 t = normalize(cross(n, abs(n.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.)));
        vec3 b = cross(n, t);
        vec3 p = n * (1. + lift(n));
        vec3 q = normalize(n + t * .02), r = normalize(n + b * .02);
        vec3 bent = normalize(cross(q * (1. + lift(q)) - p, r * (1. + lift(r)) - p));
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        vBent = normalMatrix * bent * sign(dot(bent, n));
        vView = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vBent, vView;
      float panel(vec3 r, vec2 at, vec2 size, float soft) {
        vec2 d = abs(r.xy / max(r.z + 1.25, .05) - at) - size;
        return smoothstep(soft, -soft, max(d.x, d.y));
      }
      void main() {
        vec3 n = normalize(vBent), v = normalize(vView), r = reflect(-v, n);
        float light = panel(r, vec2(-.42, .46), vec2(.17, .26), .05) * .95;
        light += panel(r, vec2(.62, .12), vec2(.045, .5), .04) * .6;
        light += panel(r, vec2(0., -.95), vec2(.6, .1), .16) * .22;
        float rim = pow(1. - max(dot(n, v), 0.), 4.);
        gl_FragColor = vec4(vec3(.028, .034, .042) + light * vec3(.97, .98, 1.) + rim * vec3(.5, .51, .5), 1.);
      }`}),a=new g,h=new v(new _(1,48),d);a.add(h);let i=new _(1,12),n=A.map(([e,t,_,E])=>{let g=new v(i,d);return a.add(g),{mesh:g,orbit:e,size:t,phase:_,height:E}});return{group:a,update(e,t){a.visible=t>.001,E.value=1+(1-t)*3.5,h.scale.setScalar(1.25*t);for(let{mesh:_,orbit:E,size:d,phase:a,height:g}of n){let h=a+e*.25,i=E+(1-t)*4;_.position.set(Math.cos(h)*i,g+Math.sin(e*.8+a)*.12,Math.sin(h)*i*.6),_.scale.setScalar(d*t)}}}}(R);I.scene.add(B.group);let V=f(I,m),H=new w,U=I.raw(n),W=I.raw(p),G=new t,K=new t,q=new t,J=b(),Y=m.map((e,t)=>S(t)),X=new t(0,1,0),te=e=>{let t=E(1.3/L.aspect,1,2.3),_=0;for(;_<j.length-2&&J>j[_+1].s;)_++;let d=j[_],g=j[_+1],h=a(d.s,g.s,J);K.copy(d.at).multiplyScalar(d.isFlyby?1:t),q.copy(g.at).multiplyScalar(g.isFlyby?1:t),L.position.lerpVectors(K,q,h),G.lerpVectors(d.look,g.look,h);let n=Math.round(J),o=Y[n]*.22*(1-a(.05,.5,Math.abs(J-n)));L.position.sub(G).applyAxisAngle(X,n%2?o:-o).add(G),i||(L.position.x+=Math.sin(e*.3)*.18+E(I.mouse.x,-1,1)*.22*(J>2.5?-1:1),L.position.y+=Math.sin(e*.23)*.1),L.lookAt(G);let s=a(.4,1,J),p=L.aspect>1,u=innerWidth,v=innerHeight,w=.23-.06*s,x=m[n].querySelector(`.words`);x&&(R.uClearAt.value+=(1.02-2*x.offsetTop/v-R.uClearAt.value)*.1),R.uClear.value=s,H.set(p?w:0,p?0:.17*s),L.setViewOffset(u,v,-u*H.x,v*H.y,u,v)};I.run(e=>{let t=b();J=i?Math.round(t):J+(t-J)*Math.min(1,e*6),Y.forEach((t,_)=>{Y[_]=i?Math.round(S(_)):t+(S(_)-t)*Math.min(1,e*6)});let _=R.uTime.value,d=Math.min(z.length-2,Math.floor(J));I.setPair(z[d],z[d+1]),R.uP.value=d?J-d:E((J-.5)*2),R.uShow.value=a(.02,.1,J),R.uBoard.value=a(2.75,2.95,J)*(1-a(3.05,3.3,J)),R.uSwim.value=a(4.6,5,J)*(1-a(5.1,5.5,J)),R.uHaze.value=.09-.06*a(.5,.9,J)*(1-a(1.2,1.6,J))-.06*a(4.4,4.8,J)*(1-a(5.3,5.7,J));let g=Math.max(1-a(.3,.8,Math.abs(J-3)),1-a(.3,.8,Math.abs(J-6)));I.calmWater(g),B.update(_,1-a(.02,.3,J));let h=a(4.3,4.65,J)*(1-a(5.35,5.7,J));R.uInk.value.lerpColors(W,U,h),N.style.clipPath=`circle(${h*78}vmax at 50% 48%)`,document.documentElement.classList.toggle(`dark`,h>.5),ee(J,Y);let n=Math.round(J);M.forEach((e,t)=>e.setAttribute(`aria-current`,t+1===n)),document.documentElement.classList.toggle(`begun`,J>.5),te(_),V(J,Y,_,H)});let Z=(e,t)=>R.uWaveAt.value.set(e,t,R.uTime.value),Q=new x,ne=new y(new t(0,1,0),-O),$=new t;addEventListener(`pointerdown`,e=>{Math.abs(J-3)>.2||e.target.closest(`a, button`)||(I.mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),Q.setFromCamera(I.mouse,L),Q.ray.intersectPlane(ne,$)&&Z($.x,$.z))}),document.getElementById(`strike`).addEventListener(`click`,()=>Z(1,-.5))})().catch(e=>{console.error(e),document.documentElement.classList.add(`flat`)});