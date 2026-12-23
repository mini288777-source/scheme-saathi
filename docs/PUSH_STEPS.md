# Push Scheme Saathi to GitHub (PowerShell — run yourself)

1. Create an empty **public** GitHub repository named `scheme-saathi` (do NOT initialize with README or LICENSE on GitHub).
2. Run these commands from `D:\oaw\scheme-saathi` (replace `<your-github-username>`):

```powershell
cd D:\oaw\scheme-saathi
git branch -M main
git remote add origin https://github.com/<your-github-username>/scheme-saathi.git
git -c http.sslbackend=openssl push -u origin main
```

*(Note: `-c http.sslbackend=openssl` avoids the Windows `schannel` `SEC_E_UNTRUSTED_ROOT` error seen earlier on this machine while keeping full TLS verification.)*

3. Check your repo URL in a browser and confirm **no API keys or `.env` files** are present.
