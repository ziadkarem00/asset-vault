/**
 * Utility to download files directly in the user's browser.
 * Fetches cross-origin images/assets as a blob if possible to force a download.
 */
export async function downloadAsset(fileUrl: string, fileName: string): Promise<boolean> {
  const cleanFileName = fileName.replace(/[^a-zA-Z0-9_.-]/g, '_');

  try {
    const response = await fetch(fileUrl, {
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = cleanFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up memory
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    return true;
  } catch (error) {
    console.warn('Blob fetch download encountered CORS/network limit, fallback trigger:', error);
    // Fallback: direct anchor trigger or new tab
    const link = document.createElement('a');
    link.href = fileUrl;
    link.target = '_blank';
    link.download = cleanFileName;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  }
}
