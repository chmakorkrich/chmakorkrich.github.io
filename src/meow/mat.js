// A woven sleeping mat (កន្ទេល) drawn on the graphics chip: every reed has its own colour, grain and light.
const FRAG = `#version 300 es
precision highp float;
out vec4 color; uniform vec2 size, look; uniform float unit;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 q=(gl_FragCoord.xy-size*.5)/unit; float t=-.17; q=mat2(cos(t),-sin(t),sin(t),cos(t))*q;
  q+=.10*vec2(n(q*.35),n(q*.35+9.));
  vec2 c=floor(q), f=fract(q)-.5;
  // twill: over two, under two
  bool across=mod(c.x+c.y,4.)<2.;
  float id=across?h(vec2(c.y,3.)):h(vec2(c.x,7.));
  float w=across?f.y:f.x, l=across?q.x:q.y;
  // stripes and diamonds dyed into the reeds
  float row=mod(c.y+400.,46.), dia=abs(mod(c.x+400.,16.)-8.)+abs(row-23.);
  vec3 straw=mix(vec3(.80,.66,.41),vec3(.90,.79,.56),id), dye=straw;
  if(across){
    if(row<2.||row==44.) dye=vec3(.12,.38,.47);
    if(row==4.||row==5.||row==41.||row==42.) dye=vec3(.62,.12,.15);
    if(dia<8.&&dia>5.) dye=vec3(.12,.38,.47);
    if(dia<3.) dye=vec3(.62,.12,.15);
  }
  vec3 k=mix(straw,dye,.88);
  float grain=n(vec2(l*1.3+id*40.,w*22.+id*9.))*.6+n(vec2(l*7.,w*46.))*.4;
  k*=.80+.32*grain;
  float round=sqrt(max(0.,1.-pow(abs(w)*2.08,2.4)));
  float along=across?f.x+mod(c.x+c.y,2.):f.y+(1.-mod(c.x+c.y,2.));
  float bend=cos((along-.5)*1.35);
  k*=mix(.30,1.,round)*mix(.62,1.04,clamp(bend,0.,1.));
  k+=.10*pow(round,6.)*max(0.,.6-w*1.6)*vec3(1.,.95,.82);
  // window light, following the pointer a little
  vec2 u=gl_FragCoord.xy/size; float d=distance(u*vec2(size.x/size.y,1.),vec2(.62*size.x/size.y,.62)+look*.12);
  k*=mix(1.12,.34,smoothstep(.15,1.25,d));
  k*=.94+.10*n(q*.12+3.);
  color=vec4(pow(k,vec3(1.04)),1.);
}`;

export function weave(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false });
  if (!gl) return () => {};
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at0 = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(at0); gl.vertexAttribPointer(at0, 2, gl.FLOAT, false, 0, 0);
  const u = (k) => gl.getUniformLocation(prog, k), size = u('size'), look = u('look'), unit = u('unit');
  let at = [0, 0], queued = false;
  const paint = () => {
    queued = false;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height); gl.uniform2f(look, ...at);
    gl.uniform1f(unit, canvas.width / canvas.clientWidth * Math.max(13, Math.min(20, canvas.clientWidth / 68)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio, 2); canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d; paint(); }).observe(canvas);
  return (x, y) => { at = [x, -y]; ask(); };
}
