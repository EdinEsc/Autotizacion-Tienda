// const axios = require('axios');

// const NETLIFY_TOKEN = process.env.NETLIFY_TOKEN;
// const GITHUB_REPO = process.env.GITHUB_REPO;       // ej: "EdinEsc/Plantilla_Tienda_Online"
// const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'dev';
// const GITHUB_INSTALLATION_ID = 90517710;            // ID de la instalación de GitHub en Netlify

// const netlifyAPI = axios.create({
//   baseURL: 'https://api.netlify.com/api/v1',
//   headers: {
//     Authorization: `Bearer ${NETLIFY_TOKEN}`,
//     'Content-Type': 'application/json',
//   },
// });

// // ─────────────────────────────────────────────
// // PASO 1 — Crear sitio en Netlify
// // POST /api/netlify/crear-sitio
// // Body: { nombre: "tienda-baratito" }
// // ─────────────────────────────────────────────
// const crearSitio = async (req, res) => {
//   const { nombre } = req.body;

//   if (!nombre) {
//     return res.status(400).json({ error: 'El campo "nombre" es obligatorio' });
//   }

//   try {
//     const { data } = await netlifyAPI.post('/sites', {
//       name: nombre,
//       repo: {
//         provider: 'github',
//         repo: GITHUB_REPO,
//         branch: GITHUB_BRANCH,
//         installation_id: GITHUB_INSTALLATION_ID,
//         cmd: 'npm run build',
//         dir: 'dist',
//       },
//     });

//     res.status(201).json({
//       mensaje: 'Sitio creado en Netlify',
//       site_id: data.id,
//       account_id: data.account_id,
//       nombre: data.name,
//       url: data.ssl_url || data.url,
//     });
//   } catch (err) {
//     const msg = err.response?.data || err.message;
//     res.status(500).json({ error: 'Error al crear sitio en Netlify', detalle: msg });
//   }
// };

// // ─────────────────────────────────────────────
// // PASO 2 — Configurar variables de entorno
// // POST /api/netlify/configurar-env
// // Body: { site_id: "abc123", variables: { KEY: "VALUE", ... } }
// // ─────────────────────────────────────────────
// const configurarEnv = async (req, res) => {
//   const { site_id, variables } = req.body;

//   if (!site_id || !variables) {
//     return res.status(400).json({ error: '"site_id" y "variables" son obligatorios' });
//   }

//   const envVars = Object.entries(variables).map(([key, value]) => ({
//     key,
//     scopes: ['builds', 'functions', 'runtime', 'post_processing'],
//     values: [{ value: String(value), context: 'all' }],
//   }));

//   try {
//     // const { data } = await netlifyAPI.post(`/sites/${site_id}/env`, envVars);
//     const { data } = await netlifyAPI.post(
//   `/accounts/68f2db017f66474d22b55d8c/env?site_id=${site_id}`,
//       envVars
//     );
//     res.json({
//       mensaje: 'Variables de entorno configuradas',
//       site_id,
//       total_variables: envVars.length,
//       resultado: data,
//     });
//   } catch (err) {
//     const msg = err.response?.data || err.message;
//     res.status(500).json({ error: 'Error al configurar variables de entorno', detalle: msg });
//   }
// };

// // ─────────────────────────────────────────────
// // PASO 3 — Ejecutar deploy con Build Hook
// // POST /api/netlify/deploy
// // Body: { hook_id: "abc123" }
// // ─────────────────────────────────────────────
// const ejecutarDeploy = async (req, res) => {
//   const { hook_id } = req.body;

//   if (!hook_id) {
//     return res.status(400).json({ error: '"hook_id" es obligatorio' });
//   }

//   try {
//     await axios.post(`https://api.netlify.com/build_hooks/${hook_id}`);

//     res.json({
//       mensaje: 'Deploy iniciado correctamente',
//       hook_id,
//       nota: 'El sitio estará disponible en unos minutos',
//     });
//   } catch (err) {
//     const msg = err.response?.data || err.message;
//     res.status(500).json({ error: 'Error al ejecutar el deploy', detalle: msg });
//   }
// };

