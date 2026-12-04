(() => {
  const canvas = document.querySelector('.water-surface');
  const pool = canvas.parentElement;
  const stage = pool.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const letterArea = document.querySelector('.letter-area');
  const letter = document.getElementById('contact');
  const retrieve = letterArea.querySelector('.letter-retrieve');
  const envelope = new Image();
  const paper = new Image();
  const bottom = document.createElement('canvas');
  const bottomContext = bottom.getContext('2d');
  if (!bottomContext) return;

  const maxStrokes = 16;
  const wakeSeconds = 2.8;
  const vertexSource = `
    attribute vec2 aPosition;
    varying vec2 vUV;
    void main() {
      vUV = vec2(aPosition.x, -aPosition.y) * .5 + .5;
      gl_Position = vec4(aPosition, 0., 1.);
    }
  `;
  // Wave slopes and screen-space refraction follow GPU Gems 1, ch. 1 and GPU Gems 2, ch. 19.
  const fragmentSource = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec2 vUV;
    uniform sampler2D uBottom;
    uniform sampler2D uPaper;
    uniform vec2 uPlane;
    uniform vec2 uTexel;
    uniform float uTime;
    uniform float uRadius;
    uniform float uLetterOpened;
    uniform vec4 uOpenSheet;
    uniform float uOpenAngle;
    uniform int uCount;
    uniform vec4 uStrokes[${maxStrokes}];

    void wave(inout vec2 slope, inout vec3 curvature, vec2 direction, float phase, float amplitude) {
      slope += direction * (amplitude * cos(phase));
      curvature -= vec3(direction * direction, direction.x * direction.y) * (amplitude * sin(phase));
    }

    float distanceToPaperEdge(vec2 uv) {
      return min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
    }

    vec4 samplePaper(vec2 uv) {
      float coverage = smoothstep(-.002, .005, distanceToPaperEdge(uv));
      return vec4(texture2D(uPaper, uv).rgb * coverage, coverage);
    }

    void main() {
      vec2 p = vUV * uPlane;
      vec2 broad = vec2(sin(p.y * 5.2 + p.x * 2.8 - uTime * .31), cos(p.x * 5.7 - p.y * 3.3 + uTime * .24));
      vec2 q = p + broad * .058;
      vec2 slope = vec2(0.);
      vec3 curvature = vec3(0.);
      wave(slope, curvature, vec2(12., 18.), dot(q, vec2(12., 18.)) - uTime * .59, .0050);
      wave(slope, curvature, vec2(-22., 13.), dot(q, vec2(-22., 13.)) - uTime * .53, .0041);
      wave(slope, curvature, vec2(30., 7.), dot(q, vec2(30., 7.)) + uTime * .81, .0026);
      wave(slope, curvature, vec2(8., -39.), dot(q, vec2(8., -39.)) + uTime * 1.02, .00078);

      float clearing = 0.;
      vec2 wakeSlope = vec2(0.);
      vec3 wakeCurvature = vec3(0.);
      for (int i = 0; i < ${maxStrokes}; i++) {
        if (i >= uCount) break;
        vec4 stroke = uStrokes[i];
        vec2 delta = p - stroke.xy;
        float distance = length(delta);
        float age = stroke.z;
        if (distance > .18 + .38 * age + uRadius) continue;
        float progress = clamp(age / ${wakeSeconds.toFixed(1)}, 0., 1.);
        float disturbance = 1. + .11 * sin(dot(delta, vec2(39., -34.)) + age * 3.);
        float localClear = 1. - smoothstep(uRadius * .32, uRadius, distance * disturbance);
        clearing = max(clearing, localClear * (1. - smoothstep(.20, 1., progress)));
        float front = distance - age * .36 - .015;
        float packet = 1. - smoothstep(.015, .123, abs(front + .025));
        float energy = packet * (1. - progress) * stroke.w / (1. + distance * 3.);
        if (energy > .001) {
          vec2 radial = delta / max(distance, .012);
          wave(wakeSlope, wakeCurvature, radial * 122., front * 122., energy * .0027);
        }
      }

      slope *= mix(1., .26, clearing);
      slope += clamp(wakeSlope, vec2(-.42), vec2(.42)) * mix(1., .53, clearing);
      // Light concentrates where the refracted surface area contracts.
      vec3 lightJacobian = curvature * .162 + clamp(wakeCurvature, vec3(-14.), vec3(14.)) * .115;
      float area = (1. + lightJacobian.x) * (1. + lightJacobian.y) - lightJacobian.z * lightJacobian.z;
      float caustic = .62 * (1. - smoothstep(.02, .57, abs(area)))
                    + .38 * (1. - smoothstep(.0, .20, abs(area)));
      float daylight = 1. - smoothstep(.10, .92, length((vUV - vec2(.74, .16)) * vec2(.88, .98)));
      float wall = min(min(vUV.x, 1. - vUV.x) * uPlane.x, min(vUV.y, 1. - vUV.y) * uPlane.y);
      float shade = smoothstep(.0, .07, wall);

      vec2 refracted = vUV + slope * mix(.079, .012, clearing) / uPlane;
      vec2 blur = uTexel * mix(3.9, .50, clearing);
      vec4 note = texture2D(uBottom, refracted) * .38;
      note += texture2D(uBottom, refracted + blur) * .155;
      note += texture2D(uBottom, refracted - blur) * .155;
      note += texture2D(uBottom, refracted + blur * vec2(-1., 1.)) * .155;
      note += texture2D(uBottom, refracted + blur * vec2(1., -1.)) * .155;
      note *= 1. - uLetterOpened;

      vec3 shallow = mix(vec3(.015, .105, .156), vec3(.047, .33, .30), daylight);
      shallow *= .73 + .27 * shade;
      float silt = fract(sin(dot(floor(refracted * uPlane * 600.), vec2(127.1, 89.3))) * 2417.3);
      shallow += (silt - .5) * .025;
      vec3 bed = mix(shallow, shallow * (1. - note.a) + note.rgb, mix(.115, .89, clearing));

      // Trace through the same wave field at a shallower depth for the open letter.
      float floodedPaper = 0.;
      if (uLetterOpened > .001) {
        float c = cos(uOpenAngle);
        float s = sin(uOpenAngle);
        mat2 inversePose = mat2(c, -s, s, c);
        vec2 sheet = (inversePose * (p - uOpenSheet.xy)) / uOpenSheet.zw + .5;
        float edge = distanceToPaperEdge(sheet);
        if (edge > -.24) {
          float swell = .63 * sin(dot(q, vec2(12., 18.)) - uTime * .59)
                      + .37 * sin(dot(q, vec2(-22., 13.)) - uTime * .53);
          float wash = mix(.09, .19, smoothstep(-.70, .79, swell));
          float depth = 1. - smoothstep(wash * .08, wash, edge);
          vec2 refractedSheet = sheet + (inversePose * slope) * mix(.003, .086, depth) / uOpenSheet.zw;
          vec2 scatter = mix(.00045, .0058, depth) / uOpenSheet.zw;
          vec4 paper = samplePaper(refractedSheet) * .40;
          paper += samplePaper(refractedSheet + scatter) * .15;
          paper += samplePaper(refractedSheet - scatter) * .15;
          paper += samplePaper(refractedSheet + scatter * vec2(-1., 1.)) * .15;
          paper += samplePaper(refractedSheet + scatter * vec2(1., -1.)) * .15;
          vec3 filteredPaper = paper.rgb * mix(vec3(1.), vec3(.67, .88, .85), depth);
          float transmission = mix(1., .42, depth) * uLetterOpened;
          bed = mix(bed, bed * (1. - paper.a) + filteredPaper, transmission);
          floodedPaper = paper.a * depth * uLetterOpened;
        }
      }

      bed += vec3(.22, .68, .58) * caustic * (.055 + daylight * .22) * shade
           * (1. - clearing * .55) * (1. + .32 * floodedPaper);

      vec3 normal = normalize(vec3(-slope, 1.));
      vec3 view = normalize(vec3((.5 - vUV) * .36, 1.));
      vec3 reflected = reflect(-view, normal);
      vec3 sun = normalize(vec3(-.29, -.22, 1.));
      float sunAngle = max(dot(reflected, sun), 0.);
      float glint = (pow(sunAngle, 48.) * (.13 + .35 * daylight)
                  + pow(sunAngle, 180.) * daylight * .15);
      float skyBand = smoothstep(-.50, -.29, reflected.y + reflected.x * .31)
                    * (1. - smoothstep(-.24, -.04, reflected.y + reflected.x * .31));
      float fresnel = .025 + .975 * pow(1. - clamp(dot(normal, view), 0., 1.), 5.);
      vec3 sky = mix(vec3(.054, .22, .31), vec3(.48, .78, .75), skyBand);
      vec3 water = mix(bed, sky, fresnel + skyBand * (.07 + daylight * .19) * (1. - clearing * .74));
      water += vec3(.51, .79, .73) * glint * (mix(.64, .20, clearing) + .16 * floodedPaper);
      water += vec3(.10, .30, .30) * exp(-wall * 130.) * (.13 + daylight * .35);
      gl_FragColor = vec4(water, 1.);
    }
  `;

  let surface;
  let width = 0;
  let height = 0;
  let planeScale = 1;
  let frame = 0;
  let inView = true;
  let lastDraw = -Infinity;
  let activePointer;
  let lastPoint;
  let envelopeBounds;
  let openSince;
  const strokes = [];
  const strokeData = new Float32Array(maxStrokes * 4);

  function createSurface() {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    for (const unit of [gl.TEXTURE0, gl.TEXTURE1]) {
      gl.activeTexture(unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
    gl.activeTexture(gl.TEXTURE0);

    const uniform = name => gl.getUniformLocation(program, name);
    gl.uniform1i(uniform('uBottom'), 0);
    gl.uniform1i(uniform('uPaper'), 1);
    return {
      gl, plane: uniform('uPlane'), texel: uniform('uTexel'), radius: uniform('uRadius'),
      time: uniform('uTime'), count: uniform('uCount'), strokes: uniform('uStrokes[0]'),
      letterOpened: uniform('uLetterOpened'),
      openSheet: uniform('uOpenSheet'), openAngle: uniform('uOpenAngle'),
    };
  }

  function paintBottom() {
    const context = bottomContext;
    const scale = Math.min(1.5, 960 / width);
    bottom.width = Math.round(width * scale);
    bottom.height = Math.round(height * scale);
    context.scale(bottom.width / width, bottom.height / height);
    const poolBounds = pool.getBoundingClientRect();
    const bounds = letterArea.getBoundingClientRect();
    const envelopeWidth = bounds.width * .96;
    const envelopeHeight = envelopeWidth * envelope.naturalHeight / envelope.naturalWidth;
    const centerX = bounds.left + bounds.width / 2 - poolBounds.left;
    const centerY = bounds.top + bounds.height / 2 - poolBounds.top;
    envelopeBounds = {
      x: centerX, y: centerY, width: envelopeWidth, height: envelopeHeight,
      sheetWidth: bounds.width, sheetHeight: bounds.height,
    };

    context.translate(centerX, centerY);
    context.rotate(-.09);
    context.shadowColor = 'rgba(1, 19, 23, .82)';
    context.shadowBlur = 21;
    context.shadowOffsetY = 11;
    context.drawImage(envelope, -envelopeWidth / 2, -envelopeHeight / 2, envelopeWidth, envelopeHeight);
  }

  function smoothstep(lo, hi, value) {
    const t = Math.min(1, Math.max(0, (value - lo) / (hi - lo)));
    return t * t * (3 - 2 * t);
  }

  function waterHeight(x, y, time) {
    // The larger waves in the water shader carry the sheet.
    const qx = x + Math.sin(y * 5.2 + x * 2.8 - time * .31) * .058;
    const qy = y + Math.cos(x * 5.7 - y * 3.3 + time * .24) * .058;
    return .0050 * Math.sin(qx * 12 + qy * 18 - time * .59)
      + .0041 * Math.sin(-qx * 22 + qy * 13 - time * .53)
      + .0026 * Math.sin(qx * 30 + qy * 7 + time * .81);
  }

  function floatOpenedLetter(time, now) {
    const { gl } = surface;
    if (!letter.matches(':target, :focus-within')) {
      if (openSince !== undefined) letter.style.removeProperty('--paper-opacity');
      openSince = undefined;
      gl.uniform1f(surface.letterOpened, 0);
      return;
    }
    openSince ??= now;
    const opacity = smoothstep(0, 510, now - openSince);
    gl.uniform1f(surface.letterOpened, opacity);
    letter.style.setProperty('--paper-opacity', opacity.toFixed(3));

    const x = envelopeBounds.x / planeScale;
    const y = envelopeBounds.y / planeScale;
    const w = envelopeBounds.width / planeScale;
    const h = envelopeBounds.height / planeScale;
    const left = waterHeight(x - w * .28, y, time);
    const right = waterHeight(x + w * .28, y, time);
    const near = waterHeight(x, y + h * .28, time);
    const far = waterHeight(x, y - h * .28, time);
    const heave = .6 * waterHeight(x, y, time) + .10 * (left + right + near + far);
    const dx = (right - left) * .57;
    const dy = heave * 1.78;
    const angle = -.02 + (right - left) / w * 1.6;
    gl.uniform4f(surface.openSheet, x + dx, y + dy, envelopeBounds.sheetWidth / planeScale, envelopeBounds.sheetHeight / planeScale);
    gl.uniform1f(surface.openAngle, angle);
    letter.style.setProperty('--float-x', `${(dx * planeScale).toFixed(2)}px`);
    letter.style.setProperty('--float-y', `${(dy * planeScale).toFixed(2)}px`);
    letter.style.setProperty('--float-roll', `${angle.toFixed(4)}rad`);
  }

  function draw(now) {
    const { gl } = surface;
    while (strokes.length && now - strokes[0].time > wakeSeconds * 1000) strokes.shift();
    strokes.forEach(({ x, y, time, strength }, i) => {
      strokeData.set([x / planeScale, y / planeScale, Math.max(0, (now - time) / 1000), strength], i * 4);
    });
    const time = (now % 240000) / 1000;
    gl.uniform1f(surface.time, time);
    gl.uniform1i(surface.count, strokes.length);
    gl.uniform4fv(surface.strokes, strokeData);
    floatOpenedLetter(time, now);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function schedule() {
    if (!frame && surface && width && height && inView && !document.hidden && !reduced.matches) {
      frame = requestAnimationFrame(now => {
        frame = 0;
        if (!surface || document.hidden || reduced.matches || !inView) return;
        if (strokes.length || now - lastDraw >= 32) {
          draw(now);
          lastDraw = now;
        }
        schedule();
      });
    }
  }

  function resize() {
    if (!surface || reduced.matches) return;
    width = pool.clientWidth;
    height = pool.clientHeight;
    if (!width || !height) return;
    planeScale = Math.min(width, height);
    const scale = Math.min(devicePixelRatio || 1, 1.25, Math.sqrt(420000 / (width * height)));
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    paintBottom();
    const { gl } = surface;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bottom);
    gl.uniform2f(surface.texel, 1 / bottom.width, 1 / bottom.height);
    gl.uniform2f(surface.plane, width / planeScale, height / planeScale);
    gl.uniform1f(surface.radius, Math.min(142, Math.max(93, width * .26)) / planeScale);
    strokes.length = 0;
    lastPoint = undefined;
    draw(performance.now());
    schedule();
  }

  function disturb(event, fresh = false) {
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) {
      lastPoint = undefined;
      return;
    }
    const time = performance.now();
    const previous = fresh ? undefined : lastPoint;
    const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
    if (previous && (distance < 17 || time - previous.time < 35)) return;
    const strength = previous ? Math.min(1, .45 + distance * .008) : .70;
    if (previous && distance > 68) {
      strokes.push({ x: (x + previous.x) / 2, y: (y + previous.y) / 2, time, strength: strength * .65 });
    }
    strokes.push({ x, y, time, strength });
    while (strokes.length > maxStrokes) strokes.shift();
    lastPoint = { x, y, time };
    if (retrieve.hidden && envelopeBounds) {
      const { x: centerX, y: centerY, width: w, height: h } = envelopeBounds;
      if (Math.abs(x - centerX) < w * .42 && Math.abs(y - centerY) < h * .4) retrieve.hidden = false;
    }
    schedule();
  }

  function finish(event) {
    if (activePointer === event.pointerId) activePointer = undefined;
    if (event.isPrimary) lastPoint = undefined;
  }

  function showWater(visible) {
    stage.classList.toggle('water-active', visible);
    stage.classList.toggle('water-fallback', !visible);
    canvas.hidden = !visible;
    pool.hidden = !visible;
    if (!visible) {
      retrieve.hidden = true;
      cancelAnimationFrame(frame);
      frame = 0;
      activePointer = undefined;
      lastPoint = undefined;
      openSince = undefined;
      letter.style.removeProperty('--paper-opacity');
    }
  }

  function updateMotion() {
    if (reduced.matches) {
      showWater(false);
      return;
    }
    if (!envelope.naturalWidth || !paper.naturalWidth) return;
    try {
      surface ??= createSurface();
      if (surface) {
        showWater(true);
        resize();
      } else showWater(false);
    } catch (error) {
      showWater(false);
      surface = undefined;
      console.warn('HiMine 水面预览不可用', error);
    }
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    surface = undefined;
    showWater(false);
  });
  canvas.addEventListener('webglcontextrestored', updateMotion);
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.pointerType !== 'mouse') {
      activePointer = event.pointerId;
      canvas.setPointerCapture(event.pointerId);
    }
    disturb(event, true);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.isPrimary && (event.pointerType === 'mouse' || event.pointerId === activePointer)) disturb(event);
  });
  canvas.addEventListener('pointerleave', () => { lastPoint = undefined; });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, finish);

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(pool);
  else addEventListener('resize', resize);

  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(pool);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', updateMotion);
  document.fonts?.ready.then(resize);
  envelope.addEventListener('load', updateMotion, { once: true });
  envelope.addEventListener('error', () => showWater(false), { once: true });
  paper.addEventListener('load', updateMotion, { once: true });
  paper.addEventListener('error', () => showWater(false), { once: true });
  envelope.src = 'assets/salvaged-envelope.png';
  paper.src = 'assets/sea-worn-letter.png';
  updateMotion();
})();
