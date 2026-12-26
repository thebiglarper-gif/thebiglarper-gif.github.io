import { html, link } from './html.js';
import { tier } from './rows.js';

const updated = html`<p class="soft">Last updated December 23, 2026</p>`;

export const info = {
    rules: ({ config }) => html`<div class="wrap text"><h1>How the list works</h1>
        <h2>Which list a level goes on</h2>
        <ul><li><a href="#list">Rated levels:</a> any star rated level one of us beats or verifies, demon or not.</li>
        <li><a href="#made">Our levels:</a> any level that is not star rated, once one of us beats or verifies it. Anyone can have made it.
            If it gets star rated, it moves to the rated list.</li></ul>
        <h2>Getting on it</h2>
        <p>You need <a href="#mod">our mod</a>, and the run has to be from December 23, 2026 or later. <a href="#submit">See what to send</a></p>
        <h2>Points</h2>
        <p>Harder levels sit higher and give more. Each list has its own <a href="#leaderboard">leaderboard</a>, and the combined one counts both.</p>
        <table><thead><tr><th scope="col">Difficulty</th><th scope="col" class="num">Points</th></tr></thead><tbody>${Object.entries(config.points).map(
            ([name, [low, high]]) => html`<tr><td>${tier({ difficulty: name })}</td><td class="num">${high ? `${low} to ${high}` : 'None'}</td></tr>`,
        )}</tbody></table>
        <h2>Legacy</h2>
        <p>Only the top ${config.mainSize} of each list give points.
            Levels pushed to #${config.mainSize + 1} or lower stay listed with their records.</p></div>`,
    submit: ({ config }) => html`<div class="wrap text"><h1>Submit a record</h1>
        <p>Beat or verified a level? Fill in the form with your screenshot. Once it is checked, it goes on the right list.</p>
        <a class="main" href="${link(config.form)}" target="_blank" rel="noopener">Open the form</a>
        <p class="soft">Google asks you to sign in to upload a picture. Can't sign in? Upload it in the Talking Sim Discord instead.</p>
        <h2>Three rules to be on the list</h2>
        <ul><li><b>Have the mod.</b> You need the <a href="#mod">Talking Sim Demonlist mod</a> installed in Geometry Dash.</li>
        <li><b>New runs only.</b> Beat the level on or after December 23, 2026, the day the list was made. Older completions do not count,
            but you can beat the level again.</li>
        <li><b>Play at 60 Hz or higher.</b> Runs with a refresh rate or FPS below 60 do not count.</li></ul>
        <h2>Which list it goes on</h2>
        <ul><li><b>Rated levels:</b> any star rated level you beat, demon or not.</li>
        <li><b>Our levels:</b> any level you beat that is not star rated, no matter who made it.</li></ul>
        <h2>What to send</h2>
        <ul><li>Your GD username</li><li>The level name and ID</li><li>Your percent, and the day you beat it</li>
        <li>A screenshot of the end screen, or of your new best if it is under 100%, taken right after the run</li>
        <li>Your refresh rate, and whether you played on a phone</li></ul>
        <h2>What counts</h2>
        <ul><li>No hacks. Raising your FPS is fine.</li>
        <li>Play the exact level ID shown on the list, unmodified, with no secret or bug routes.</li>
        <li>The screenshot should show the level name or the percent clearly. Crop out anything private.</li>
        <li>Runs under 100% count when they meet the percent shown on the level.</li></ul></div>`,
    mod: ({ config }) => html`<div class="wrap text"><h1>See the list inside Geometry Dash</h1>
        <p>Our mod adds an auto face above the daily chest. Press it to see both lists,
            the leaderboards and everyone's screenshots without leaving the game.</p>
        <a class="main" href="download/shaksesin.tsdl.geode" download>Download the mod</a>
        <p class="soft">Version ${config.mod}, 0.7 MB. For Windows and Android with Geometry Dash 2.2091. It does not work on Mac or iPhone.</p>
        <h2>How to install it</h2>
        <ol><li>Get <a href="https://geode-sdk.org/install/" target="_blank" rel="noopener">Geode</a> if you don't have it.
            It is the free mod loader the mod runs on.</li>
        <li>Download the mod with the button on this page.</li>
        <li>Open Geometry Dash and press the Geode button in the main menu.</li>
        <li>Press the settings button in the bottom left corner, then <b>Install From File</b>.</li>
        <li>Pick <b>shaksesin.tsdl.geode</b> from your downloads and restart the game.</li></ol>
        <h2>What it records</h2>
        <p>When you beat a level in normal mode, the mod saves a run file on your device: the level, your GD username, your path,
            your clicks and how fast the game ran. It stays on your device, in the TSDL/runs folder inside your Geometry Dash folder.
            The mod never sends it. If a record needs a closer look, shaksesin may ask you for it.</p>
        <h2>What it does online</h2>
        <p>It downloads the lists from this site every 30 seconds while the game is open, and pictures when you look at them. It sends nothing about you.
            Your game compares the list with the last one it saw to notify you about new levels, moves, swaps, a new top 1 and your own accepted records.
            You can turn that off in the mod's settings.</p></div>`,
    privacy: () => html`<div class="wrap text"><h1>Privacy policy</h1>${updated}
        <p>This is a small fan site run by the TSDL Discord, a friend group. It has no accounts, ads or visitor tracking.</p>
        <h2>What is shown here</h2>
        <p>GD usernames, level records, screenshots and pictures of the path a player took, all from records that players sent in to be listed.
            Nothing else about them is published.</p>
        <h2>When you send in a record</h2>
        <p>The form is a Google Form. It collects whether you have the mod, the day you beat the level, your GD username, the level,
            which list it is for, your percent, your refresh rate, your device and your screenshot. Google asks you to sign in to upload a picture,
            so shaksesin can see the email you used. It is never shown on the site. The answers are only used for the list,
            and <a href="https://policies.google.com/privacy">Google's privacy policy</a> covers how Google handles them.</p>
        <h2>What stays on your device</h2><p>Your dark mode choice and your roulette run are saved in your own browser. We never receive them.</p>
        <h2>Other services</h2><p>The site loads nothing from other companies. The company hosting the site can keep basic server logs.</p>
        <h2>Removing your information</h2>
        <p>Message shaksesin (@boringisboring) on Discord to have your name, records or screenshots changed or deleted.</p>
        <h2>Children</h2><p>This site is not directed to children under 13 and does not knowingly collect their information.</p></div>`,
    terms: () => html`<div class="wrap text"><h1>Terms of service</h1>${updated}
        <p>By using this site you agree to these terms.</p>
        <ul><li>The list is made for fun. Levels are placed by our difficulty rater, which can be wrong, and placements can change.</li>
        <li>Only send in runs that are your own and real. Faked records are removed.</li>
        <li>Levels, screenshots and names belong to the people who made them.</li>
        <li>The site is provided as it is, with no promise that it is always online or free of mistakes.</li>
        <li>Geometry Dash belongs to RobTop Games, which does not run or endorse this site.</li>
        <li>Virginia law applies to these terms.</li></ul></div>`,
    refunds: () => html`<div class="wrap text"><h1>Refund policy</h1>${updated}
        <p>Nothing is sold on this site and we take no payments, so there is nothing to refund.
            Anyone asking you to pay for a spot on the list is not us.</p></div>`,
    cookies: () => html`<div class="wrap text"><h1>Cookie policy</h1>${updated}
        <p>We set no cookies of our own. The site saves two things in your browser until you clear them:</p>
        <table><thead><tr><th scope="col">Name</th><th scope="col">What it does</th></tr></thead><tbody>
        <tr><td>tsdl-theme</td><td>Remembers light or dark mode</td></tr>
        <tr><td>tsdl-roulette</td><td>Keeps your roulette run</td></tr></tbody></table>
        <p>No ads, trackers or embedded videos, so there is nothing to accept or reject.</p></div>`,
};

export const lost = () => html`<div class="wrap text"><h1>Nothing here</h1><p>That link does not match a level, player or page.
    It may have been renamed or removed.</p><a class="main" href="#list">Go to the list</a></div>`;
