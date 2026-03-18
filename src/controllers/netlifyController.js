const axios = require('axios');

const GITHUB_REPO            = process.env.GITHUB_REPO;
const GITHUB_BRANCH          = process.env.GITHUB_BRANCH;
const GITHUB_INSTALLATION_ID = process.env.GITHUB_INSTALLATION_ID;

const crearSitio = async (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'El campo "nombre" es obligatorio' });
  }

  try {
    const { data } = await axios.post('https://api.netlify.com/api/v1/sites', {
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
    const { data } = await axios.post(
      `/accounts/env?site_id=${site_id}`,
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

const crearTiendaCompleta = async (req, res) => {
  const { nombre, variables, netlifyToken } = req.body;

  if (!nombre || !variables || !netlifyToken) {
    return res.status(400).json({ error: '"nombre", "variables" y "netlifyToken" son obligatorios' });
  }

  const netlifyAPIUser = axios.create({
    baseURL: 'https://api.netlify.com/api/v1',
    headers: {
      Authorization: `Bearer ${netlifyToken}`,
      'Content-Type': 'application/json',
    },
  });

  try {
    // Paso 1: obtener account_id del usuario
    const { data: accounts } = await netlifyAPIUser.get('/accounts');
    const accountId = accounts[0].id;

    // Paso 2: crear sitio
    const { data: sitio } = await netlifyAPIUser.post('/sites', {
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

    // Paso 3: crear build hook
    const { data: hook } = await netlifyAPIUser.post(`/sites/${site_id}/build_hooks`, {
      title: 'deploy-hook',
      branch: GITHUB_BRANCH,
    });
    const hook_id = hook.id;

    // Paso 4: configurar variables de entorno
    const envVars = Object.entries(variables).map(([key, value]) => ({
      key,
      scopes: ['builds', 'functions', 'runtime', 'post_processing'],
      values: [{ value: String(value), context: 'all' }],
    }));
    await netlifyAPIUser.post(
      `/accounts/${accountId}/env?site_id=${site_id}`,
      envVars
    );

    // Paso 5: trigger deploy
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