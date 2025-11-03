KIIRA MEDIA — Player package
===========================

Files:
  - index.html          : Animated player (glowing background) with logo (kiira.png)
  - kiira.png           : Your logo image
  - radio-proxy.php     : Simple PHP proxy (upload to your HTTPS host)
  - api-proxy.js        : Serverless Node.js proxy (Vercel / Netlify functions)
  - README.md           : this file

Quick notes
-----------
- The player (index.html) currently uses a temporary test proxy (corsproxy.io) so you can try it immediately.
  Edit the STREAM_URL variable in index.html and replace the TEMP_TEST value with your deployed PROXY URL:
    const PROXY_URL = "https://your-deployment-url.example/api/proxy";
    const STREAM_URL = PROXY_URL;

Deploying the proxy (recommended)
---------------------------------
Option A — Free & simple (Vercel)
1. Create a free Vercel account at https://vercel.com.
2. Create a new project and add the api/proxy.js file under the `api/` directory.
3. Vercel will provide a domain like: https://your-project.vercel.app/api/proxy
4. Use that URL as PROXY_URL in index.html.

Option B — Any PHP-enabled host
1. Upload radio-proxy.php to the root of any HTTPS-enabled host (e.g., https://yourdomain.com/radio-proxy.php).
2. Use that URL as PROXY_URL in index.html.

Option C — Netlify Functions / Other serverless
- The api/proxy.js file also works on Netlify with minor changes. Use their docs for serverless functions.

Testing locally
---------------
- Open index.html in Firefox for a quick local test (Firefox allows mixed content when opening a local file).
- For Chrome, host index.html on http:// (non-HTTPS) to test without proxy.

Important
---------
- This proxy streams raw audio through your host. Some hosts limit request durations—Vercel / Netlify are recommended for streaming.
- If you want me to deploy and host the proxy under a subdomain I control, I cannot host persistent third-party services. I can however guide you through deploying to Vercel step-by-step.

Need help?
----------
Reply here and I will:
- Walk you through deploying to Vercel step-by-step.
- Or update index.html with the exact working PROXY URL once you have it deployed.
