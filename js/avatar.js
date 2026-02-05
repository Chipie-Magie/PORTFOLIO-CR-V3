const container = document.getElementById("avatar-container");

if (container) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    30,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 1.5, 3);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Lumières
  const light = new THREE.DirectionalLight(0xffffff, 1.2);
  light.position.set(2, 4, 3);
  scene.add(light);

  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);

  // Charger l’avatar
  const loader = new THREE.GLTFLoader();
  loader.load(
    "assets/cindy-avatar.glb", // 👈 adapte le nom
    (gltf) => {
      const avatar = gltf.scene;
      avatar.scale.set(1.2, 1.2, 1.2);
      avatar.position.y = -1;
      scene.add(avatar);

      let t = 0;
      function animate() {
        requestAnimationFrame(animate);
        t += 0.01;
        avatar.rotation.y += 0.003;
        avatar.position.y = -1 + Math.sin(t) * 0.05;
        renderer.render(scene, camera);
      }
      animate();
    },
    undefined,
    (error) => {
      console.error("Erreur chargement avatar :", error);
    }
  );

  window.addEventListener("resize", () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}
