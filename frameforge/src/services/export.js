import jsPDF from 'jspdf';

export async function exportStoryboardToPDF(project, scenes, frames) {
  const pdf = new jsPDF('landscape', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Title page
  pdf.setFontSize(28);
  pdf.text(project.title, pageWidth / 2, 50, { align: 'center' });
  pdf.setFontSize(14);
  if (project.description) {
    pdf.text(project.description, pageWidth / 2, 65, { align: 'center' });
  }
  pdf.setFontSize(10);
  pdf.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 80, { align: 'center' });
  pdf.text(`FPS: ${project.fps} | Aspect: ${project.aspect_ratio}`, pageWidth / 2, 88, { align: 'center' });

  const cellWidth = (pageWidth - 30) / 2;
  const cellHeight = (pageHeight - 30) / 2;
  let frameCount = 0;

  for (const scene of scenes) {
    const sceneFrames = frames
      .filter(f => f.scene_id === scene.id)
      .sort((a, b) => a.sequence_number - b.sequence_number);

    for (const frame of sceneFrames) {
      if (frameCount % 4 === 0) {
        pdf.addPage();
      }

      const row = Math.floor((frameCount % 4) / 2);
      const col = frameCount % 2;
      const x = 10 + col * (cellWidth + 10);
      const y = 10 + row * (cellHeight + 10);

      // Draw frame border
      pdf.setDrawColor(100);
      pdf.rect(x, y, cellWidth, cellHeight);

      // Scene & frame header
      pdf.setFontSize(9);
      pdf.setFont(undefined, 'bold');
      pdf.text(`Scene: ${scene.title} | Frame #${frame.sequence_number}`, x + 3, y + 6);

      // Status badge
      pdf.setFontSize(7);
      pdf.setFont(undefined, 'normal');
      const statusText = `[${(frame.status || 'draft').toUpperCase()}]`;
      pdf.text(statusText, x + cellWidth - 3, y + 6, { align: 'right' });

      // Sketch placeholder area
      const sketchY = y + 10;
      const sketchH = cellHeight - 40;
      pdf.setFillColor(245, 245, 245);
      pdf.rect(x + 3, sketchY, cellWidth - 6, sketchH, 'F');

      if (!frame.sketch_data) {
        pdf.setFontSize(8);
        pdf.setTextColor(150);
        pdf.text('No sketch', x + cellWidth / 2, sketchY + sketchH / 2, { align: 'center' });
        pdf.setTextColor(0);
      }

      // Action description
      const textY = sketchY + sketchH + 5;
      pdf.setFontSize(7);
      if (frame.action_description) {
        const lines = pdf.splitTextToSize(frame.action_description, cellWidth - 6);
        pdf.text(lines.slice(0, 2), x + 3, textY);
      }

      // Dialogue
      if (frame.dialogue) {
        pdf.setFont(undefined, 'italic');
        const dLines = pdf.splitTextToSize(`"${frame.dialogue}"`, cellWidth - 6);
        pdf.text(dLines.slice(0, 2), x + 3, textY + 8);
        pdf.setFont(undefined, 'normal');
      }

      // Duration
      pdf.setFontSize(6);
      pdf.text(`${(frame.duration_ms / 1000).toFixed(1)}s`, x + cellWidth - 3, y + cellHeight - 3, { align: 'right' });

      frameCount++;
    }
  }

  pdf.save(`${project.title.replace(/[^a-zA-Z0-9]/g, '_')}_storyboard.pdf`);
}

export function exportCanvasToImage(stageRef, format = 'png') {
  if (!stageRef.current) return null;
  const uri = stageRef.current.toDataURL({
    mimeType: format === 'jpg' ? 'image/jpeg' : 'image/png',
    quality: 0.95,
  });
  const link = document.createElement('a');
  link.download = `frame_sketch.${format}`;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
