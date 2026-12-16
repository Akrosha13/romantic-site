function wrenchMesh() {
  const vertices = [];
  const adjacent = /* @__PURE__ */ new Map();
  function triangle(a, b, c, material) {
    const [x, y, z] = b.map((v2, i) => v2 - a[i]);
    const [u, v, w] = c.map((value, i) => value - a[i]);
    const normal = [y * w - z * v, z * u - x * w, x * v - y * u];
    const length = Math.hypot(...normal);
    if (!length) return;
    const unit = normal.map((n) => n / length);
    for (const point of [a, b, c]) {
      if (!adjacent.has(point)) adjacent.set(point, []);
      adjacent.get(point).push(unit);
      vertices.push({ point, unit, material });
    }
  }
  function solid(material, sections, { openStart, openEnd } = {}) {
    let first;
    let prev;
    for (const [y, half, depth, radius, cx = 0] of sections) {
      const ring = [];
      for (let corner = 0; corner < 4; corner++) {
        const x = cx + (corner === 0 || corner === 3 ? 1 : -1) * (half - radius);
        const z = (corner < 2 ? 1 : -1) * (depth - radius);
        for (let k = 0; k <= 6; k++) {
          const angle = (corner + k / 6) * Math.PI / 2;
          ring.push([x + radius * Math.cos(angle), y, z + radius * Math.sin(angle)]);
        }
      }
      first ??= ring;
      for (let i = 0; i < ring.length; i++) {
        const j = (i + 1) % ring.length;
        if (prev) {
          triangle(prev[i], ring[i], ring[j], material);
          triangle(prev[i], ring[j], prev[j], material);
        } else if (!openStart) triangle([cx, y, 0], ring[i], ring[j], material);
      }
      prev = ring;
    }
    if (!openEnd) {
      for (let i = 1; i < prev.length - 1; i++) triangle(prev[0], prev[i + 1], prev[i], material);
    }
    return first;
  }
  solid(0, [
    [-57.8, 2.8, 1.6, 1],
    [-57, 3.9, 2, 1],
    [-56, 4.1, 2.3, 1],
    [-17, 3.4, 2.3, 0.7],
    [-12, 3.8, 2.4, 0.7],
    [-10, 4.5, 2.55, 0.8],
    [-8, 6.7, 2.8, 0.9],
    [-6, 8.6, 3, 1],
    [-4, 9.9, 3.2, 1.1],
    [-1, 10.8, 3.3, 1],
    [2, 11, 3.3, 0.9],
    [4, 10.9, 3.3, 0.9]
  ], { openEnd: true });
  const throat = [];
  for (const side of [-1, 1]) {
    const root = solid(0, [
      [4, 3.75, 3.3, 0.9, side * 7.15],
      [5, 3, 3.3, 0.85, side * 7.8],
      [7, 2.65, 3.3, 0.75, side * 7.65],
      [12, 2.25, 3.1, 0.6, side * 7.25],
      [14.2, 1.7, 2.95, 0.5, side * 6.7],
      [15.3, 1.1, 2.6, 0.35, side * 6.35]
    ], { openStart: true });
    const quarter = root.length / 4;
    throat.push(side < 0 ? root.slice(-quarter).concat(root.slice(0, quarter)) : root.slice(quarter, 3 * quarter).reverse());
  }
  const [left, right] = throat;
  for (let i = 1; i < left.length; i++) {
    triangle(left[i - 1], left[i], right[i], 0);
    triangle(left[i - 1], right[i], right[i - 1], 0);
  }
  solid(1, [
    [-56.7, 4, 2.2, 1.4],
    [-55.5, 4.65, 3.1, 1.9],
    [-53, 4.5, 3.15, 2],
    [-45, 4.2, 3, 1.9],
    [-27, 4.15, 3, 1.9],
    [-20, 4.55, 3.1, 2],
    [-18.5, 5, 3.3, 2],
    [-17, 4.7, 3.1, 1.8]
  ]);
  for (const y of [-55, -18]) {
    solid(2, [
      [y - 1, 4.6, 3.1, 1.8],
      [y - 0.6, 4.95, 3.35, 2],
      [y + 0.7, 5.05, 3.4, 2],
      [y + 1, 4.55, 3, 1.8]
    ]);
  }
  return new Float32Array(vertices.flatMap(({ point, unit, material }) => {
    const sum = [0, 0, 0], shell = [0, 0, 0];
    for (const other of adjacent.get(point)) {
      for (let i = 0; i < 3; i++) shell[i] += other[i];
      if (other[0] * unit[0] + other[1] * unit[1] + other[2] * unit[2] < 0.93) continue;
      for (let i = 0; i < 3; i++) sum[i] += other[i];
    }
    return [...point, ...sum.map((n) => n / Math.hypot(...sum)), material, ...shell.map((n) => n / Math.hypot(...shell))];
  }));
}
const vertex = `
  attribute vec3 position, normal, shell;
  attribute float material;
  uniform vec3 angles;
  uniform vec2 screen, offset;
  uniform float focus, distanceZ, pivot, outline;
  varying vec3 local, n, eye;
  varying float surface;
  void main() {
    vec3 c = cos(angles), s = sin(angles);
    mat3 rot = mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.)
             * mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x)
             * mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y);
    local = position;
    surface = material;
    n = rot * normal;
    vec3 p = rot * (position + shell * outline - vec3(0., pivot, 0.));
    p.xy += offset * distanceZ / focus;
    float depth = distanceZ - p.z;
    eye = vec3(-p.xy, depth);
    gl_Position = vec4(2. * p.xy * focus / screen, depth - 1., depth);
  }`;
