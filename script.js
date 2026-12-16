 /* ========================================================
       1. THREE.JS 3D BACKGROUND ANIMATION
       ======================================================== */
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();

    // Camera Setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Create Geometry Field (3D Objects Mesh)
    const objectsGroup = new THREE.Group();
    scene.add(objectsGroup);

    // Create 3D Shapes (Wireframe Icosahedrons & Toruses)
    const geometries = [
      new THREE.IcosahedronGeometry(1.5, 0),
      new THREE.TorusGeometry(1.2, 0.4, 16, 100),
      new THREE.OctahedronGeometry(1.5, 0)
    ];

    const material = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    // Scatter 3D shapes across space
    for (let i = 0; i < 60; i++) {
      const randomGeom = geometries[Math.floor(Math.random() * geometries.length)];
      const mesh = new THREE.Mesh(randomGeom, material);

      mesh.position.x = (Math.random() - 0.5) * 80;
      mesh.position.y = (Math.random() - 0.5) * 80;
      mesh.position.z = (Math.random() - 0.5) * 80;

      mesh.rotation.x = Math.random() * Math.PI;
      mesh.rotation.y = Math.random() * Math.PI;

      // Custom speeds for independent animation
      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02
      };

      objectsGroup.add(mesh);
    }

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Resize Handler
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // 3D Render Loop
    function animate() {
      requestAnimationFrame(animate);

      // Rotate individual shapes
      objectsGroup.children.forEach(mesh => {
        mesh.rotation.x += mesh.userData.rotSpeedX;
        mesh.rotation.y += mesh.userData.rotSpeedY;
      });

      // Smooth camera tilt response to mouse movements
      objectsGroup.rotation.y += (mouseX * 0.5 - objectsGroup.rotation.y) * 0.05;
      objectsGroup.rotation.x += (-mouseY * 0.5 - objectsGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    }

    animate();

    /* ========================================================
       2. FUNCTIONAL NAVIGATION & SCROLL ACTIVE TRACKING
       ======================================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
      let currentSection = '';

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
          currentSection = section.getAttribute('id');
        }
      });

      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSection}`) {
          item.classList.add('active');
        }
      });
    });
