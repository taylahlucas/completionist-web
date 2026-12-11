import * as React from "react";
import type { HeadFC, PageProps } from "gatsby";
import "../assets/global.css";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

const contactEmail = "admin@completionist.co";

const PrivacyPage: React.FC<PageProps> = () => (
	<main className="page" id="top">
		<SiteHeader current="privacy" />
		<article className="policy">
			<p className="policy-kicker">Completionist</p>
			<h1>
				Privacy Policy<span className="dot">.</span>
			</h1>
			<p className="policy-meta">
				<span>Effective date: 11 December 2026</span>
				<span>Operator: TTECH DESIGNS LTD (“we”, “us”)</span>
			</p>
			<p>
				Completionist is a mobile app for tracking your progress through games:
				quests, collectables, locations, and other completion items. This policy
				explains what information the app handles, why, and the choices you have.
			</p>

			<h2>Information we collect</h2>

			<h3>Account</h3>
			<p>When you create an account we collect:</p>
			<ul>
				<li>a username you choose</li>
				<li>your email address</li>
				<li>a password, if you sign up with email rather than Google</li>
				<li>a user id we assign to your account</li>
				<li>
					whether you have finished signup steps such as choosing a username and a
					first game
				</li>
			</ul>
			<p>
				If you sign in with Google, we receive your email address and Google account
				id from Google. We do not receive your Google password.
			</p>
			<p>
				To keep you signed in, the app stores an access token and your user id in
				the device’s secure keychain. A copy of your account is also kept in app
				storage on the device.
			</p>

			<h3>Game progress</h3>
			<p>
				We store the games you use in Completionist and the items you mark complete
				or incomplete, along with related settings for those games (for example
				which sections you have turned on). We also store which games you opened
				recently, on the device, so the list can be ordered that way.
			</p>

			<h3>Language</h3>
			<p>
				The app reads your device language to choose the interface language. Your
				account can also store a language preference, which we use when loading game
				checklists.
			</p>

			<h3>Steam, if you choose to link it</h3>
			<p>
				Linking Steam is optional. If you add a Steam ID, we store that ID on your
				account and request your public Steam profile and, where the game allows it,
				your public achievement data. That can include your Steam display name,
				persona name, profile image, country, profile level, and which achievements
				are unlocked.
			</p>
			<p>
				Steam only returns that data when your Steam privacy settings make it
				public. You can remove the Steam ID from your account in the app.
			</p>

			<h3>Purchases</h3>
			<p>
				Games can be unlocked as one-time in-app purchases through the Apple App
				Store or Google Play. The store processes the payment. We do not receive
				your card or bank details.
			</p>
			<p>
				We use RevenueCat to record which games your account has unlocked. When you
				are signed in, RevenueCat is given your Completionist user id so a purchase
				can be tied to your account and restored later. RevenueCat and the app
				stores also receive the technical information they need to validate the
				purchase, such as the store transaction and basic device information.
			</p>

			<h3>Messages you send us</h3>
			<p>
				You can send a request from inside the app, such as asking for a game to be
				added. That message includes your email address, a subject, and whatever you
				write. We also email you a verification code when you confirm an email
				address or reset a password.
			</p>

			<h3>Guides opened in the app</h3>
			<p>
				Some checklist items open a web page, such as a game wiki, inside the app.
				That site receives the information a browser normally sends, including your
				IP address and device type. Those sites have their own privacy policies. We
				do not control them.
			</p>

			<h2>How we use information</h2>
			<p>We use this information to:</p>
			<ul>
				<li>
					create and secure your account, including email verification and password
					reset
				</li>
				<li>save and show your completion progress</li>
				<li>show Steam achievements you have chosen to link</li>
				<li>unlock games you buy and restore those unlocks</li>
				<li>reply to requests you send us</li>
				<li>show the app in your language</li>
				<li>
					keep the app working, including diagnosing errors that occur while you use
					it
				</li>
			</ul>
			<p>
				We do not use your information to sell ads, and the app does not include an
				advertising or cross-app tracking SDK.
			</p>

			<h2>Who we share information with</h2>
			<p>We share information only with the services that run the app:</p>
			<div className="policy-table-wrap">
				<table>
					<thead>
						<tr>
							<th>Service</th>
							<th>What they receive</th>
							<th>Why</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>Our servers</td>
							<td>Your account, progress, optional Steam ID, and messages you send</td>
							<td>To store your data and operate Completionist</td>
						</tr>
						<tr>
							<td>Google</td>
							<td>Your sign-in, if you choose Google</td>
							<td>To authenticate you</td>
						</tr>
						<tr>
							<td>Valve (Steam)</td>
							<td>The Steam ID you enter</td>
							<td>To fetch the public profile and achievements you asked us to show</td>
						</tr>
						<tr>
							<td>Apple App Store or Google Play</td>
							<td>The purchase you make</td>
							<td>To take payment and provide a receipt</td>
						</tr>
						<tr>
							<td>RevenueCat</td>
							<td>Your Completionist user id and purchase status</td>
							<td>To unlock and restore purchased games</td>
						</tr>
						<tr>
							<td>Our email provider</td>
							<td>Your email address and the content of verification or request emails</td>
							<td>To deliver those emails</td>
						</tr>
						<tr>
							<td>Sites opened from a checklist item</td>
							<td>Standard browser request data</td>
							<td>Because you opened that page</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p>
				We do not sell personal information. We do not share it with data brokers or
				for cross-context advertising.
			</p>
			<p>
				We may also disclose information if the law requires it, or to protect the
				rights, safety, and security of our users, the public, or Completionist.
			</p>

			<h2>What we do not collect</h2>
			<p>
				The app does not ask for your location, contacts, photos, camera, or
				microphone. It does not collect payment card numbers. It does not use your
				data for advertising profiles.
			</p>

			<h2>Where information is stored</h2>
			<p>
				Account data, progress, and optional Steam IDs are stored on our servers
				and, so the app can stay signed in and load your lists, in storage on your
				device. The access token is stored in the device keychain.
			</p>
			<p>Purchases are also stored by Apple or Google, and by RevenueCat, under their own policies:</p>
			<ul>
				<li>
					Apple:{" "}
					<a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
						apple.com/legal/privacy
					</a>
				</li>
				<li>
					Google:{" "}
					<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
						policies.google.com/privacy
					</a>
				</li>
				<li>
					RevenueCat:{" "}
					<a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">
						revenuecat.com/privacy
					</a>
				</li>
				<li>
					Steam:{" "}
					<a
						href="https://store.steampowered.com/privacy_agreement/"
						target="_blank"
						rel="noopener noreferrer"
					>
						store.steampowered.com/privacy_agreement
					</a>
				</li>
			</ul>

			<h2>How long we keep it</h2>
			<p>We keep your account, progress, and optional Steam ID until you delete your account.</p>
			<p>
				On the device, cached progress, Steam achievement data, and recently opened
				games stay until you sign out, delete your account, or delete the app.
				Deleting the account clears the on-device cache and the keychain token.
			</p>
			<p>
				We keep emails you send us for as long as we need them to handle your
				request, and verification codes only long enough to complete verification.
			</p>
			<p>
				Deleting your Completionist account does not delete the purchase record held
				by Apple, Google, or RevenueCat. You can manage store purchases in your Apple
				or Google account. Restoring purchases uses the store account on the device.
			</p>

			<h2>Your choices</h2>
			<ul>
				<li>
					<strong>Access and update.</strong> Your username and email are shown in
					Settings. You can change account details and your password in the app.
				</li>
				<li>
					<strong>Steam.</strong> You can choose not to link Steam, or remove a
					linked Steam ID.
				</li>
				<li>
					<strong>Purchases.</strong> You can restore previous unlocks from
					Settings. Store refunds are handled by Apple or Google.
				</li>
				<li>
					<strong>Sign out.</strong> Signing out removes the access token from the
					device keychain.
				</li>
				<li>
					<strong>Delete your account.</strong> Settings includes Delete Account.
					That deletes your Completionist account from our servers and clears the
					local cache and keychain entry.
				</li>
			</ul>
			<p>
				Depending on where you live, you may also have rights to access, correct,
				delete, or export personal information, or to object to or restrict certain
				processing. Contact us to use those rights. You can also complain to your
				local data protection authority.
			</p>

			<h2>Children</h2>
			<p>
				Completionist is not directed at children under 13, and we do not knowingly
				collect personal information from children under 13. If you believe a child
				has given us personal information, contact us and we will delete it.
			</p>

			<h2>International transfers</h2>
			<p>
				If you use Completionist from outside the country where our servers are
				located, your information will be processed in that country.
			</p>

			<h2>Changes</h2>
			<p>
				If we change this policy, we will update the effective date. If a change
				materially affects how we use personal information, we will provide a notice
				in the app or by email.
			</p>

			<h2>Contact</h2>
			<p>
				TTECH DESIGNS LTD
				<br />
				167-169 Great Portland Street
				<br />
				5th Floor
				<br />
				London
				<br />
				W1W 5PF
				<br />
				<a href={`mailto:${contactEmail}`}>{contactEmail}</a>
			</p>
			<p>
				To ask a privacy question or request deletion if you cannot use the in-app
				control, email us at the address above.
			</p>
		</article>
		<SiteFooter />
	</main>
);

export default PrivacyPage;

export const Head: HeadFC = () => (
	<>
		<title>Privacy Policy · Completionist</title>
		<link rel="icon" href="/favicon.png" type="image/png" />
		<meta
			name="description"
			content="Privacy policy for the Completionist app, operated by TTECH DESIGNS LTD."
		/>
		<meta name="theme-color" content="#17171D" />
		<link rel="preconnect" href="https://fonts.googleapis.com" />
		<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
		<link
			href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
			rel="stylesheet"
		/>
	</>
);