// // ─────────────────────────────────────────────
// // FLUJO COMPLETO en un solo endpoint
// // POST /api/netlify/crear-tienda-completa
// // Body: { nombre, variables, hook_id }
// // ─────────────────────────────────────────────
// const crearTiendaCompleta = async (req, res) => {
//   const { nombre, variables, hook_id } = req.body;

//   if (!nombre || !variables || !hook_id) {
//     return res.status(400).json({ error: '"nombre", "variables" y "hook_id" son obligatorios' });
//   }

//   try {
//     // Paso 1: crear sitio con installation_id
//     const { data: sitio } = await netlifyAPI.post('/sites', {
//       name: nombre,
//       repo: {
//         provider: 'github',
//         repo: GITHUB_REPO,
//         branch: GITHUB_BRANCH,
//         installation_id: GITHUB_INSTALLATION_ID,
//         cmd: 'npm run build',
//         dir: 'dist',
//       },
//     });
//     const site_id = sitio.id;

//     // Paso 2: configurar variables
//     const envVars = Object.entries(variables).map(([key, value]) => ({
//       key,
//       scopes: ['builds', 'functions', 'runtime', 'post_processing'],
//       values: [{ value: String(value), context: 'all' }],
//     }));
//     await netlifyAPI.post(`/sites/${site_id}/env`, envVars);

//     // Paso 3: trigger deploy
//     await axios.post(`https://api.netlify.com/build_hooks/${hook_id}`);

//     res.status(201).json({
//       mensaje: '🎉 Tienda creada y deploy iniciado',
//       site_id,
//       nombre: sitio.name,
//       url: sitio.ssl_url || sitio.url,
//     });
//   } catch (err) {
//     const msg = err.response?.data || err.message;
//     res.status(500).json({ error: 'Error en el flujo completo', detalle: msg });
//   }
// };

// module.exports = { crearSitio, configurarEnv, ejecutarDeploy, crearTiendaCompleta };



const axios = require('axios');

const NETLIFY_TOKEN             = process.env.NETLIFY_TOKEN;
const GITHUB_REPO               = process.env.GITHUB_REPO;        // ej: "EdinEsc/Plantilla_Tienda_Online"
const GITHUB_BRANCH             = process.env.GITHUB_BRANCH || 'dev';
const GITHUB_INSTALLATION_ID    = process.env.GITHUB_INSTALLATION_ID || 90517710;
const NETLIFY_ACCOUNT_ID        = process.env.NETLIFY_ACCOUNT_ID;  // ej: "68f2db017f66474d22b55d8c"

