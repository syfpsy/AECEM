import { useState } from 'react';
import { exportStoryboardToPDF } from '../services/export';

export function useExport() {
  const [exporting, setExporting] = useState(false);

  const exportPDF = async (project, scenes, frames) => {
    setExporting(true);
    try {
      await exportStoryboardToPDF(project, scenes, frames);
    } catch (err) {
      console.error('Export failed:', err);
      throw err;
    } finally {
      setExporting(false);
    }
  };

  return { exporting, exportPDF };
}
