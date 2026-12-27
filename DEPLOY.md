# How to put the site online (no coding)

## Part 1: Firebase (5 minutes)
1. Open https://console.firebase.google.com and click **birthday-gen**.
2. Open **Firestore Database**. If you see **Create database**, click it, choose **asia-south1** and **Production mode**.
3. Open the **Rules** tab. Delete everything there.
4. Open `firestore.rules`, select all, copy, paste, then click **Publish**.

## Part 2: GitHub (5 minutes)
1. Open your `mdabdullahfahim.github.io` repository on github.com.
2. Click **Add file** > **Create new file**, type `birthday/index.html` as the name.
3. Open `index.html` from this folder in a text editor, select all, copy, paste.
4. Click **Commit changes**. Wait 2 minutes.
5. Open https://mdabdullahfahim.github.io/birthday/ and create a test wish.

Your website is now working.

## Part 3 (optional): photo card preview in WhatsApp and Messenger
1. Sign up free at https://dash.cloudflare.com
2. Open **Workers & Pages** > **Create** > **Hello World**, then **Deploy**.
3. Click **Edit code**, delete everything, paste all of `worker.js`, click **Deploy**.
4. Copy the address of your worker (it ends with `workers.dev`).
5. On GitHub, open `birthday/index.html`, click the pencil, and find this line:
   `const SHARE_BASE = "";`
6. Put the address between the quotes, with no `/` at the end:
   `const SHARE_BASE = "https://something.yourname.workers.dev";`
7. Click **Commit changes**, then make a NEW wish and share its link.
