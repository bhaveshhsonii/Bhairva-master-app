// JSON Export
export const exportToJSON = (data, filename = 'bhairava-backup.json') => {
  const dataToExport = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    data: data,
  };

  const json = JSON.stringify(dataToExport, null, 2);
  downloadFile(json, filename, 'application/json');
};

// CSV Export
export const exportToCSV = (items, filename = 'bhairava-export.csv') => {
  if (!items || items.length === 0) {
    alert('No data to export');
    return;
  }

  // Get all unique keys
  const keys = [...new Set(items.flatMap(Object.keys))];
  
  // Create header
  const header = keys.join(',');
  
  // Create rows
  const rows = items.map((item) =>
    keys.map((key) => {
      const value = item[key];
      if (typeof value === 'string' && value.includes(',')) {
        return `"${value}"`;
      }
      return value ?? '';
    }).join(',')
  );

  const csv = [header, ...rows].join('\n');
  downloadFile(csv, filename, 'text/csv');
};

// Helper function to download file
const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Import from JSON
export const importFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data.data);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsText(file);
  });
};