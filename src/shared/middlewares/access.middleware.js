
import { permissionService } from "../../modules/premissions/index.js";
import { projectService } from "../../modules/projects/index.js";


export const accessMiddleware = (action = 'read') => {
  return async (req, res, next) => {
    try {
      const projectId = req.params.id;
      const userId = req.user.id;

      const project = await projectService.getProjectById(projectId);

      if (!project) {
        return res.status(404).json({ message: 'No se encontro el proyecto' });
      }

      // Propietario
      if (project.userId === userId) {
        req.project = project;
        return next();
      }

      // Invitados
      if (action === 'read') {
        const hasPermission = await permissionService.check({
          userId: project.userId,
          permittedUserId: userId
        });

        if (!hasPermission) {
          return res.status(403).json({ message: 'No tiene los permisos suficientes' });
        }

        req.project = project;
        return next();
      }

      return res.status(403).json({
        message: 'Solo el propietario puede modificar o eliminar el proyecto'
      });

    } catch (err) {
      next(err);
    }
  };
}