const fragment = `
  precision highp float;
  varying vec3 local, n, eye;
  varying float surface;
  uniform float outline;
  const vec3 ink = vec3(.085, .055, .155);
  float stripe(float x, float width) {
    return 1. - smoothstep(width-.055, width+.055, abs(x));
  }
  void main() {
    if (outline > 0.) {
      gl_FragColor = vec4(ink, 1.);
      return;
    }
    vec3 v = normalize(eye);
    vec3 normal = normalize(n);
    float facing = dot(normal,v);
    float light = dot(normal, normalize(vec3(-.48,.78,.65)));
    float shine = dot(reflect(-v,normal), normalize(vec3(-.4,.62,.7)));
    vec3 color;
    if (surface < .5) {
      // Сел-шейдинг стали. Два рисованных блика скользят по грани при повороте.
      color = mix(vec3(.29,.26,.45), vec3(.57,.61,.77), step(-.24,light));
      color = mix(color, vec3(.81,.87,.96), step(.31,light));
      color = mix(color, vec3(1.,.98,.91), step(.86,light));
      float band = local.x - local.y * .55 + 7. * normal.x - 3. * normal.y;
      float gleam = max(stripe(band+5.,1.4), stripe(band+2.6,.33));
      color = mix(color, vec3(1.), gleam * step(.1,light));
      color = mix(color, vec3(.69,.85,1.), stripe(band-6.,.65) * step(light,.3));
      if (shine > .94) color = vec3(1.);
      // Клеймо в виде кошачьей лапки на щеке ключа.
      if (abs(local.z)>3. && abs(local.x)<4. && abs(local.y)<3.8) {
        vec2 q = local.xy;
        float mark = length((q+vec2(0.,1.1))*vec2(.83,1.)) - 1.45;
        q.x = abs(q.x);
        mark = min(mark, length((q-vec2(.92,1.62))*vec2(1.25,1.))-.92);
        mark = min(mark, length((q-vec2(2.28,.65))*vec2(1.25,1.))-.75);
        color = mix(vec3(1.),color,smoothstep(.04,.14,mark));
        color = mix(ink,color,smoothstep(-.04,.04,mark));
      }
    } else if (surface < 1.5) {
      color = mix(vec3(.47,.055,.18), vec3(.93,.15,.15), step(.04,light));
      if (light > .65) color = vec3(1.,.37,.19);
      if (shine > .9 && abs(local.y+34.) < 13.) color = vec3(1.,.8,.53);
      if (local.y > -20. || local.y < -53.) color *= .61;
    } else {
      color = mix(ink, vec3(.32,.28,.44), step(.32,light));
      if (shine > .86) color = vec3(.75,.78,.94);
    }
    gl_FragColor = vec4(mix(ink,color,step(.13,facing)),1.);
  }`;
function programFor(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);
  return program;
}
let renderer;
export function getWrench() {
  if (renderer && !renderer.lost()) return renderer;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: true });
  if (!gl) return null;
  const program = programFor(gl);
  const mesh = wrenchMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
  for (const [name, size, offset] of [["position", 3, 0], ["normal", 3, 3], ["material", 1, 6], ["shell", 3, 7]]) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 40, offset * 4);
  }
  gl.enable(gl.DEPTH_TEST);
  const uniforms = {};
  for (const name of ["angles", "screen", "offset", "focus", "distanceZ", "pivot", "outline"]) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  function draw(width, height, x, y, distance, pitch, yaw, roll, pivot) {
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(22e5 / (width * height)));
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(uniforms.screen, width, height);
    gl.uniform2f(uniforms.offset, x - width / 2, height / 2 - y);
    gl.uniform1f(uniforms.focus, Math.max(width, height) * 0.94);
    gl.uniform1f(uniforms.distanceZ, distance);
    gl.uniform1f(uniforms.pivot, pivot);
    gl.uniform3f(uniforms.angles, pitch, yaw, roll);
    gl.uniform1f(uniforms.outline, 0);
    gl.depthRange(0, 0.9);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 10);
    gl.depthRange(0.9, 1);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.FRONT);
    gl.uniform1f(uniforms.outline, Math.min(1.45, 0.34 + distance / Math.max(width, height)));
    gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 10);
    gl.disable(gl.CULL_FACE);
  }
  renderer = { canvas, draw, lost: () => gl.isContextLost() };
  return renderer;
}
