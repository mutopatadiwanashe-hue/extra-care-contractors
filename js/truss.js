/* 3D concept model of a timber roof truss that assembles itself (Three.js). Drag to rotate. */
(function () {
  const stage = document.getElementById("truss-stage");
  if (!stage || !window.THREE) return;
  const T = THREE, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (e) { stage.style.cssText += ";display:grid;place-items:center;color:#fff;padding:24px"; stage.textContent = "3D view is not supported on this device."; return; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  stage.appendChild(r.domElement);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 100), g = new T.Group();
  scene.add(g);
  const wood = new T.MeshStandardMaterial({ color: 0xc9955c, roughness: .8 }), edge = new T.LineBasicMaterial({ color: 0x5a3d1e });
  const beams = [];
  function beam(a, b, t, delay) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), m = new T.Mesh(new T.BoxGeometry(t, t, A.distanceTo(B)), wood);
    m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry), edge));
    m.position.copy(A).add(B).multiplyScalar(.5); m.lookAt(B);
    m.userData = { y: m.position.y, delay }; m.visible = reduce; g.add(m); beams.push(m);
  }
  const H = 2, zs = [-4, -2.4, -.8, .8, 2.4, 4];
  beam([-3, -.1, -4.1], [-3, -.1, 4.1], .16, 0); beam([3, -.1, -4.1], [3, -.1, 4.1], .16, .15);   // wall plates
  zs.forEach((z, i) => {                                                                      // trusses
    const d = .5 + i * .5, L = [-3, 0, z], R = [3, 0, z], P = [0, H, z], M = [0, 0, z];
    beam(L, R, .14, d); beam(L, P, .12, d + .08); beam(R, P, .12, d + .16);
    beam(M, P, .1, d + .24); beam(M, [-1.5, H / 2, z], .08, d + .32); beam(M, [1.5, H / 2, z], .08, d + .4);
  });
  [[2.25, .5], [1.5, 1], [.75, 1.5]].forEach(([x, y], j) => {                                  // purlins
    beam([-x, y + .1, -4.2], [-x, y + .1, 4.2], .09, 4 + j * .15); beam([x, y + .1, -4.2], [x, y + .1, 4.2], .09, 4.08 + j * .15);
  });
  beam([0, H + .1, -4.2], [0, H + .1, 4.2], .1, 4.6);                                          // ridge
  const ground = new T.Mesh(new T.PlaneGeometry(14, 14), new T.MeshStandardMaterial({ color: 0x0e8a4e, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.2; g.add(ground);
  scene.add(new T.AmbientLight(0xffffff, .75));
  const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(5, 9, 6); scene.add(sun);
  cam.position.set(8, 5, 10); cam.lookAt(0, .8, 0);
  const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  addEventListener("resize", fit); fit();
  let drag = false, lx = 0, onScreen = false, t0 = null;
  stage.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; stage.setPointerCapture(e.pointerId); stage.style.cursor = "grabbing"; });
  stage.addEventListener("pointerup", () => { drag = false; stage.style.cursor = "grab"; });
  stage.addEventListener("pointermove", e => { if (drag) { g.rotation.y += (e.clientX - lx) * .01; lx = e.clientX; } });
  new IntersectionObserver(es => es.forEach(e => { onScreen = e.isIntersecting; if (onScreen && t0 === null) t0 = performance.now(); }), { threshold: .25 }).observe(stage);
  g.rotation.y = -.5;
  (function loop(now) {
    requestAnimationFrame(loop);
    if (!onScreen) return;
    const s = reduce ? 99 : (now - t0) / 1000;
    beams.forEach(m => {
      const p = Math.max(0, Math.min(1, (s - m.userData.delay) / .7)), e = 1 - Math.pow(1 - p, 3);
      m.visible = p > 0; m.position.y = m.userData.y + (1 - e) * 3;
    });
    if (!drag && !reduce) g.rotation.y += .003;
    r.render(scene, cam);
  })(performance.now());
})();
