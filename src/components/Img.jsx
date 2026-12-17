const fallback = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#1f4a39"/><circle cx="200" cy="150" r="60" fill="none" stroke="#c9a24b" stroke-width="6"/></svg>');
export default function Img({ src, alt, ...p }) {
  return <img src={src} alt={alt} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=fallback}} {...p}/>;
}
