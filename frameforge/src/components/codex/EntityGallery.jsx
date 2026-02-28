import EntityCard from './EntityCard';

export default function EntityGallery({ entities, frames, selectedEntity, onSelect, onEdit, onDelete }) {
  const getUsageCount = (entityId) => {
    return frames.filter(f => f.entities?.includes(entityId)).length;
  };

  if (entities.length === 0) {
    return (
      <div className="text-center py-16 text-surface-500">
        <p className="text-lg mb-2">No entities yet</p>
        <p className="text-sm">Create characters, environments, props, and effects for your project.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {entities.map(entity => (
        <EntityCard
          key={entity.id}
          entity={entity}
          usageCount={getUsageCount(entity.id)}
          selected={selectedEntity?.id === entity.id}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
