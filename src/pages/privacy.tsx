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
				<span>Effective date: 23 December 2026</span>
				<span>Last updated: 23 December 2026</span>
				<span>Operator: TTECH DESIGNS LTD (“we”, “us”, or “our”)</span>
			</p>

			<h2>1. Introduction</h2>
			<p>
				Completionist is a mobile application that helps users track their progress
				through video games, including quests, collectables, locations and other
				completion objectives.
			</p>
			<p>
				This Privacy Policy explains what personal information we collect, how we
				use it, who we share it with, how we protect it, and the choices available
				to you.
			</p>
			<p>
				Completionist is developed and operated by TTECH DESIGNS LTD, which is
				responsible for determining how your personal information is processed.
			</p>
			<p>
				By using Completionist, you acknowledge that your information will be
				handled as described in this Privacy Policy.
			</p>

			<h2>2. Information We Collect</h2>

			<h3>2.1 Account Information</h3>
			<p>When you create a Completionist account, we collect:</p>
			<ul>
				<li>Your chosen username.</li>
				<li>Your email address.</li>
				<li>Your password, if you register using email and password.</li>
				<li>A unique user ID assigned to your account.</li>
				<li>
					Account preferences and registration information, such as whether you
					have completed initial setup.
				</li>
			</ul>
			<p>
				If you sign in using Google, we receive information such as your email
				address and Google account ID. We do not receive your Google password.
			</p>
			<p>
				To maintain your login session, the app stores an access token and user ID
				in your device&apos;s secure keychain. A local copy of certain account
				information may also be stored on your device.
			</p>

			<h3>2.2 Game Progress and Preferences</h3>
			<p>
				We collect and store information relating to your use of Completionist,
				including:
			</p>
			<ul>
				<li>Games added to your account.</li>
				<li>
					Quests, collectables, locations and other checklist items marked as
					complete or incomplete.
				</li>
				<li>Game completion percentages.</li>
				<li>Your selected tracking categories and game preferences.</li>
				<li>Language preferences.</li>
				<li>Other settings required to provide the app&apos;s functionality.</li>
			</ul>
			<p>
				Recently opened games may also be stored locally on your device to help
				organise your game list.
			</p>

			<h3>2.3 Language Information</h3>
			<p>
				Completionist reads your device&apos;s language setting to display the
				appropriate interface language.
			</p>
			<p>
				Your account may also store your selected language preference, which is
				used when loading game checklists.
			</p>

			<h3>2.4 Steam Integration (Optional)</h3>
			<p>Steam integration is optional.</p>
			<p>
				If you choose to connect your Steam account, we collect and store the Steam
				ID you provide.
			</p>
			<p>
				We use this information to retrieve publicly available Steam profile
				information and achievement data where supported.
			</p>
			<p>This information may include:</p>
			<ul>
				<li>Steam display name.</li>
				<li>Profile name.</li>
				<li>Profile image.</li>
				<li>Country.</li>
				<li>Steam profile level.</li>
				<li>Game achievement information.</li>
				<li>Which achievements have been unlocked.</li>
			</ul>
			<p>
				Steam information is only retrieved where your Steam privacy settings allow
				public access.
			</p>
			<p>You can disconnect Steam at any time through the app&apos;s settings.</p>

			<h3>2.5 Purchases and In-App Unlocks</h3>
			<p>
				Completionist offers non-consumable in-app purchases that allow users to
				unlock additional games and content.
			</p>
			<p>
				Purchases are processed by the Apple App Store or Google Play, depending on
				your device.
			</p>
			<p>
				We do not collect or store your payment card numbers, bank details or other
				direct payment credentials.
			</p>
			<p>
				We use RevenueCat to manage purchase entitlements, associate purchases with
				your Completionist account and support purchase restoration.
			</p>
			<p>RevenueCat may receive:</p>
			<ul>
				<li>Your Completionist user ID.</li>
				<li>Purchase and transaction information.</li>
				<li>Product identifiers.</li>
				<li>Purchase and entitlement status.</li>
				<li>Technical information required to validate and restore purchases.</li>
			</ul>
			<p>
				Your purchase records may also be retained by Apple, Google and RevenueCat
				under their respective privacy policies.
			</p>
			<p>
				Deleting your Completionist account does not automatically remove purchase
				records held by Apple or Google.
			</p>

			<h3>2.6 Messages and Support Requests</h3>
			<p>
				If you contact us through the app, for example to request that a game be
				added, we may collect:
			</p>
			<ul>
				<li>Your email address.</li>
				<li>The subject of your message.</li>
				<li>The content of your message.</li>
				<li>Any additional information you choose to provide.</li>
			</ul>
			<p>
				We also send emails containing verification codes or password reset
				instructions when required.
			</p>

			<h3>2.7 Error Reporting and Diagnostics (Sentry)</h3>
			<p>
				We use Sentry to monitor application errors, diagnose technical problems
				and improve the stability and performance of Completionist.
			</p>
			<p>
				When an error occurs, Sentry may receive technical and diagnostic
				information such as:
			</p>
			<ul>
				<li>Error reports and stack traces.</li>
				<li>App version and operating system information.</li>
				<li>Device type and technical information.</li>
				<li>The time an error occurred.</li>
				<li>Diagnostic logs and application events.</li>
				<li>
					User identifiers or other contextual information where included in the
					error report.
				</li>
			</ul>
			<p>
				We use this information solely for troubleshooting, security monitoring and
				improving the reliability of the application.
			</p>
			<p>
				Sentry processes this information on our behalf in accordance with its own
				privacy and data protection practices.
			</p>
			<p>We do not use Sentry for advertising or cross-app tracking.</p>

			<h3>2.8 External Websites Opened from the App</h3>
			<p>
				Some checklist items may open external websites, such as game wikis or
				reference guides, within the application.
			</p>
			<p>
				When you visit these websites, their operators may receive standard
				technical information, including your IP address, browser information and
				device details.
			</p>
			<p>
				These websites operate independently and are subject to their own privacy
				policies.
			</p>
			<p>We do not control how external websites collect or use your information.</p>

			<h2>3. How We Use Your Information</h2>
			<p>We use the information collected to:</p>
			<ul>
				<li>Create, manage and secure your account.</li>
				<li>Authenticate users and provide password recovery.</li>
				<li>Save and synchronise game completion progress.</li>
				<li>Display game checklists and achievement information.</li>
				<li>Provide optional Steam integration.</li>
				<li>Process and restore in-app purchases.</li>
				<li>Respond to support requests and game suggestions.</li>
				<li>Provide the correct language and application preferences.</li>
				<li>Monitor application performance and diagnose technical errors.</li>
				<li>Maintain, secure and improve Completionist.</li>
				<li>Comply with applicable legal obligations.</li>
			</ul>
			<p>We do not sell your personal information.</p>
			<p>
				We do not use your personal information to create advertising profiles or
				for cross-app advertising.
			</p>

			<h2>4. How We Share Your Information</h2>
			<p>
				We only share information with third-party services where necessary to
				operate, maintain and improve Completionist.
			</p>
			<p>These services may include:</p>
			<div className="policy-table-wrap">
				<table>
					<thead>
						<tr>
							<th>Service</th>
							<th>Information shared</th>
							<th>Purpose</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>Our backend API</td>
							<td>
								Account information, game progress, preferences and optional Steam
								information
							</td>
							<td>To operate Completionist and manage your account</td>
						</tr>
						<tr>
							<td>Amazon Web Services (AWS)</td>
							<td>Data stored in our DynamoDB database</td>
							<td>Database hosting and storage</td>
						</tr>
						<tr>
							<td>Google</td>
							<td>Authentication information when you choose Google sign-in</td>
							<td>Account authentication</td>
						</tr>
						<tr>
							<td>Valve (Steam)</td>
							<td>Steam ID you provide</td>
							<td>Retrieving public profile and achievement information</td>
						</tr>
						<tr>
							<td>Apple App Store</td>
							<td>Purchase and transaction information</td>
							<td>Processing and managing purchases</td>
						</tr>
						<tr>
							<td>Google Play</td>
							<td>Purchase and transaction information</td>
							<td>Processing and managing purchases</td>
						</tr>
						<tr>
							<td>RevenueCat</td>
							<td>Completionist user ID and purchase information</td>
							<td>Managing purchase entitlements and restoration</td>
						</tr>
						<tr>
							<td>Sentry</td>
							<td>Technical diagnostics and error reports</td>
							<td>Error monitoring and troubleshooting</td>
						</tr>
						<tr>
							<td>Our email provider</td>
							<td>Email address and email content</td>
							<td>Verification, password recovery and communications</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p>
				We may also disclose information where required by law, regulation or legal
				process, or where necessary to protect the rights, safety and security of
				our users, our company or others.
			</p>
			<p>
				We do not sell personal information to third parties or share it with data
				brokers for advertising purposes.
			</p>

			<h2>5. Backend Infrastructure and Data Storage</h2>
			<p>Completionist operates its own backend API using Node.js and Express.</p>
			<p>
				Our backend communicates with Amazon Web Services (AWS) DynamoDB, which we
				use to store account information, game progress, preferences and other
				information necessary to operate the service.
			</p>
			<p>
				Information may also be stored locally on your device to support
				application functionality and maintain your login session.
			</p>
			<p>
				Access tokens are stored using your device&apos;s secure keychain
				functionality.
			</p>
			<p>
				We use appropriate technical and organisational measures intended to
				protect personal information against unauthorised access, alteration,
				disclosure or destruction.
			</p>
			<p>
				These measures include access restrictions and secure communication between
				the application and our backend.
			</p>
			<p>
				We continually review our security practices to help protect the
				information entrusted to us.
			</p>

			<h2>6. Data Retention</h2>
			<p>
				We retain personal information only for as long as necessary to provide
				Completionist, fulfil the purposes described in this policy, and meet
				applicable legal obligations.
			</p>

			<h3>Account Information and Game Progress</h3>
			<p>
				Your account information, game progress, preferences and associated
				personal information are retained while your account remains active.
			</p>
			<p>
				When you delete your account, the associated account information and game
				progress are permanently deleted from our active backend database.
			</p>

			<h3>Local Device Information</h3>
			<p>
				Information stored locally on your device, including cached game progress
				and Steam achievement information, is cleared when you delete your account
				or remove the application.
			</p>
			<p>
				Your stored authentication token is also removed when you sign out or
				delete your account.
			</p>

			<h3>Error Reports and Diagnostics</h3>
			<p>
				Diagnostic information collected through Sentry is retained in accordance
				with our Sentry project retention settings and applicable service
				arrangements.
			</p>

			<h3>Support Messages</h3>
			<p>
				Emails and support requests are retained for as long as reasonably
				necessary to respond to your enquiry and maintain relevant support records.
			</p>

			<h3>Purchase Records</h3>
			<p>
				Deleting your Completionist account does not automatically delete purchase
				records maintained by Apple, Google or RevenueCat.
			</p>
			<p>
				These records are managed under the respective providers&apos; retention
				policies and legal obligations.
			</p>

			<h2>7. Account Deletion</h2>
			<p>
				You can permanently delete your Completionist account through the account
				settings within the application.
			</p>
			<p>When you request account deletion:</p>
			<ul>
				<li>Your Completionist account is permanently deleted from our backend database.</li>
				<li>Your associated account information and game progress are deleted.</li>
				<li>Your stored Steam ID and associated account information are deleted.</li>
				<li>Your local application cache is cleared.</li>
				<li>Your stored authentication token is removed.</li>
			</ul>
			<p>Account deletion is permanent and cannot be reversed.</p>
			<p>
				Certain information may remain with third-party providers, such as Apple,
				Google and RevenueCat, where it is maintained independently for purchase
				processing, transaction records or legal obligations.
			</p>
			<p>
				To request account deletion if you cannot access the application, contact
				us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
			</p>
			<p>We will process legitimate deletion requests as promptly as reasonably possible.</p>

			<h2>8. Your Privacy Rights</h2>
			<p>
				Depending on your location and applicable data protection laws, you may
				have the right to:
			</p>
			<ul>
				<li>Request access to personal information we hold about you.</li>
				<li>Request correction of inaccurate or incomplete information.</li>
				<li>Request deletion of your personal information.</li>
				<li>Request restriction of certain processing activities.</li>
				<li>Object to certain uses of your personal information.</li>
				<li>Request a copy of your personal information where applicable.</li>
				<li>Withdraw consent where processing is based on consent.</li>
			</ul>
			<p>
				To exercise these rights, contact us using the details provided in the
				Contact section.
			</p>
			<p>
				If you are located in the United Kingdom, you may also have the right to
				complain to the Information Commissioner&apos;s Office (ICO).
			</p>
			<p>
				Website:{" "}
				<a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">
					https://ico.org.uk/
				</a>
			</p>

			<h2>9. Data Security</h2>
			<p>
				We take reasonable technical and organisational measures to protect your
				personal information.
			</p>
			<p>
				Our security practices are designed to prevent unauthorised access,
				disclosure, alteration or loss of personal information.
			</p>
			<p>
				However, no internet transmission or electronic storage system can be
				guaranteed to be completely secure.
			</p>
			<p>
				You are responsible for maintaining the confidentiality of your account
				credentials and for notifying us if you believe your account has been
				accessed without your permission.
			</p>

			<h2>10. International Data Transfers</h2>
			<p>
				Some of the third-party services we use may process information outside the
				United Kingdom or European Economic Area.
			</p>
			<p>
				Where personal information is transferred internationally, we take steps to
				ensure that appropriate safeguards are in place in accordance with
				applicable data protection laws.
			</p>

			<h2>11. Children&apos;s Privacy</h2>
			<p>Completionist is not directed at children under the age of 13.</p>
			<p>We do not knowingly collect personal information from children under 13.</p>
			<p>
				If you believe that a child has provided us with personal information,
				please contact us so that we can investigate and take appropriate action.
			</p>

			<h2>12. Third-Party Services and Privacy Policies</h2>
			<p>
				Some services integrated into Completionist have their own privacy policies
				and data protection practices.
			</p>
			<p>You can find further information here:</p>
			<ul>
				<li>
					Google:{" "}
					<a
						href="https://policies.google.com/privacy"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://policies.google.com/privacy
					</a>
				</li>
				<li>
					Apple:{" "}
					<a
						href="https://www.apple.com/legal/privacy/"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://www.apple.com/legal/privacy/
					</a>
				</li>
				<li>
					Google Play:{" "}
					<a
						href="https://policies.google.com/privacy"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://policies.google.com/privacy
					</a>
				</li>
				<li>
					Amazon Web Services:{" "}
					<a href="https://aws.amazon.com/privacy/" target="_blank" rel="noopener noreferrer">
						https://aws.amazon.com/privacy/
					</a>
				</li>
				<li>
					RevenueCat:{" "}
					<a
						href="https://www.revenuecat.com/privacy/"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://www.revenuecat.com/privacy/
					</a>
				</li>
				<li>
					Sentry:{" "}
					<a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer">
						https://sentry.io/privacy/
					</a>
				</li>
				<li>
					Steam:{" "}
					<a
						href="https://store.steampowered.com/privacy_agreement/"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://store.steampowered.com/privacy_agreement/
					</a>
				</li>
			</ul>
			<p>
				We encourage you to review these policies to understand how those services
				handle information.
			</p>

			<h2>13. Changes to This Privacy Policy</h2>
			<p>
				We may update this Privacy Policy from time to time to reflect changes to
				Completionist, our services, technology or applicable legal requirements.
			</p>
			<p>When changes are made, we will update the effective date at the top of this page.</p>
			<p>
				Where significant changes affect how your personal information is handled,
				we may provide additional notification through the application or by email.
			</p>

			<h2>14. Contact Information</h2>
			<p>
				If you have any questions about this Privacy Policy, how your information
				is handled, or wish to exercise your privacy rights, please contact us:
			</p>
			<p>
				<strong>TTECH DESIGNS LTD</strong>
				<br />
				167–169 Great Portland Street
				<br />
				5th Floor
				<br />
				London
				<br />
				W1W 5PF
				<br />
				United Kingdom
			</p>
			<p>
				<strong>Email:</strong>{" "}
				<a href={`mailto:${contactEmail}`}>{contactEmail}</a>
			</p>
			<p>
				Website:{" "}
				<a href="https://completionist.co/" target="_blank" rel="noopener noreferrer">
					https://completionist.co/
				</a>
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
