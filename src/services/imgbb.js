const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

export const uploadImageToImgBB = async (uri) => {
  const apiKey = process.env.EXPO_PUBLIC_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error('Missing EXPO_PUBLIC_IMGBB_API_KEY in your .env file.');
  }

  const formData = new FormData();
  formData.append('key', apiKey);
  formData.append('image', {
    uri,
    name: `profile-${Date.now()}.jpg`,
    type: 'image/jpeg',
  });

  const response = await fetch(IMGBB_UPLOAD_URL, {
    method: 'POST',
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result?.error?.message || 'Profile image upload failed.');
  }

  return result.data.url;
};
