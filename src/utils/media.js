import api from '../api'

// The API returns media paths as either absolute URLs or paths relative to the
// API host. Only prefix the host when the path is actually relative.
export const mediaUrl = (path) => {
    if (!path) return ''
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
        return path
    }
    return `${api.defaults.baseURL}${path}`
}
