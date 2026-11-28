# Jacob’s Warning website: setup guide

The site is four things: `index.html` (the website), `config.js` (**the only file you edit**), `logo.png`, and the `images` folder for photos.

## 1. Put it online with GitHub Pages (about 10 minutes)
1. Sign up free at github.com and sign in.
2. Click **+** (top right) → **New repository**. Name it `jacobswarning`, choose **Public**, click **Create repository**.
3. Click **uploading an existing file**. Drag in `index.html`, `config.js`, `logo.png` and the `images` folder. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
5. After a minute or two your site is at `https://YOURUSERNAME.github.io/jacobswarning/`. Settings → Pages also lets you add your own domain name.

## 2. Changing things later (no coding)
1. In your repository click `config.js`, then the **pencil** icon.
2. Change the words between the quote marks. Keep the quote marks, commas and brackets.
3. Click **Commit changes**. The site updates in 1 to 2 minutes.
If the page goes blank after an edit, a quote mark or comma was removed. Click **History** on the file and restore the earlier version.

## 3. Photos
Upload them into the `images` folder (open the folder in GitHub → **Add file → Upload files**), then type the name in `config.js`, e.g. `"images/dave.jpg"`.

| Where | Size and format |
|---|---|
| Page banners | JPG, 1920 × 1080 px, under 500 KB |
| Band members | JPG, 800 × 800 px square |
| Instagram tiles | JPG, 1080 × 1080 px square |
| Shop items | JPG or PNG, 1000 × 1000 px square |

Shrink big phone photos first (e.g. squoosh.app) so the site loads quickly. Use simple file names with no spaces.

## 4. Live features
* **Spotify player:** already set to your artist account.
* **Calendar:** already set to your Jacobs Warning calendar. The calendar must be public (Google Calendar → calendar settings → **Make available to public**, showing all event details). Keep it for gigs only. Title each event `GIG - Venue, Town`.
* **Instagram that updates itself:** make a free widget at snapwidget.com connected to @jacobswarning (the account may need to be a Business or Creator account), then paste its embed code into `instagramWidget`. Otherwise use `instagramTiles`.
* **Shop:** add items in `shop`. Make a Stripe Payment Link (or Shopify or PayPal link) for each item and paste it in `link`. Each item is paid through its own link.
* **Booking form:** opens the visitor’s email app, addressed to the `email` you set.

## 5. Newsletter and the Australian Spam Act
Set up the sign-up form in an email service (Mailchimp, MailerLite or Brevo) and put its link in `newsletter.link`. This site does not store email addresses itself. In the service:
* Turn on **double opt-in** and keep the consent tick-box **unticked**.
* Keep a record of who consented, when and how (the services do this).
* Put the band name and contact details in every email.
* Keep the unsubscribe link in every email and act on requests within 5 working days.
* Never import emails from people who did not agree to hear from you.
This is general guidance, not legal advice. See acma.gov.au/avoid-sending-spam.

## 6. Good to know
* GitHub Pages sites on a free account are public, and so is your config.js. Never put passwords in it.
* Keep your GitHub password in a password manager (Bitwarden, 1Password) and turn on two-factor sign-in.

## 7. Admin link and two-factor sign-in (MFA)
The footer **Admin** link opens `config.js` in GitHub’s editor. GitHub asks you to sign in first, so **your GitHub login is the admin login**. Only people you add under the repository’s **Settings → Collaborators** can save changes.
Turn on two-factor sign-in for every person who edits:
1. On GitHub: profile picture → **Settings → Password and authentication → Two-factor authentication → Enable**.
2. Choose an **authenticator app** (Google Authenticator, Microsoft Authenticator, Authy) or a **passkey / security key**.
3. Download and store the **recovery codes** somewhere safe, such as your password manager. Without them a lost phone can lock you out.
A username and password typed into the website itself would not be secure on this kind of site, because anyone can read the page’s code. That is why the login is GitHub’s.
The link assumes your main branch is called `main` and the site is at `username.github.io/repo`. If you use a custom domain, set `adminLink` in `config.js` to `https://github.com/USERNAME/REPO/edit/main/config.js`.
