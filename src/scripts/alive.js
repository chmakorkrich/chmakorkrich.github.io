// Brings the avatar to life: clouds drift, the shirt moves in the wind, and the layers shift with the pointer.
// The ordinary picture stays underneath and is all you see if any of this cannot run.
const canvas = document.querySelector('#alive');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const VERTEX = `#version 300 es
in vec2 p; out vec2 at;
void main() { at = vec2(p.x, 1. - p.y); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 at; out vec4 color;
uniform sampler2D sky, figure, temple;
uniform vec2 scale, offset, look;
uniform float t, wind;

vec3 clouds(vec2 uv) {
  // Two copies drift with the wind and take turns, so the sky moves forever without a jump
  float a = fract(t / 22.), b = fract(a + .5);
  vec2 dir = vec2(.13, .012) * mix(1.15, .7, uv.y);
  vec2 wob = .004 * vec2(sin(uv.y * 9. + t * .25), cos(uv.x * 8. - t * .2));
  vec3 A = texture(sky, uv + wob + dir * (a - .5)).rgb;
  vec3 B = texture(sky, uv + wob + dir * (b - .5)).rgb;
  return mix(A, B, smoothstep(.0, 1., abs(a * 2. - 1.)));
}

vec2 cloth(vec2 uv) {
  // 0 at the shoulders and body, 1 at the loose ends on the left
  float loose = pow(clamp((.50 - uv.x) / .40, 0., 1.), 1.35);
  loose *= smoothstep(.43, .49, uv.y) * (1. - smoothstep(.885, .93, uv.y));
  float gust = .8 + .3 * sin(t * .43) + .2 * sin(t * .91 + 1.);
  float ph = uv.x * 15. + t * 3. + uv.y * 5.;
  float up = sin(ph) * .019 + sin(ph * 2.1 + t * .8) * .006;
  float along = cos(ph * .9 + 1.) * .008;
  return vec2(along, up) * loose * gust * wind;
}

void main() {
  vec2 uv = offset + at * scale;
  vec3 c = clouds(uv + look * .014);
  // Angkor on the horizon: tinted by the air, sinking into cloud at its feet
  vec2 far = texture(temple, uv + look * .004).rg;
  vec3 stone = mix(vec3(.05, .33, .45), vec3(.70, .89, .93), smoothstep(.08, .95, far.g));
  c = mix(c, stone, smoothstep(.06, .96, far.r) * mix(.92, .74, smoothstep(.6, .95, c.r)));
  vec2 f = uv - look * .009;
  f.y += .0016 * sin(t * 1.3) * (1. - f.y) * wind; // breathing
  vec4 s = texture(figure, f - cloth(f));
  color = vec4(s.rgb + c * (1. - s.a), 1.);
}`;

const image = async (src) => {
  const i = new Image();
  i.src = src;
  await i.decode();
  return i;
};

async function start() {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const u = (name) => gl.getUniformLocation(program, name);
  const at = { scale: u('scale'), offset: u('offset'), look: u('look'), t: u('t'), wind: u('wind') };

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const pictures = await Promise.all([image(canvas.dataset.sky), image(canvas.dataset.figure), image(canvas.dataset.temple)]);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  pictures.forEach((picture, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
    const wrap = i ? gl.CLAMP_TO_EDGE : gl.MIRRORED_REPEAT;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  });
  gl.uniform1i(u('sky'), 0);
  gl.uniform1i(u('figure'), 1);
  gl.uniform1i(u('temple'), 2);

  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Same crop as the picture below: object-fit: cover at 46% 60%
    const side = Math.max(w, h);
    gl.uniform2f(at.scale, w / side, h / side);
    gl.uniform2f(at.offset, (1 - w / side) * 0.46, (1 - h / side) * 0.6);
  };

  let time = 0, last = 0, frame = 0, visible = true;
  const look = [0, 0], aim = [0, 0];
  const draw = (now) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    time += dt;
    const ease = 1 - Math.exp(-dt * 4);
    look[0] += (aim[0] - look[0]) * ease;
    look[1] += (aim[1] - look[1]) * ease;
    gl.uniform2f(at.look, look[0], look[1]);
    gl.uniform1f(at.t, time);
    gl.uniform1f(at.wind, Math.min(time / 1.5, 1));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    frame = requestAnimationFrame(draw);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden && !calm.matches) frame = requestAnimationFrame(draw);
  };

  new ResizeObserver(() => { fit(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  calm.addEventListener('change', () => { canvas.classList.toggle('on', !calm.matches); update(); });
  canvas.closest('.hero').addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    aim[0] = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    aim[1] = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
  });
  canvas.closest('.hero').addEventListener('pointerleave', () => aim.fill(0));
  canvas.addEventListener('webglcontextlost', () => { visible = false; canvas.classList.remove('on'); update(); });

  fit();
  update();
  canvas.classList.add('on');
}

if (canvas && !calm.matches && !navigator.connection?.saveData) start().catch(() => {});
