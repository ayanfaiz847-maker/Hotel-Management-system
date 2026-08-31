export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;

  if (imagePath.startsWith('http')) {
    return imagePath;
  }

  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace(/\/+$/, '')
    : (() => {
        const { protocol, hostname } = window.location;
        if (hostname === 'localhost' || hostname === '127.0.0.1') {
          return 'http://localhost:5000/api';
        }
        return `${protocol}//${hostname}:5000/api`;
      })();

  const serverUrl = baseUrl.replace(/\/api$/, '');
  return `${serverUrl}${imagePath}`;
};
