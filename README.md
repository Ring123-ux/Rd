# DollFit — GitHub / Render upload package

Upload the contents of this folder to the root of your `Ring123-ux/Rd` repository. The repository should contain `dollfit/`, `render.yaml`, and this README. Replace the existing files with the same names; do not upload this folder itself as one additional nested directory.

The full Chinese Render deployment instructions are in [dollfit/README.md](dollfit/README.md). WeChat CloudBase container preparation and remaining migration requirements are in [CLOUDBASE-DEPLOY.md](CLOUDBASE-DEPLOY.md).

- Manual Render setup: Root Directory `dollfit`, Build `pip install -r requirements.txt && python -m deployment.assets restore`, Start `python -m deployment.start`.
- `render.yaml`: optional free test Blueprint. Free services lose runtime data on restart/sleep/redeploy. This is not permanent storage.
- `render.production.yaml`: optional paid 1 CPU / 2 GB + 10 GB persistent-disk example. It is not automatically selected or deployed.
- Provider keys and passwords must be set in server environment variables or secret storage, never committed to this repository.
- Measurement model binary parts are all at most 20,000,000 bytes, below GitHub's web upload per-file limit. Upload `dollfit/bundled/` in batches if the browser cannot handle a whole folder at once.
- The exported model uses the same floating-point trained weights, height + gender, no weight input. BJD accuracy remains unvalidated.
- Seller-service tasks offer 500,000, 1,000,000, or 1,500,000 faces, defaulting to 1,500,000. The clothing editor independently allows low, medium, or high quality at `1024x1536`.

- New creative community: atelier.html plus native mobile/wechat/pages/discover; public doll cards, look bookmarks/references, maker portfolios, versioned custom briefs/quotes, production stages/reviews, and scoped group activities. See dollfit/README.md for storage and deployment details.
