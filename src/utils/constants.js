export const yt_api_key="AIzaSyDVs6Io-BZ8VFr32Wsggne7_snVjCdoNCg"
const YOUTUBE_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=US&key=${yt_api_key}`;
 export default YOUTUBE_API;