const driveApiKey = import.meta.env.VITE_GOOGLE_API_KEY
const newsletterFolderId = import.meta.env.VITE_GOOGLE_DRIVE_WARTA_FOLDER_ID
const oauthClientId = import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID
const driveScope = 'https://www.googleapis.com/auth/drive.file'
const maxPdfSize = 25 * 1024 * 1024

let gisScriptPromise

const loadGoogleIdentityServices = () => {
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  if (gisScriptPromise) return gisScriptPromise

  gisScriptPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector('#google-identity-services')
    if (existingScript) {
      existingScript.addEventListener('load', resolve, { once: true })
      existingScript.addEventListener('error', reject, { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = 'google-identity-services'
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = resolve
    script.onerror = () => reject(new Error('Unable to load Google authorization.'))
    document.head.append(script)
  })

  return gisScriptPromise
}

export const prepareGoogleDriveUpload = () => loadGoogleIdentityServices()

const requestDriveAccessToken = async () => {
  if (!oauthClientId) {
    throw new Error('Add VITE_GOOGLE_OAUTH_CLIENT_ID to .env to enable Google Drive uploads.')
  }

  await loadGoogleIdentityServices()

  return new Promise((resolve, reject) => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: oauthClientId,
      scope: driveScope,
      callback: (response) => {
        if (response.error || !response.access_token) {
          reject(new Error(response.error_description || 'Google Drive authorization was not granted.'))
          return
        }
        resolve(response.access_token)
      },
      error_callback: (error) => {
        reject(new Error(error?.message || 'Google Drive authorization was cancelled.'))
      },
    })

    tokenClient.requestAccessToken()
  })
}

const responseError = async (response, fallback) => {
  try {
    const data = await response.json()
    return data.error?.message || fallback
  } catch {
    return fallback
  }
}

export const uploadNewsletterPdf = async (file) => {
  if (!driveApiKey || !newsletterFolderId) {
    throw new Error('Add VITE_GOOGLE_API_KEY and VITE_GOOGLE_DRIVE_WARTA_FOLDER_ID to .env to upload newsletters.')
  }
  if (!(file instanceof File) || !file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Choose a PDF file.')
  }
  if (file.type && file.type !== 'application/pdf') {
    throw new Error('The selected file must be a PDF.')
  }
  if (file.size > maxPdfSize) {
    throw new Error('PDF files must be 25 MB or smaller.')
  }

  const accessToken = await requestDriveAccessToken()
  const query = new URLSearchParams({
    uploadType: 'resumable',
    fields: 'id,name,mimeType,size,webViewLink',
    key: driveApiKey,
    supportsAllDrives: 'true',
  })
  const sessionResponse = await fetch(
    `https://www.googleapis.com/upload/drive/v3/files?${query}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json; charset=UTF-8',
        'X-Upload-Content-Type': 'application/pdf',
        'X-Upload-Content-Length': String(file.size),
      },
      body: JSON.stringify({
        name: file.name,
        mimeType: 'application/pdf',
        parents: [newsletterFolderId],
      }),
    },
  )

  if (!sessionResponse.ok) {
    throw new Error(await responseError(sessionResponse, 'Google Drive could not prepare the PDF upload.'))
  }

  const uploadUrl = sessionResponse.headers.get('Location')
  if (!uploadUrl) throw new Error('Google Drive did not return an upload session.')

  const uploadResponse = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/pdf',
    },
    body: file,
  })

  if (!uploadResponse.ok) {
    throw new Error(await responseError(uploadResponse, 'Google Drive could not upload the PDF.'))
  }

  const uploadedFile = await uploadResponse.json()
  const permissionResponse = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(uploadedFile.id)}/permissions?key=${encodeURIComponent(driveApiKey)}&supportsAllDrives=true`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type: 'anyone', role: 'reader', allowFileDiscovery: false }),
    },
  )

  if (!permissionResponse.ok) {
    throw new Error(
      `The PDF uploaded, but Google Drive did not allow public link access. ${await responseError(permissionResponse, 'Check the folder sharing policy.')}`,
    )
  }

  return {
    id: uploadedFile.id,
    name: uploadedFile.name,
    mimeType: uploadedFile.mimeType,
    size: Number(uploadedFile.size) || file.size,
    url: uploadedFile.webViewLink || `https://drive.google.com/file/d/${uploadedFile.id}/view`,
  }
}
