export function validateProject(project) {
  const errors = {};
  if (!project.title?.trim()) {
    errors.title = 'Title is required';
  } else if (project.title.length > 100) {
    errors.title = 'Title must be under 100 characters';
  }
  if (project.description && project.description.length > 500) {
    errors.description = 'Description must be under 500 characters';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateScene(scene) {
  const errors = {};
  if (!scene.title?.trim()) {
    errors.title = 'Scene title is required';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateEntity(entity) {
  const errors = {};
  if (!entity.name?.trim()) {
    errors.name = 'Name is required';
  }
  if (!entity.entity_type) {
    errors.entity_type = 'Type is required';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
