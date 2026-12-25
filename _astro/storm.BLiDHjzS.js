import{C as e,Ft as t,In as n,On as r,Pt as i,S as a,Y as o,_ as s,at as c,bt as l,et as u,ir as d,it as f,r as p,xt as m}from"./squall.CLcdvdyS.js";import{n as h,t as g}from"./city.DDk2f_m2.js";var _=e=>{let t=Math.sin(e*91.7+3.1)*43758.5;return t-Math.floor(t)};function v(v,y,b){let x=new u,S={value:0},C={value:0};v.add(x);let w=(e,t)=>(e.frustumCulled=!1,e.renderOrder=t,x.add(e),e),T=(e,t)=>new f(new Float32Array(e*4).map((e,n)=>_(n+t)),4),E=new c;E.setAttribute(`position`,new o([-1,0,0,0,0,.6,1,0,0,-1,0,0,1,0,0,0,0,-.6],3)),E.setAttribute(`seed`,T(230,1)),E.instanceCount=230,w(new l(E,new n({uniforms:{...s,uAt:S},transparent:!0,side:2,vertexShader:`attribute vec4 seed; uniform float uTime, uWind, uBlown, uAt; varying vec3 vC; varying float vA;
      void main() {
        float a = uTime * (3. + seed.w * 5.) + seed.x * 40., b = uTime * 2.3 + seed.y * 30.; vec3 p = position * (.13 + .15 * seed.w);
        p.yz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.yz; p.xy = mat2(cos(b), -sin(b), sin(b), cos(b)) * p.xy;
        float far = seed.x * 90. + uBlown * (.7 + seed.z * .6), x = uAt - 45. + mod(far - uAt, 90.);
        p += vec3(x, .5 + seed.z * 4.5 + sin(a * .6) * .7, -34. + seed.y * 62. + sin(b * .5) * 1.2);
        vC = seed.w > .72 ? vec3(1., .98, .92) : seed.w > .4 ? vec3(.44, .68, .42) : vec3(.8, .62, .3); vA = smoothstep(.15, .5, uWind);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
      }`,fragmentShader:`varying vec3 vC; varying float vA; uniform float uGlow; void main() { gl_FragColor = vec4(vC * (1. - uGlow * .35), vA);
      #include <colorspace_fragment>
    }`})),5);let D=new e;D.setAttribute(`position`,new o(Array.from({length:240},(e,t)=>_(t+500)),3));let O=new t(D,new n({uniforms:{...s,uAt:S},transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime, uWind, uBlown, uAt, uPx, uRain; varying float vA;
      void main() { vec3 s = position; float lane = s.y < .5 ? -14. : s.y < .75 ? 18.7 : -30., edge = mod(s.x * 90. + uBlown * (.8 + s.z * .5) - uAt, 90.);
        vec3 p = vec3(uAt - 45. + edge, .7 + s.z * 1.1 + sin(uTime * 2. + s.x * 30.) * .3, lane + (fract(s.y * 9.) - .5) * 6.);
        vA = smoothstep(.2, .7, uWind) * smoothstep(.6, .1, uRain) * .3 * smoothstep(0., 6., edge) * smoothstep(90., 84., edge);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_PointSize = uPx * (2.4 + s.z * 2.6); }`,fragmentShader:`varying float vA; uniform float uGlow; void main() { vec2 q = (gl_PointCoord - .5) * 2.; q.y *= 1.5; float r = length(q); if (r > 1.) discard; gl_FragColor = vec4(vec3(.87, .74, .55) * (1. - uGlow * .3), vA * pow(1. - r, 1.4));
      #include <colorspace_fragment>
    }`}));O.frustumCulled=!1,O.renderOrder=6,x.add(O);let k=[];for(let e=-1;e<=y;e++)for(let t=0;t<15;t++){let n=e*40+t,r=.45+_(n+60)**2*1.15;t<7?k.push(e*b-11+_(n)*b,-14+(_(n+7)-.5)*4.2,r,n):t<11?k.push(e*b-11+_(n)*b,18.7+(_(n+7)-.5)*2.2,r*.8,n):k.push(e*b+11+(_(n)-.5)*2.2,t<13?-19-_(n+7)*13:22+_(n+7)*13,r*.8,n)}let A=new c().copy(new i(2.6,2.6).rotateX(-Math.PI/2));A.setAttribute(`pool`,new f(new Float32Array(k),4)),A.instanceCount=k.length/4,w(new l(A,new n({uniforms:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,vertexShader:`attribute vec4 pool; varying vec2 vP, vW; varying float vS; void main() { vP = position.xz; vS = pool.w; vec3 p = vec3(position.x * pool.z * 1.35 + pool.x, .066, position.z * pool.z * .8 + pool.y); vW = p.xz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform vec3 uWater, uShine; uniform float uTime, uWet, uRain, uGlow; varying vec2 vP, vW; varying float vS;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main() {
        float a = atan(vP.y, vP.x), edge = length(vP) + .13 * sin(a * 3. + vS) + .08 * sin(a * 5. - vS * 2.), size = uWet * 1.02, f = fwidth(edge) + .01;
        float in_ = smoothstep(size, size - f, edge); if (in_ < .01) discard;
        vec3 c = mix(uWater * .8, uShine, .04 + .2 * smoothstep(.1, .6, sin(vW.x * 1.1 + vW.y * 1.7 + vS)));
        vec2 g = vW * 2.2, cell = floor(g); float beat = uTime * 1.4 + hash(cell) * 9., age = fract(beat), k = hash(cell + floor(beat) * 1.7), d = length(fract(g) - .5);
        c = mix(c, vec3(1.), step(1. - uRain * .8, k) * smoothstep(.09, .02, abs(d - age * .45)) * (1. - age) * .8);
        c = mix(c, uShine, smoothstep(size - f * 5., size - f * 2., edge) * .4 * smoothstep(.5, 1., uWet));
        gl_FragColor = vec4(c, in_ * .82 * smoothstep(0., .2, uWet));
        #include <colorspace_fragment>
      }`})),1);let j=(h-g)/2,M=new r(.76,1,72,1,0,Math.PI).rotateY(Math.PI/2),N=w(new l(M,new n({uniforms:{...s,uBow:C},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vP; void main() { vP = vec2(-position.z, position.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform float uBow; void main() {
      float r = (1. - length(vP)) / .24, n = r * 6., along = atan(vP.y, vP.x) / 3.14159; int i = int(n);
      vec3 c[7]; c[0] = vec3(.95, .47, .45); c[1] = vec3(.98, .68, .42); c[2] = vec3(1., .86, .45); c[3] = vec3(.55, .83, .56); c[4] = vec3(.44, .76, .92); c[5] = vec3(.68, .59, .92); c[6] = c[5];
      vec3 tone = mix(c[i], c[min(i + 1, 5)], smoothstep(.55, 1., fract(n)));
      // It is drawn across from the north bank, and goes all at once
      float a = smoothstep(0., .06, r) * smoothstep(1., .9, r) * smoothstep(along - .12, along, uBow * 1.14) * smoothstep(0., .35, uBow) * smoothstep(0., .09, min(along, 1. - along));
      gl_FragColor = vec4(tone, a * .92);
      #include <colorspace_fragment>
    }`})),6);N.scale.set(1,10.5,j),N.position.set(0,-.6,(h+g)/2);let P=new Float32Array(396),F=new e;F.setAttribute(`position`,new a(P,3));let I=w(new l(F,new m({color:`#fffbe0`,transparent:!0,depthTest:!1,depthWrite:!1,side:2})),9),L=new d,R=new d,z=new d,B=-1,V=!1,H=(e,t,n)=>{let r=0,i=new d(e+4+(_(p.strike*3.3+e)-.35)*16,2.5,-25-_(p.strike+9)*8),a=(e,n,i,a)=>{for(let[o,s]of[[e,-i],[e,i],[n,a],[e,-i],[n,a],[n,-a]])z.copy(o).addScaledVector(t,s),P.set([z.x,z.y,z.z],r),r+=3};L.copy(i);let o=0,s=[];for(let e=1;e<=15;e++)o+=(_(e*7+p.strike*13)-.5)*2.3,R.copy(i).addScaledVector(n,e*1.35).addScaledVector(t,o),a(L,R,.09+(e-1)*.02,.09+e*.02),L.copy(R),e===9&&s.push(R.clone());L.copy(s[0]);for(let e=1;e<=7;e++)R.copy(L).addScaledVector(n,-.8).addScaledVector(t,.35+_(e+p.strike*5)*.8),a(L,R,.14-e*.015,.125-e*.015),L.copy(R);F.attributes.position.needsUpdate=!0};return{update(e,t,n,r){if(x.visible=p.on,!p.on){V=!1,B=-1;return}S.value=t,C.value=p.bow,N.visible=p.bow>.01,N.visible&&!V&&(N.position.x=t+8.5,V=!0),p.strike&&B!==p.strike&&(B=p.strike,H(t,n,r));let i=e-p.struck;I.visible=i<.7,I.material.opacity=Math.min(1,Math.max(0,(.7-i)/.4))}}}export{v as storm};