const netlifyAPI = axios.create({
  baseURL: 'https://api.netlify.com/api/v1',
  headers: {
    Authorization: `Bearer ${NETLIFY_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

// ─────────────────────────────────────────────
// PASO 1 — Crear sitio en Netlify
// POST /api/netlify/crear-sitio
// Body: { nombre: "tienda-baratito" }
// ─────────────────────────────────────────────
const crearSitio = async (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'El campo "nombre" es obligatorio' });
  }

  try {
    const { data } = await netlifyAPI.post('/sites', {
      name: nombre,
      repo: {
        provider: 'github',
        repo: GITHUB_REPO,
        branch: GITHUB_BRANCH,
        installation_id: Number(GITHUB_INSTALLATION_ID),
        cmd: 'npm run build',
        dir: 'dist',
      },
    });

    res.status(201).json({
      mensaje: 'Sitio creado en Netlify',
      site_id: data.id,
      account_id: data.account_id,
      nombre: data.name,
      url: data.ssl_url || data.url,
    });
  } catch (err) {
    const msg = err.response?.data || err.message;
    res.status(500).json({ error: 'Error al crear sitio en Netlify', detalle: msg });
  }
};

// ─────────────────────────────────────────────
// PASO 2 — Configurar variables de entorno
// POST /api/netlify/configurar-env
// Body: { site_id: "abc123", variables: { KEY: "VALUE", ... } }
// ─────────────────────────────────────────────
const configurarEnv = async (req, res) => {
  const { site_id, variables } = req.body;

  if (!site_id || !variables) {
    return res.status(400).json({ error: '"site_id" y "variables" son obligatorios' });
  }

  const envVars = Object.entries(variables).map(([key, value]) => ({
    key,
    scopes: ['builds', 'functions', 'runtime', 'post_processing'],
    values: [{ value: String(value), context: 'all' }],
  }));

  try {
    const { data } = await netlifyAPI.post(
      `/accounts/${NETLIFY_ACCOUNT_ID}/env?site_id=${site_id}`,
      envVars
    );

    res.json({
      mensaje: 'Variables de entorno configuradas',
      site_id,
      total_variables: envVars.length,
      resultado: data,
    });
  } catch (err) {
    const msg = err.response?.data || err.message;
    res.status(500).json({ error: 'Error al configurar variables de entorno', detalle: msg });
  }
};

// ─────────────────────────────────────────────
// PASO 3 — Ejecutar deploy con Build Hook
// POST /api/netlify/deploy
// Body: { hook_id: "abc123" }
// ─────────────────────────────────────────────
const ejecutarDeploy = async (req, res) => {
  const { hook_id } = req.body;

  if (!hook_id) {
    return res.status(400).json({ error: '"hook_id" es obligatorio' });
  }

  try {
    await axios.post(`https://api.netlify.com/build_hooks/${hook_id}`);

    res.json({
      mensaje: 'Deploy iniciado correctamente',
      hook_id,
      nota: 'El sitio estará disponible en unos minutos',
    });
  } catch (err) {
    const msg = err.response?.data || err.message;
    res.status(500).json({ error: 'Error al ejecutar el deploy', detalle: msg });
  }
};

// ─────────────────────────────────────────────
// FLUJO COMPLETO — Automatiza los 4 pasos
// POST /api/netlify/crear-tienda-completa
// Body: { nombre, variables }  ← ya NO necesita hook_id
// ─────────────────────────────────────────────
const crearTiendaCompleta = async (req, res) => {
  const { nombre, variables } = req.body;

  if (!nombre || !variables) {
    return res.status(400).json({ error: '"nombre" y "variables" son obligatorios' });
  }

  try {
    // Paso 1: crear sitio
    const { data: sitio } = await netlifyAPI.post('/sites', {
      name: nombre,
      repo: {
        provider: 'github',
        repo: GITHUB_REPO,
        branch: GITHUB_BRANCH,
        installation_id: Number(GITHUB_INSTALLATION_ID),
        cmd: 'npm run build',
        dir: 'dist',
      },
    });
    const site_id = sitio.id;

    // Paso 2: crear build hook automáticamente
    const { data: hook } = await netlifyAPI.post(`/sites/${site_id}/build_hooks`, {
      title: 'deploy-hook',
      branch: GITHUB_BRANCH,
    });
    const hook_id = hook.id;

    // Paso 3: configurar variables de entorno
    const envVars = Object.entries(variables).map(([key, value]) => ({
      key,
      scopes: ['builds', 'functions', 'runtime', 'post_processing'],
      values: [{ value: String(value), context: 'all' }],
    }));
    await netlifyAPI.post(
      `/accounts/${NETLIFY_ACCOUNT_ID}/env?site_id=${site_id}`,
      envVars
    );

    // Paso 4: trigger deploy
    await axios.post(`https://api.netlify.com/build_hooks/${hook_id}`);

    res.status(201).json({
      mensaje: '🎉 Tienda creada y deploy iniciado',
      site_id,
      hook_id,
      nombre: sitio.name,
      url: sitio.ssl_url || sitio.url,
    });
  } catch (err) {
    const msg = err.response?.data || err.message;
    res.status(500).json({ error: 'Error en el flujo completo', detalle: msg });
  }
};

module.exports = { crearSitio, configurarEnv, ejecutarDeploy, crearTiendaCompleta };
