const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const taskRoutes = require('./routes/tasksroutes');
const statsRoutes = require('./routes/statsroutes');
const errorHandler = require('./middlewares/errorhandle');
const notFound = require('./middlewares/notfound');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ─────────────────────────────────────────────────────────────
app.use(express.json());

// ─── Swagger Docs ────────────────────────────────────────────────────────────
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/tasks', taskRoutes);
app.use('/api/stats', statsRoutes);

// Root
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Task Manager API is running!',
    data: {
      docs: `http://localhost:${PORT}/api/docs`,
      endpoints: {
        tasks: `http://localhost:${PORT}/api/tasks`,
        stats: `http://localhost:${PORT}/api/stats`,
      },
    },
  });
});

// ─── Error Handling ──────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Task Manager API running on http://localhost:${PORT}`);
  console.log(`📄 Swagger Docs: http://localhost:${PORT}/api/docs\n`);
});

module.exports = app;